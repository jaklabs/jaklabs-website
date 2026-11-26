# Blog strategy — Michigan wellness & med spa

JAK Labs · JD Kemp · August 2026

The blog exists to make one thing happen: a Michigan clinic owner with a problem
searches for it — in Google or in an AI assistant — and arrives at jaklabs.io
already believing I can fix it.

Everything below is grounded in the 501 Michigan businesses in the CRM, 456 of
which have had their homepage loaded at phone width and audited.

---

## What the data says to write about

The sweep is not a guess about what these businesses need. It is a measurement.

| Problem | Michigan businesses with it | Share of audited |
|---|---|---|
| JavaScript errors on the homepage | 217 | **47%** |
| Phone number not tappable on mobile | 154 | **33%** |
| Homepage over 5s on a phone | 52 | 11% |
| Page scrolls sideways on mobile | 30 | 6% |
| No way to book or get in touch | 29 | 6% |
| No HTTPS — Chrome shows "Not secure" | 10 | 2% |
| Not built for phones at all | 7 | 1% |
| **No website at all** | **26** | — |

And the market shape: of 2,407 businesses swept nationally, **11 run a telehealth
platform**. 0.5%. This is not a market where you displace an incumbent. It is a
market where the incumbent is a spreadsheet, a Calendly link and the owner's
phone.

**That is the thesis of the whole blog.** Not "switch to us" — "you are running
your clinic by hand, and here is what that is costing you."

### The four topics that follow from it

1. **Booking that actually works on a phone.** 47% have a homepage erroring in
   the browser, and a booking widget is the single most common thing to break.
   This is the biggest, most provable pain in the dataset.
2. **Getting called.** A third of Michigan clinics have a phone number a visitor
   cannot tap. For a walk-in-driven business that is a direct revenue leak, and
   it is trivially demonstrable on the owner's own phone.
3. **Intake and paperwork without a platform fee.** The 0.5% number in prose:
   what a clinic actually needs, versus what a $600/month vendor sells.
4. **What it costs to run on nothing.** The honest version of the pitch —
   spreadsheets and DMs work until they don't, and the failure mode is
   double-booked, no-showed, and unbilled.

---

## Categories to create

Named the way someone searches, not the way an agency files things. The four
that were hardcoded on the old site — Marketing, Development, Design, Business —
are the generic set every agency blog has and rank for nothing.

- `med-spa-software` — Spa (163) + Skin Care (12) + Beauty Salon (12) = 187 MI businesses
- `clinic-operations` — Medical Clinic (97) + Doctor (38) = 135
- `wellness-business` — Wellness Center (40) + Health (68) = 108
- `michigan-small-business` — the local/geographic bucket that carries the GEO work

---

## SEO: the classic half

Ranking for "med spa booking software" nationally is not winnable and not worth
winning — those visitors cannot become clients. Ranking for
**"med spa booking software michigan"**, **"online booking for lansing med spa"**,
**"patient intake software grand rapids"** is winnable, because almost nobody is
writing it, and every visitor is inside driving distance.

The pattern for each post:

- **Title** answers a question, under 60 characters, with the place in it.
- **URL** is the question: `/blog/med-spa-booking-software-michigan`.
- **First paragraph** answers it outright. No preamble. This is also what gets
  quoted by an AI assistant.
- **H2s** are the sub-questions someone actually asks next.
- **One concrete number** from the audit data. "47% of the Michigan med spa
  homepages I checked have a JavaScript error" is a fact nobody else has.
- **Named towns**: Lansing, East Lansing, Okemos, Haslett, Grand Rapids, Detroit,
  Novi, Troy, Royal Oak, Birmingham. Use them where they are true.

---

## GEO: the half nobody is doing

Generative Engine Optimisation — being the source an AI assistant cites when
someone asks it a question — rewards different things from Google:

1. **Answer in the first 40 words.** Retrieval pulls passages, not pages. A post
   that opens with throat-clearing gets skipped for one that opens with the
   answer.
2. **Be the origin of a statistic.** Models cite specific, attributable numbers.
   The audit data is a genuine primary source: nobody else has loaded 456
   Michigan wellness homepages on a phone and counted what broke. Say the sample
   size and the date every time.
3. **Structured data.** `Article` and `FAQPage` JSON-LD, so the content is
   machine-readable rather than inferred from divs.
4. **Question-shaped headings.** "How much does patient booking software cost
   for a small clinic?" is retrievable. "Our Approach" is not.
