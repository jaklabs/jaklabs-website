# Content expiry — the claims on jaklabs.io that stop being true on a known date

Read `~/claude-server/haslett-website/CONTENT-EXPIRY.md` first: it explains the row format,
why `changes-on` must be an ISO date, and why a tripwire exists. The script is the same one
(`~/claude-server/scripts/content-expiry.py`), which watches **one register per site** — a
row's relative `source` resolves against *its own* site directory, so a path here is read
out of `jaklabs-website`, never out of the Haslett repo.

## ⚠️ The claims below expire on an EVENT, not a date, and that is a real mismatch

Every row in the Haslett register has a date somebody else published — a HUD notice, a
course end date. These do not. The `/payments` page stops being true when **counsel and a
CPA sign off and mainnet goes live**, which is an event with no date on it.

So be honest about what this register does and does not buy here:

- **It buys a dated review.** The date is a day by which somebody must go and look, not a
  day the claim becomes false. Rolling it forward is the *expected* outcome, exactly as it
  is for the Haslett `section8` rows where HUD has already moved the date three times.
- **It buys drift detection.** If the sentence leaves the page, the row says so instead of
  sitting here looking maintained.
- **It does NOT catch mainnet going live while the page is unchanged**, which is the
  failure that actually costs something: the page would be telling buyers they cannot pay
  while they can. `payments-mainnet-gate` below is the closest thing to a real guard for
  it — it tripwires the website's promise against the *payments repo's own status line* —
  but it depends on that repo's `CLAUDE.md` being kept current. A guard standing on a
  human updating a markdown file is weaker than one standing on a deploy, and saying so
  here is better than implying otherwise. The strong version belongs in the
  `ballast-payments` deploy path, not in a website content register.

<!-- expiry:payments-test-network -->
### payments-test-network — /payments says no live money has moved through it

The page sells the payment service and publishes its rates, and it states in two places —
the status pill under the hero and the "Where this actually stands" panel — that the system
runs on a **test network** and that no live money has gone through it. That is true as of
24 October 2026: `ballast-payments` is deployed to devnet only, mainnet is not deployed,
and mainnet will not start without `PRICE_SOURCE` because par-versus-market is the CPA's
call.

It is the right thing to say today and it becomes the **wrong** kind of wrong the moment
money can move: a page that tells a buyer they cannot pay yet, when they can, is worse than
one that never mentioned it. The status pill, the panel, and the closing line of the "it
does not fit if" column all have to move together.

Affected: `src/app/payments/page.tsx` (the `pm-dot` pill, the `StatusNote` panel) and the
blog post `what-it-costs-to-take-a-payment`, which carries the same claim and lives in
DynamoDB rather than git — so no build and no test will ever catch that copy of it.

<!-- expiry:payments-mainnet-gate -->
### payments-mainnet-gate — the promise that two professionals sign off first

The page tells buyers that before any live money moves, "two people who are not me have to
sign off: an accountant on how a payment is valued in dollars, and an attorney on the
terms". That promise is only true while the mainnet price source is still unbuilt.

⚠️ **This row's source is the PAYMENTS REPO, not the website**, and that inversion is the
point. Its tripwire is the line in `ballast-payments/CLAUDE.md` that lists "price source for
mainnet (CPA)" under *Not built yet*. If that line goes, the CPA decision has probably
landed — and nothing about the website would look broken. The row firing is the prompt to
go and check whether jaklabs.io is still promising a sign-off that has already happened.

<!-- expiry:binance-postmortem -->
### binance-postmortem — the Binance post rests on an investigation that is still running

`ai-did-not-steal-6-billion-from-binance` argues that the October 2026 theft was a patient
human intrusion into a signing path rather than an AI agent, and the load-bearing evidence
is Binance's own statement that it found **no evidence of any wallet private key leak**.
Binance has promised a full technical post-mortem, and its account has already moved once —
from one compromised laptop on the Thursday morning to "additional points of breach" the
same afternoon.

The post says, in as many words, that if this turns out to be wrong the correction will
appear on the page with the date on it. This row is what makes that a commitment rather
than a sentence.

⚠️ **The source is the DRAFT IN GIT, not the live URL, and that is deliberate for now.**
The post was still unpublished when this row was written, and pointing a row at an
unpublished URL on this site is worse than it sounds — see the warning below.

⚠️⚠️ **jaklabs.io/blog/<missing-slug> RETURNS HTTP 200, NOT 404.** Measured 30 Oct 2026:
a slug that does not exist serves a page titled "Post not found" with a 200 status, and so
does a slug that is merely still a draft. So a URL-sourced row for an unpublished post does
not report UNKNOWN — it reports the *tripwire is missing*, which reads as "somebody already
rewrote the content" and is the wrong diagnosis entirely. It would also fire every single
day. Any future row here pointing at a blog URL must be added only once the post is live,
and anything else checking this site must assert on CONTENT, never on the status code.

