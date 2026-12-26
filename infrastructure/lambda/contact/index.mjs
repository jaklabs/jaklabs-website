// jaklabs-contact-form — POST /contact on the "JAKLabs Contact API" (mfo28du4bj).
//
// ⚠️ HAND-DEPLOYED, NOT IN THE CDK APP. This file is the source of record; the
// function was created by hand in January and has no CloudFormation stack, so
// `cdk deploy` does not touch it. Deploy with:
//
//   cd infrastructure/lambda/contact && zip -q -r fn.zip index.mjs \
//     && aws lambda update-function-code --function-name jaklabs-contact-form \
//        --zip-file fileb://fn.zip && rm fn.zip
//
// Folding it into the CDK app is worth doing, but it would mean CloudFormation
// adopting a live function behind a live API — a separate, careful job.
//
// Uses @aws-sdk/client-ses from the runtime rather than a bundled copy, which
// is why there is no package.json here.

import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';
import { randomBytes } from 'node:crypto';

const ses = new SESClient({ region: 'us-east-1' });
// Must match what the website displays, or a visitor writes to one address
// while the form delivers to another — which was the case: the site showed two
// addresses and the form used a third.
//
// NOT jdakemp@jaklabs.io -- right answer, wrong reason, corrected 2026-10-31.
// This used to say "the apex domain has no MX record, so it receives nothing".
// The apex HAS had an MX for a long time: it resolves
// 10 inbound-smtp.us-east-1.amazonaws.com, because the WorkMail organisation set
// it up. The real reason not to use that address is that it is a verified SES
// SENDING identity and NOT an alias on either WorkMail user, while the WorkMail
// receipt rule claims the whole jaklabs.io domain -- so mail to it reaches
// WorkMail, finds no mailbox and bounces. Verified-for-sending and
// able-to-receive are different facts and the SES identity list only shows the
// first. (The same false premise had also propagated into Footer.tsx.)
//
// ⚠️ MOVED TO contact@jaklabs.io ON 2026-10-31 AT JD'S REQUEST. It was a
// personal Gmail, and the paragraph above is the reason it had to change: the
// site now publishes contact@jaklabs.io on every page, so leaving the form
// delivering somewhere else would have recreated the exact fault this file was
// written to fix -- a visitor writing to one address while their message goes to
// another. `contact.test.mjs` now asserts this constant EQUALS the EMAIL
// exported from src/lib/business.ts, so the two cannot drift again. That
// invariant was stated in prose here from the beginning and enforced by nothing.
//
// It costs one extra hop: SES receives at contact@jaklabs.io, stores to
// s3://jaklabs-inbound-mail-706558533041/contact/, and jaklabs-mail-forwarder
// sends it on to JD's inbox. What that buys is a single archived destination --
// the message also stays in the WorkMail mailbox and in S3 for 90 days, so there
// are now three copies of an enquiry rather than one.
//
// ⚠️ NO LOOP, AND HERE IS WHY, BECAUSE IT IS THE OBVIOUS FEAR WITH THIS CHANGE.
// The forwarder sends to a gmail.com address, not back to contact@jaklabs.io, so
// the chain terminates after one hop. The thing that WOULD loop is pointing
// FORWARD_TO at an address this rule set receives; it is pointed at Gmail.
//
// ⚠️ REPLY-TO SURVIVES THE HOP, which is the only property of this message that
// actually matters. `ReplyToAddresses: [email]` below carries the enquirer, and
// the forwarder's rewrite() prefers an existing Reply-To over the From it finds
// -- so hitting Reply in Gmail still answers the person who filled the form, not
// no-reply@jaklabs.io and not ourselves. There is a cosmetic cost: the From line
// becomes "no-reply@jaklabs.io via JAK Labs" rather than naming the enquirer,
// because Source is a bare address with no display name for rewrite() to carry.
// The subject is already prefixed "[JAKLabs Contact]" and the body's first two
// lines are Name and Email, so the inbox is still readable.
//
// Both of these are SES-verified, which Source requires.
const RECIPIENT_EMAIL = 'contact@jaklabs.io';