5. **Say the specific thing.** "A Michigan med spa with two providers" beats
   "businesses of all sizes" — vague copy is unquotable, and unquotable copy is
   invisible to a model.
6. **Be consistent across the web.** Same business name, same description, same
   claims on the site, in Google Business Profile, and on LinkedIn. Models
   corroborate across sources.

---

## The first six posts

Ordered by how directly each supports a sales conversation I can already have —
there are **129 Michigan businesses with both an email address and a specific
audit finding** sitting in the CRM today. Each post is something to link in that
first email.

| # | Working title | Category | Targets |
|---|---|---|---|
| 1 | Why your med spa's booking page fails on a phone | med-spa-software | the 217 with console errors |
| 2 | Is your clinic's phone number tappable? (A third aren't) | clinic-operations | the 154 with no tel: link |
| 3 | What I found auditing 456 Michigan wellness websites | michigan-small-business | the flagship data post |
| 4 | Booking software for a Michigan med spa: what you actually need | med-spa-software | commercial intent |
| 5 | Running a clinic on spreadsheets: the real cost | wellness-business | the 0.5% thesis |
| 6 | Do you need a telehealth platform, or just intake that works? | clinic-operations | the honest comparison |

Post 3 is the important one. It is the only piece here that nobody else on the
internet can write, it is the one an AI assistant will cite, and it is a reason
for a stranger to link to jaklabs.io. Write it third, once the first two have
proven the format, and then link the other five to it.

**Cadence:** one post a week beats six in a fortnight and then silence. Search
and answer engines both reward a site that is still being updated.

### Every post ends with a CTA — no exceptions

A post that earns attention and then asks for nothing has wasted it. The first
two posts shipped without one and had to be retrofitted; the editor now warns
before publishing.

The order matters, and it is always the same:

1. **One tailored line** connecting that post's argument to the next step, so it
   reads as the end of the piece rather than a bolted-on footer.
2. **[Run the free website check](/website-audit)** — thirty seconds, no signup,
   no email. Low friction, self-serve, and it proves competence instead of
   claiming it.
3. **The free 30-minute Operations Audit → /contact** — framed as what a tool
   *cannot* see: whether the booking flow completes, whether enquiries arrive,
   where customers give up. Including "you don't need me" as a possible answer.

The two-step is the point. The tool is a free thing given *before* anything is
asked for, which is what makes the second ask land instead of reading as a pitch.

---

## The measurement

Publishing without measuring is writing into a void.

- Google Search Console on jaklabs.io — impressions and average position for the
  Michigan phrases. This is the only source of truth for whether any of it works.
- Ask the assistants directly, monthly: "who builds booking software for med spas
  in Michigan?" Record whether jaklabs.io is cited. That is the GEO scoreboard
  and there is no dashboard for it yet.
- In the CRM: leads whose source is INBOUND. One inbound lead from a Michigan
  clinic is worth more than any traffic number here.

---

## Status

The admin is live in the CRM. **The website does not yet read from it** — the
blog index still renders a hardcoded array from January, and the article page
renders Lorem ipsum rather than post content. Connecting it is the next build,
and until it is done, publishing changes nothing a visitor can see.

---

# AI for small business — the pillar and the city pages

Added 26 November 2026. This section is about `/ai-for-small-business` and the
five Michigan city pages under it, which are a different play from the blog
above: the blog earns a visitor who has a problem, these earn a visitor who has
already decided AI might be the answer and is looking for someone local.

## Why now

On 23 November 2026 OpenAI launched **OpenWorks**, which pays local partners to
give independent small businesses free in-person AI help plus a monthly
workshop, and hands each business a few months of ChatGPT Business. Anthropic
runs a parallel programme that trains volunteer trainers rather than paying
them. Between them, two of the largest companies in the world are now spending
money to convince Main Street that AI is worth having.

**That is demand generation somebody else is paying for.** They sell seats; the
thing after the workshop — AI actually built into the business, running when the
owner is not watching — is what JAK Labs sells, and Haslett Handyman is the
proof already owned.

OpenWorks launched in 20 US cities. **None is in Michigan.** The nearest are
South Bend, Cleveland and Chicago, all out of state.

Full sourcing: `~/vault/Research/Research Desk/2026-11-26 - OpenAI OpenWorks vs
Anthropic's small business programs.md`.