**When the post is published, add a second row pointing at
`https://jaklabs.io/blog/ai-did-not-steal-6-billion-from-binance` with the same tripwire,
and keep this one.** Two rows on purpose, exactly as the Haslett register does for the
Section 8 claim: this one watches the authored copy in git, that one watches the copy in
DynamoDB that a reader actually sees. Neither catches the other drifting, which is why both
exist — an edit made in the CRM never touches git, and no build or test will ever see it.

<!-- expiry:binance-postmortem-live -->
### binance-postmortem-live — the same claim, in the copy a reader actually sees

The companion to `binance-postmortem` above, added when the post went live on
30 October 2026 at 22:43 UTC. Same claim, same tripwire, different source: that
row reads the authored markdown in git, this one reads the published page.

**Two rows on purpose**, exactly as the Haslett register does for the Section 8
claim. The post lives in DynamoDB, so an edit made in the CRM never touches git
and no build or test will ever see it — and conversely a rewrite of the draft
would not change what is being served. Neither row catches the other drifting,
which is the whole reason both exist.

⚠️ This row could only be added AFTER publication: jaklabs.io/blog/<missing-slug>
returns HTTP 200 with a page titled "Post not found", so a URL row for an
unpublished post reports its tripwire as missing — which reads as "somebody
already rewrote the content" and is the wrong diagnosis, every day. See the
warning on the row above.

## Review log

**18 Dec 2026 — all four rows rolled forward, none rewritten.**

- `payments-*` → 2027-01-31. Checked: `ballast-payments` is still devnet only, `deploy.sh`
  still refuses mainnet without `GATE1_PASSED=yes`, its CLAUDE.md still lists "price source
  for mainnet (CPA)" as unbuilt, and jaklabs.io/payments still says "test network" and "no
  live money has moved through it yet". Both claims are true today.
- `binance-*` → 2027-01-08, deliberately short. **Not resolved, only deferred.** Secondary
  coverage describes a Binance technical post-mortem dated 3 Nov 2026 (kapitalexperte.com,
  dev.to), but no binance.com copy of it could be found, and airdropalert.com wrote on 1 Dec
  that "no fuller technical report has followed" — the sources disagree on whether it exists.
  What every source agrees on supports the tripwire sentence: no private key leaked, the
  withdrawals went through the internal signing service, the FBI attributes the theft to
  TraderTraitor. ⚠️ **The sentence most at risk is a different one**: the post says
  "Nobody — not Binance, not TRM — has published any evidence of AI or autonomous agents in
  this attack", and the reported post-mortem says the attackers used **an internal AI tool**
  as a springboard from one engineer's machine to two others. That is still a human
  intrusion abusing a tool — it is close to the post's own "AI angle that is actually real"
  section — but if Binance's report is confirmed, that sentence needs a dated correction in
  the CRM copy and in the draft. Next review: find the primary report first.

```content-expiry
# id | claim | changes-on | source | tripwire | action
payments-test-network | The /payments page says the payment service runs on a test network and that no live money has gone through it | 2027-01-31 | https://jaklabs.io/payments | no live money has moved through it yet | FIRST check whether mainnet went live and whether counsel and the CPA signed off. If not, roll this date forward -- that is the expected outcome, not a failure. If it did, rewrite the status pill and the "Where this actually stands" panel in src/app/payments/page.tsx, and fix the same claim in the blog post what-it-costs-to-take-a-payment, which is in DynamoDB and will not be caught by any build.
payments-mainnet-gate | The /payments page promises an accountant and an attorney sign off before live money moves, which holds only while the mainnet price source is unbuilt | 2027-01-31 | /Users/jak/claude-server/ballast-payments/CLAUDE.md | price source for mainnet (CPA) | The tripwire here is the PAYMENTS REPO, not the website. If it fired, ballast-payments no longer lists the mainnet price source as unbuilt, so the CPA decision has probably landed while jaklabs.io/payments still promises it has not. Check the real state, update the website, then roll or retire this row.
binance-postmortem | The Binance post states that Binance found no evidence of a wallet private key leak and that this was a patient human intrusion rather than an AI agent, which the promised technical post-mortem may overturn | 2027-01-08 | /Users/jak/claude-server/jak-labs/content-engine/drafts/ai-did-not-steal-6-billion-from-binance.md | no evidence of any wallet private key leak | Check whether Binance has published its technical post-mortem and whether it still says no wallet private key leaked. If the account has changed, correct the post IN THE CRM (it lives in DynamoDB) and date the correction, as the post promises; then update binance-hack-laptop and binance-hack-attribution in jak-labs/content-engine/facts.toml with their old values added to supersedes, and re-run publish-facts.py --deploy. If no post-mortem yet, roll this date forward -- that is the expected outcome, not a failure.
binance-postmortem-live | The PUBLISHED Binance post states that Binance found no evidence of a wallet private key leak and that this was a patient human intrusion rather than an AI agent, which the promised technical post-mortem may overturn | 2027-01-08 | https://jaklabs.io/blog/ai-did-not-steal-6-billion-from-binance | no evidence of any wallet private key leak | Same action as binance-postmortem, but this row watches the LIVE page rather than the draft in git. If this one fires and that one does not, the published copy was edited in the CRM and the two have drifted; fix the markdown in jak-labs/content-engine/drafts so the authored source and the live page agree again.
```