// The FROM address, which is not the same thing as the TO address and must not
// be collapsed back into one constant.
//
// This used to send as jdakemp@gmail.com. SES has that address verified, so the
// API call succeeded and the handler logged nothing — but Gmail was receiving
// mail claiming to be from @gmail.com that did not come from Google's servers.
// gmail.com publishes `p=none; sp=quarantine`, so it is not rejected and there
// is no bounce: it is dropped or filed on Gmail's own heuristics, silently.
// Tested 2026-09-26 — SES accepted the send and the message never arrived in
// the inbox, spam, or anywhere.
//
// jaklabs.io is a verified SES DOMAIN identity with DKIM enabled, so mail from
// it is properly signed and aligned. Same fix already applied to the Cognito
// pool, for the same reason — invitations from the default sender never arrived
// either.
//
// ⚠️ The 200 this function returns does NOT mean the email arrived. It returns
// success if EITHER the mail or the CRM write lands, which is deliberate (an
// enquiry must survive one failing) and is also why this went unnoticed: the
// CRM row alone satisfies the success path. Check SES metrics, not the response.
const SENDER_EMAIL = 'no-reply@jaklabs.io';

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true },
});
const CRM_TABLE = process.env.CRM_TABLE || 'jaklabs-crm-prod';

// Mirrors backend/src/shared/ids.js. No l/o/0/1 — these get read out on the phone.
const ALPHABET = 'abcdefghijkmnpqrstuvwxyz23456789';
function slug(length = 8) {
  const bytes = randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i += 1) out += ALPHABET[bytes[i] % ALPHABET.length];
  return out;
}

/**
 * Write the enquiry into the CRM as an inbound lead.
 *
 * Until now a submission existed only as an email. If SES failed, or the mail
 * was filtered, the enquiry was gone with nothing to recover — a single point
 * of failure on the only inbound channel the business has.
 *
 * The item shape mirrors backend/src/shared/schema.js EXACTLY. Getting GSI1PK
 * wrong does not error; it writes a lead that never appears on the board, which
 * is worse than failing outright. Keys are:
 *   PK/SK      LEAD#<id> / METADATA
 *   GSI1PK/SK  STAGE#<stage> / updatedAt   — the pipeline board
 *   GSI2PK/SK  ENTITY#LEAD / createdAt     — the directory
 *
 * The message body goes on an ACTIVITY item rather than into `notes`, so the
 * lead's timeline shows the enquiry as the first touch, the way it would if it
 * had come in by phone.
 */
// ── Where they came from (AI-Bookable row 11, 2026-12-25) ───────────────────
// Stored RAW and SPARSE: jaklabs-crm buckets on read (backend/src/shared/aiSource.js),
// so nothing here decides what counts as an AI assistant. A key is written only
// when it has a value — never "", never "direct" — because an empty string is a
// recorded answer and would count a skipped question as an answered one.
// Mirrors src/lib/arrival.ts; src/lib/arrival.test.ts asserts the two match.
const HEARD_FROM_CODES = ['google_search', 'google_maps', 'ai_assistant', 'linkedin', 'facebook', 'referral', 'returning', 'email', 'other'];
const HOST_RE = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?)+$/;
const UTM_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/;

export function sourceFromBody(body) {
  const out = {};
  if (HEARD_FROM_CODES.includes(body.heardFrom)) out.heardFrom = body.heardFrom;
  // A hostname, never a URL: the CRM matches by equality, and a path can carry a
  // conversation id. Anything that is not a bare lower-case host is dropped.
  // Case folded BEFORE the test: /contact is public, and a direct POST of
  // "ChatGPT.com" would otherwise be dropped and undercount the AI bucket.
  const h = typeof body.referrerHost === 'string' ? body.referrerHost.trim().toLowerCase() : '';
  if (h.length <= 100 && HOST_RE.test(h)) out.referrerHost = h;
  if (typeof body.utmSource === 'string') {
    const u = body.utmSource.trim().toLowerCase();
    if (UTM_RE.test(u)) out.utmSource = u;
  }
  return out;
}