> ⚠️ The widely-quoted "about four in five US businesses don't use AI" figure is
> **deliberately not used anywhere**. The Research Desk could not confirm the
> Census attribution and listed it under Unknowns. It is the most quotable line
> available and it is the one that would be quoted back, so it stays out until
> somebody can source it.

## The pages

| URL | Primary target | Secondary |
|---|---|---|
| `/ai-for-small-business` | ai for small business | ai consultant for small business · ai setup for small business · done with you ai |
| `/ai-for-small-business/lansing` | ai consultant for small business lansing | ai help for my business lansing mi · ai for contractors lansing |
| `/ai-for-small-business/detroit` | ai consultant for small business detroit | ai for machine shops detroit · ai help for my restaurant detroit |
| `/ai-for-small-business/grand-rapids` | ai consultant for small business grand rapids | ai for small manufacturers grand rapids · ai for breweries michigan |
| `/ai-for-small-business/ann-arbor` | ai consultant for small business ann arbor | connect ai tools ann arbor · ai automation for professional services |
| `/ai-for-small-business/kalamazoo` | ai consultant for small business kalamazoo | ai for small manufacturers kalamazoo · automate compliance paperwork michigan |

The canonical list lives in `KEYWORDS` in `src/lib/ai-smb.ts`, next to the words
that have to earn them. It is a record of intent, not an instruction to stuff —
every phrase is there because the copy is genuinely about that thing, which is
the only version of this that works.

## The doorway-page problem, and what was done about it

Google's search-spam policy names near-identical location pages as **doorway
pages** and demotes them. The mechanism is not a punishment somebody applies by
hand: a page whose only difference from its neighbour is the city name carries
no information, and the ranking reflects that honestly.

So the **layout** is templated and the **words** are not. Each city carries its
own business mix, one worked example that could only be written about that city,
an honest delivery promise with the actual drive time, where the nearest free AI
programme is *from there*, and three questions in that city's terms.

**That intention is enforced rather than stated.** `scripts/check-cities.mjs`
reads the prerendered HTML and measures, per page, the share of its text that
appears on no other city page. Measured 69.1–70.9% when written; the build fails
below 55%. It is wired into CI *and* into `amplify.yml`, because Amplify builds
`main` independently of GitHub Actions and a red CI has never blocked a deploy
here.

## Why only five cities

The brief asked for the 20 OpenWorks cities as well, served remotely. They are
not built, for two reasons that are both blockers rather than preferences:

1. **JD has not said he will take remote clients.** Every city page promises I
   turn up in person. A page promising that in Fargo is false.
2. **There is no honest local paragraph available** for a city nobody here knows.
   Twenty invented local paragraphs is precisely the doorway farm the section
   above forbids.

The list is kept as `REMOTE_CANDIDATES` in `src/lib/ai-smb-cities.ts` so it stays
a decision rather than something that got lost. If JD says yes, each city still
needs real local content before it gets a page — and the ones that cannot get it
do not get one.

## Attribution

There is **no analytics on this site at all** — no GA4, no tag manager, nothing
— and adding one is JD's call, not something to slip into a page build. What
already works end to end is the campaign field: `?c=AI_DETROIT` is captured on
arrival, carried in sessionStorage for the visit, posted with the contact form,
and written onto the CRM lead, where `howIKnowThem` reads "campaign AI_DETROIT".

So *"which city page produced this enquiry"* is answerable today, in the system
JD actually reads, with no new third party and no change to a live Lambda.

> ⚠️ A separate `source` field was the obvious design and would have been
> **discarded in silence**: the contact Lambda destructures exactly
> `{name, email, phone, subject, message, campaign}` and is hand-deployed
> outside the CDK app. Every page would have claimed to track city attribution
> while nothing recorded it — a guard whose failure looks exactly like its
> success.

## Rules this content is written under

- **Every figure comes from `jaklabs-crm/web/public/facts.json`**, and
  `PROOF` in `src/lib/ai-smb.ts` names the fact id beside each one.
- **Never imply an affiliation.** OpenWorks and ChatGPT Business are named,
  with no logo, and *"JAK Labs is independent and not affiliated with OpenAI or
  Anthropic"* is rendered on the page rather than left to inference. There is an
  FAQ entry answering it outright, because that is the misreading that costs
  most.
- **Third-party facts carry an as-of date.** What somebody else's programme
  offers is true on a date and not after it.
- **No fake local presence.** No address, no local phone number, and
  `LocalBusiness` structured data on Lansing only, which is where JD actually is.