async function saveLead({ name, email, phone, subject, message, campaign, source = {} }) {
  const now = new Date().toISOString();
  const leadId = `lead_${slug()}`;

  await ddb.send(new PutCommand({
    TableName: CRM_TABLE,
    Item: {
      PK: `LEAD#${leadId}`,
      SK: 'METADATA',
      GSI1PK: 'STAGE#NEW',
      GSI1SK: now,
      GSI2PK: 'ENTITY#LEAD',
      GSI2SK: now,
      entityType: 'LEAD',
      leadId,
      stage: 'NEW',
      dealType: 'SERVICE',
      source: 'INBOUND',
      ownerName: name,
      business: '',
      businessType: '',
      email,
      phone: phone || '',
      // They came to us, which is the strongest signal a lead can carry, so it
      // starts warm rather than at the cold default.
      warmth: 4,
      // Which ad, if any, brought them. Absent rather than empty when they came
      // direct: "no campaign" and "campaign not recorded" must not look alike in
      // the CRM, because the second one means attribution is broken and the first
      // means organic — and the whole point of the field is telling them apart.
      ...(campaign ? { campaign } : {}),
      // heardFrom / referrerHost / utmSource, each only when present.
      ...source,
      howIKnowThem: campaign
        ? `Submitted the contact form on jaklabs.io — campaign ${campaign}`
        : 'Submitted the contact form on jaklabs.io',
      painSignal: subject,
      nextStep: 'Reply — inbound enquiry',
      notes: '',
      lastTouchedAt: now,
      createdAt: now,
      updatedAt: now,
    },
  }));

  const actId = `act_${slug()}`;
  await ddb.send(new PutCommand({
    TableName: CRM_TABLE,
    Item: {
      PK: `LEAD#${leadId}`,
      SK: `ACTIVITY#${now}#${actId}`,
      entityType: 'ACTIVITY',
      activityId: actId,
      leadId,
      type: 'EMAIL',
      body: `Contact form — ${subject}\n\n${message}`,
      system: true,
      createdAt: now,
    },
  }));

  return leadId;
}

/**
 * Escape before interpolating into the notification email.
 *
 * Every field here is attacker-controlled — it is a public form — and each one
 * was being dropped into an HTML email raw. A `<img src=x onerror=...>` in the
 * "name" field became live markup in the inbox, and mail clients are a weaker
 * sandbox than a browser. The message field additionally turns newlines into
 * <br>, which is the one piece of markup a visitor is allowed to cause, and it
 * happens AFTER escaping so it cannot be used to smuggle a tag.
 */
const esc = (v) => String(v ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

export const handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, phone, subject, message } = body;
    // Never trusted into the record raw: it reaches a CRM a human reads.
    // Only our own codes are kept; anything else is dropped, not stored.
    const CAMPAIGNS = ['VIBE_RESCUE', 'OPERATOR', 'BROKEN_SITE'];
    const campaign = CAMPAIGNS.includes(body.campaign) ? body.campaign : null;

    if (!name || !email || !subject || !message) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required fields' }),
      };
    }

    const emailParams = {
      Source: SENDER_EMAIL,
      Destination: { ToAddresses: [RECIPIENT_EMAIL] },
      Message: {
        Subject: { Data: `[JAKLabs Contact] ${String(subject).slice(0, 120)}`, Charset: 'UTF-8' },
        Body: {
          Html: {
            Data: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${esc(name)}</p>
              <p><strong>Email:</strong> ${esc(email)}</p>
              <p><strong>Phone:</strong> ${esc(phone) || 'Not provided'}</p>
              <p><strong>Subject:</strong> ${esc(subject)}</p>
              <hr />
              <p><strong>Message:</strong></p>
              <p>${esc(message).replace(/\n/g, '<br>')}</p>
            `,
            Charset: 'UTF-8',
          },
        },
      },
      // Only set a reply-to we believe SES will accept. A malformed address
      // makes the whole send throw, which loses the submission entirely — the
      // message matters more than the convenience of hitting reply.
      ...(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email)) ? { ReplyToAddresses: [email] } : {}),
    };

    // Two independent destinations, and NEITHER may take the other down.
    // The email is the channel Jak actually watches; the CRM row is the
    // durable record. A visitor's enquiry must survive either one failing, so
    // both are settled rather than awaited in sequence, and a rejection is
    // logged loudly instead of thrown.
    const [mail, crm] = await Promise.allSettled([
      ses.send(new SendEmailCommand(emailParams)),
      saveLead({ name, email, phone, subject, message, campaign, source: sourceFromBody(body) }),
    ]);

    if (mail.status === 'rejected') console.error('SES send failed:', mail.reason);
    if (crm.status === 'rejected') console.error('CRM write failed:', crm.reason);

    // Only a total loss is an error to the visitor. If either landed, the
    // enquiry is recoverable and they should not be asked to send it twice.
    if (mail.status === 'rejected' && crm.status === 'rejected') {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Failed to send message' }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'Email sent successfully' }),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to send email' }),
    };
  }
};
