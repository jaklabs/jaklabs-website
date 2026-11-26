import type { Faq } from './ai-smb'
import type { CitySlug } from './cities'

/**
 * The city pages under /ai-for-small-business.
 *
 * WHAT A CITY PAGE IS FOR
 *
 * Somebody types "AI consultant for small business in Grand Rapids" or "AI help
 * for my restaurant Detroit". National pages do not answer that search and the
 * big programmes have no Michigan presence to answer it either. A page that says
 * the city's name, names the work that city actually does, and states plainly
 * whether I will turn up in person is a better answer than anything currently
 * ranking for it.
 *
 * ⚠️ WHY EVERY FIELD BELOW IS WRITTEN OUT LONGHAND RATHER THAN TEMPLATED
 *
 * Google's search-spam policy names near-identical location pages as DOORWAY
 * pages, and demotes them. The mechanism is not a penalty somebody applies by
 * hand — a page whose only difference from its neighbour is the noun genuinely
 * carries no information, and the ranking reflects that honestly.
 *
 * So the LAYOUT is shared (one route renders all of these) and the WORDS are
 * not. Each city carries:
 *
 *   · `mix` + `sectors` — what that city's small businesses actually do. Not
 *     "a vibrant business community": the trades, the plants, the kinds of shop.
 *   · `useCase` — one worked example that could only be written about this city.
 *   · `delivery` — whether I drive there, and how far it is. Honest, per city.
 *   · `nearestProgram` — where the nearest OpenWorks pilot city is FROM HERE.
 *     Genuinely different for each one, and the most locally useful sentence on
 *     the page for an owner wondering what their options are.
 *   · `faq` — three questions in that city's terms.
 *
 * ⚠️ `scripts/check-cities.mjs` FAILS THE BUILD IF TWO CITIES CONVERGE. An
 * intention to keep these distinct has no observable, and this fleet's standing
 * rule is that a guard must make its own failure louder than its success. The
 * check compares each city's distinctive prose against every other city's and
 * refuses a pair that shares too much of it — so the doorway problem becomes a
 * red build rather than a ranking nobody can explain six months later.
 *
 * ⚠️ NOTHING HERE FAKES A PRESENCE. No address, no phone number, no "our
 * Detroit office", and LocalBusiness structured data ONLY on Lansing, which is
 * the one place JD is actually based. A Google Business Profile in a city you do
 * not operate from is a suspension, and schema claiming a location you do not
 * have is the same lie in a format a crawler reads.
 *
 * ── MICHIGAN ONLY, ON PURPOSE ──────────────────────────────────────────────
 *
 * The brief asked for the 20 OpenWorks cities as well, served remotely. They are
 * not here, for two reasons that are both blockers rather than preferences:
 *
 *   1. JD has not said he will take remote clients. The whole promise of these
 *      pages is "I turn up", and a page promising that in Fargo is false.
 *   2. I cannot write a true paragraph about the business mix of Jackson,
 *      Mississippi. I could write a plausible one, which is worse — 20 invented
 *      local paragraphs is precisely the doorway farm the note above forbids.
 *
 * `REMOTE_CANDIDATES` keeps the list visible so this stays a decision JD can
 * reverse rather than something that got lost.
 */

export interface City {
  slug: CitySlug
  /** As a resident would say it. Used in the <h1> and the title tag. */
  name: string
  /** Wider area, where the city name alone is too narrow to be useful. */
  area: string
  /** The <h1>. Written the way somebody searches, with the city in it. */
  headline: string
  /** Opening paragraph. Answers "is this person near me and do they get my town". */
  intro: string
  /** What the small businesses here actually do. Specific, or it is worthless. */
  mix: string
  /** Named sectors, for the chips and for `knowsAbout` in the structured data. */
  sectors: string[]
  /** One worked example that could only have been written about this city. */
  useCase: { title: string; detail: string }
  /** Whether I drive there, and how far. Never dressed up. */
  delivery: string
  /** Where the nearest OpenWorks pilot city is from here, as of Nov 2026. */
  nearestProgram: string
  /**
   * LocalBusiness structured data. TRUE FOR LANSING ONLY — it is where JD is.
   * Setting this on another city would be a fabricated location in the one
   * format written specifically for machines to believe.
   */
  localBusiness: boolean
  faq: Faq[]
}

export const CITIES: City[] = [
  {
    slug: 'lansing',
    name: 'Lansing',
    area: 'Lansing, East Lansing, Okemos, Haslett and the surrounding townships',
    headline: 'AI help for small businesses in Lansing, Michigan',
    intro:
      'I live here. The software I am best known for runs a handyman company in Haslett, so when '
      + 'I say I will come and sit with you while you use the thing I built, that is a fifteen-'
      + 'minute drive rather than a promise about a video call.',
    mix:
      'Greater Lansing is not one industry, it is four that barely talk to each other: state '
      + 'government and the contractors around it, Michigan State and the services feeding a '
      + 'student city, auto assembly and its suppliers, and a large insurance and healthcare '
      + 'employer base downtown. Underneath all of it is the part I actually work with — the '
      + 'trades and service businesses in Haslett, Okemos, DeWitt, Grand Ledge and Holt, run by '
      + 'an owner who is also the estimator, the dispatcher and the person chasing the invoice.',
    sectors: [
      'Home services and the trades',
      'Restaurants and retail around campus',
      'Auto suppliers and machine shops',
      'Insurance and professional services',
      'Clinics, dental and wellness',
      'State-government contractors',
    ],
    useCase: {
      title: 'The one I did to my own company first',
      detail:
        'Haslett Handyman is mine, and it was run the way most trade businesses are run: quotes '
        + 'in my head, jobs in a group chat, invoices going out when I remembered. I rebuilt it '
        + 'so an enquiry becomes a ticket with the job details already attached, work orders are '
        + 'usable on a phone in a driveway, and invoices are raised off completed work instead of '
        + 'memory. That is where the figures on this site come from — not a case study somebody '
        + 'let me write, a company I still answer the phone for.',
    },
    delivery:
      'In person, same week, and it is a short drive wherever you are in the tri-county. This is '
      + 'the one city on this site where I can be standing in your shop the day after we talk.',
    nearestProgram:
      'OpenAI\'s OpenWorks programme, which puts a paid AI coach into a city for free, has no '
      + 'Michigan city at all. From Lansing the nearest pilot cities are South Bend and '
      + 'Cleveland, both in another state. If one ever lands here, go — and I will still be the '
      + 'person you call when you want it built rather than taught.',
    localBusiness: true,
    faq: [
      {
        q: 'Will you actually come to my shop in Lansing?',
        a: 'Yes, and that is the main reason to hire me over somebody cheaper on the internet. '
          + 'I am in Haslett. Most of greater Lansing is inside half an hour, and the part of '
          + 'this work that fails remotely is the bit where I watch you use it and find out that '
          + 'the thing I built assumed something untrue about your week.',
      },
      {
        q: 'Do you only work with trades businesses?',
        a: 'No, though that is where the proof is. The three problems — getting work in, running '
          + 'the work, getting paid — are the same in a dental practice, a restaurant and a '
          + 'machine shop, and what changes is the paperwork\'s name. If yours is a kind of '
          + 'business I have not built for, I will say so on the call rather than after it.',
      },
      {
        q: 'I run a restaurant near campus. The problem is staffing, not paperwork.',
        a: 'Then I am probably the wrong call, and I would rather tell you in the free half-hour '
          + 'than sell you something. AI does not fix a rota nobody will cover. Where it does '
          + 'help a campus-area restaurant is the ordering, the supplier invoices and the '
          + 'reviews nobody has time to answer — if none of those is costing you real money, '
          + 'keep your money.',
      },
    ],
  },
  {
    slug: 'detroit',
    name: 'Detroit',
    area: 'Detroit, Dearborn, Warren, Southfield and the surrounding metro',
    headline: 'AI help for small businesses in Detroit',
    intro:
      'Most of the AI being talked about in Detroit is being talked about by the car companies. '
      + 'Almost none of it has reached the suppliers, the shops and the independent restaurants '
      + 'that make up the rest of the city, and the gap between those two conversations is the '
      + 'whole reason this page exists.',
    mix:
      'Metro Detroit\'s small-business economy runs on the supply chain rather than on the '
      + 'assembly line: fabrication and machine shops, tool and die, industrial service '
      + 'contractors, freight brokers and couriers moving parts on a schedule somebody else set. '
      + 'Alongside that is an independent restaurant and retail scene in Corktown, Midtown, '
      + 'Mexicantown and the avenues, and a very large building-trades sector working on stock '
      + 'that is often a century old.',
    sectors: [
      'Machine, tool and fabrication shops',
      'Industrial and building contractors',
      'Freight brokers and couriers',
      'Independent restaurants and retail',
      'Automotive service and repair',
      'Healthcare and home care',
    ],
    useCase: {
      title: 'The shop quoting from emailed drawings',
      detail:
        'A small fabrication shop gets requests for quote as email attachments — a PDF drawing, '
        + 'a spec sheet, a purchase order with the quantities buried in it — and somebody reads '
        + 'each one and retypes six fields into a quote. That is a full afternoon a week, it is '
        + 'the afternoon where the mistakes happen, and the job nobody got to in time is the job '
        + 'that went to a competitor. Documents in, structured data out, with anything the system '
        + 'is unsure about going to a human instead of being guessed, is the most reliably '
        + 'valuable build I do and this city is full of the shape of business that needs it.',
    },
    delivery:
      'In person. Detroit is about ninety minutes from me on I-96, so I batch visits into full '
      + 'days rather than dropping in — which in practice works better for a shop floor anyway, '
      + 'because I see a whole shift rather than an hour of it.',
    nearestProgram:
      'If you are waiting for one of the big free AI programmes to come to Detroit, as of '
      + 'November 2026 none has: the OpenWorks pilot runs in 20 cities and Cleveland is the '
      + 'closest, in a different state. Michigan has none of them.',
    localBusiness: false,
    faq: [
      {
        q: 'Are you based in Detroit?',
        a: 'No — I am in the Lansing area, about an hour and a half away, and I say so rather '
          + 'than renting a mailbox on Woodward and calling it an office. I come to you in '
          + 'person for the work that needs it, which is the first conversation and the week you '
          + 'start using what I built.',
      },
      {
        q: 'We are a supplier with customer requirements to meet. Does AI create a problem there?',
        a: 'It can, and that is exactly the part to design around rather than hope about. If '
          + 'your customer requires traceability on a document, the answer is a system that '
          + 'records what it did and routes anything uncertain to a person — never one that '
          + 'quietly decides. I will show you where every record is kept before you commit to '
          + 'anything, and if your contract forbids the approach, that ends it.',
      },
      {
        q: 'I run one restaurant, not a group. Is this worth it at my size?',
        a: 'Often not, and the honest test is volume. If supplier invoices, online orders and '
          + 'review replies add up to a few hours a week, that is worth automating; if it is '
          + 'twenty minutes, it is not, and I will tell you so in the free half-hour. A single '
          + 'location with a working POS usually needs one small thing rather than a build.',
      },
    ],
  },
  {
    slug: 'grand-rapids',
    name: 'Grand Rapids',
    area: 'Grand Rapids, Wyoming, Kentwood, Grandville and West Michigan',
    headline: 'AI help for small businesses in Grand Rapids',
    intro:
      'Grand Rapids has an unusual small-business economy for a Michigan city: a lot of it makes '
      + 'or grows something and then sells it wholesale to somebody else. That changes what is '
      + 'worth automating, because the paperwork is not customer paperwork, it is account '
      + 'paperwork.',
    mix:
      'West Michigan is a manufacturing region first — office furniture and its long tail of '
      + 'suppliers, metal and plastics, and the food processing and agriculture of the Ridge to '
      + 'the north. On top of that sit two sectors with very different rhythms: the health '
      + 'employers along the Medical Mile, and a dense food-and-drink scene of breweries, '
      + 'roasters, bakeries and independent kitchens that mostly sell both over a counter and '
      + 'into other people\'s shops.',
    sectors: [
      'Breweries, roasters and food producers',
      'Furniture and component suppliers',
      'Metal, plastics and light manufacturing',
      'Food processing and agriculture',
      'Clinics and health services',
      'Construction and specialty trades',
    ],
    useCase: {
      title: 'Wholesale orders arriving three different ways',
      detail:
        'A producer selling into other people\'s shops takes orders by text from one buyer, email '
        + 'from another and a phone call from the third, and nobody can say on a Tuesday what is '
        + 'owed or what is going out on Thursday. The build is not a new ordering portal that '
        + 'buyers will refuse to use — it is reading the orders where they already arrive, '
        + 'turning them into one list, and raising the invoice off what actually shipped. The '
        + 'difference between that and a spreadsheet is that nobody has to remember to update it.',
    },
    delivery:
      'In person. Grand Rapids is about seventy minutes from me straight down I-96, which makes '
      + 'it the easiest place outside Lansing for me to be in the room on short notice.',
    nearestProgram:
      'No free national AI programme currently runs in West Michigan. The nearest OpenWorks '
      + 'pilot cities to Grand Rapids are South Bend and Chicago, both outside the state, so an '
      + 'owner here who wants hands-on help has to either travel for it or pay somebody local.',
    localBusiness: false,
    faq: [
      {
        q: 'How often would you actually be in Grand Rapids?',
        a: 'As often as the build needs, and it is a seventy-minute drive rather than a flight, '
          + 'so that is a real answer. Typically the first conversation and then the week you '
          + 'start using it, in person, with whatever else fits a call. I am based near Lansing '
          + 'and I do not claim a West Michigan office.',
      },
      {
        q: 'We sell wholesale and retail. Does that double the work?',
        a: 'It usually halves the value of a packaged product and raises the value of a build, '
          + 'which is the honest version of a sales pitch. Off-the-shelf tools tend to assume '
          + 'you are one or the other, so businesses doing both end up maintaining two systems '
          + 'and reconciling by hand. That reconciliation is normally the first thing worth '
          + 'automating.',
      },
      {
        q: 'Do you work with food and beverage producers specifically?',
        a: 'I have not built for a brewery or a roaster, and I would rather say that than imply '
          + 'otherwise. What I have built repeatedly is order intake, invoicing and "what is '
          + 'owed", which is the same shape of problem — and if there is a licensing or '
          + 'inspection requirement I do not understand, finding that out is part of the free '
          + 'half-hour rather than a surprise later.',
      },
    ],
  },
  {
    slug: 'ann-arbor',
    name: 'Ann Arbor',
    area: 'Ann Arbor, Ypsilanti, Saline and Washtenaw County',
    headline: 'AI help for small businesses in Ann Arbor',
    intro:
      'Ann Arbor is the one city on this list where the problem is usually not that a business '
      + 'has never tried AI. It is that an owner is paying for three or four AI subscriptions, '
      + 'nobody is quite sure which of them is doing anything, and none of them is connected to '
      + 'the system that actually bills the customer.',
    mix:
      'Washtenaw County\'s small businesses skew professional and technical in a way the rest of '
      + 'the state does not — research and lab spinouts, software and engineering consultancies, '
      + 'legal and accounting practices, specialist clinics. Around that sits an independent '
      + 'retail and restaurant strip downtown and on the edges of campus that lives or dies on '
      + 'an academic calendar, plus the trades and property managers serving a very large rental '
      + 'market.',
    sectors: [
      'Professional and technical services',
      'Research, lab and biotech spinouts',
      'Legal and accounting practices',
      'Independent retail and restaurants',
      'Property management and rentals',
      'Specialist clinics and therapy',
    ],
    useCase: {
      title: 'Four subscriptions and nothing joined up',
      detail:
        'A small professional-services firm here is likely already paying for a chat assistant, '
        + 'a meeting transcriber, something that drafts documents and whatever its software '
        + 'vendor bolted on last quarter. Every one of them produces text a person then copies '
        + 'somewhere else. The build is rarely another subscription — it is wiring what you '
        + 'already pay for into the place the work lands, so a transcript becomes a billable '
        + 'entry and a drafted document arrives attached to the right matter. Cheaper than '
        + 'buying a fifth tool, and it is the step everyone skips.',
    },
    delivery:
      'In person. Ann Arbor is about an hour from me, the shortest trip on this page after '
      + 'Lansing itself, so being in the room is easy to arrange and I will not try to talk you '
      + 'into doing it over a call.',
    nearestProgram:
      'Ann Arbor has no shortage of people who will talk to you about AI, which makes it unlike '
      + 'the rest of this list — but it still has no free national programme, with the nearest '
      + 'OpenWorks pilot cities being Cleveland and Chicago. What is scarce here is not advice, '
      + 'it is somebody who will build and then leave it working.',
    localBusiness: false,
    faq: [
      {
        q: 'We already use AI tools. What would you add?',
        a: 'Probably nothing new, and that is the point — the work is usually connection rather '
          + 'than capability. The question I ask is where the output of each tool goes, and the '
          + 'answer is almost always "someone copies it into something else". That copying is '
          + 'the job worth removing, and it needs a build rather than a better subscription.',
      },
      {
        q: 'Can you work with our in-house technical people rather than around them?',
        a: 'Yes, and in this town that is often the right shape. I take embedded work — I sit '
          + 'with your team, build the piece nobody has had time for, and document it so they '
          + 'own it afterwards. There is a page at /engineering about exactly how I do that, '
          + 'including public code and the bugs I found in my own.',
      },
      {
        q: 'Our work touches confidential client material. Is this a non-starter?',
        a: 'Not automatically, but it determines the design, and you should be suspicious of '
          + 'anyone who answers it faster than that. Some of what I build never sends your data '
          + 'to a model at all because the task did not need one. Where a model is involved I '
          + 'will tell you which service sees what, what is retained and what is not, before you '
          + 'decide — and for anything with a professional confidentiality duty attached, that '
          + 'conversation happens first.',
      },
    ],
  },
  {
    slug: 'kalamazoo',
    name: 'Kalamazoo',
    area: 'Kalamazoo, Portage, Battle Creek and Southwest Michigan',
    headline: 'AI help for small businesses in Kalamazoo',
    intro:
      'Southwest Michigan has a lot of small businesses whose real product is a record: the part '
      + 'is made, and then somebody proves it was made correctly. That is an unglamorous problem '
      + 'and an unusually good one to automate, because the proving is almost entirely retyping.',
    mix:
      'Kalamazoo\'s economy still carries its pharmaceutical and life-sciences heritage, and '
      + 'around it sit medical-device and precision manufacturers, metal fabrication, and the '
      + 'suppliers who serve both. Add a well-known craft brewing and food scene, the services '
      + 'around Western Michigan University, the agriculture of the surrounding counties, and a '
      + 'downtown of independent retailers that has been rebuilt more than once.',
    sectors: [
      'Precision and medical-device manufacturing',
      'Life sciences and lab services',
      'Metal fabrication and tooling',
      'Breweries and food producers',
      'Agriculture and growers',
      'Independent downtown retail',
    ],
    useCase: {
      title: 'The paperwork that proves the work',
      detail:
        'A small supplier here may ship a perfectly good part and still fail an audit, because '
        + 'the certificate, the inspection record and the batch note live in three places and '
        + 'one of them is a filing cabinet. The build is not a quality-management platform — '
        + 'those exist and they are expensive. It is pulling the fields out of the documents you '
        + 'already produce, filing them against the job automatically, and flagging the one that '
        + 'is missing before a customer asks for it. The value is not time saved, it is the audit '
        + 'you do not fail.',
    },
    delivery:
      'In person. Kalamazoo is about eighty minutes from me on I-94, so I come to you for the '
      + 'first conversation and for the week you start using what I built, and handle the rest '
      + 'between visits.',
    nearestProgram:
      'Kalamazoo is, by geography, the closest Michigan city to one of these programmes: South '
      + 'Bend is an OpenWorks pilot city and it is roughly an hour and a half south. It is also '
      + 'in Indiana, which is the whole point — the programme runs in 20 US cities and not one '
      + 'of them is in this state.',
    localBusiness: false,
    faq: [
      {
        q: 'Would you drive to Kalamazoo for a small job?',
        a: 'For the free half-hour, yes, or we do that on a call if you would rather not spend '
          + 'the morning on it. For a build, the first visit and the handover visit are in '
          + 'person and that is not negotiable from my side — it is about eighty minutes, and '
          + 'the work that fails remotely is exactly the watching-you-use-it part.',
      },
      {
        q: 'We supply into regulated customers. Can AI be anywhere near our records?',
        a: 'It can be near the retyping and it should stay away from the judgement, which is a '
          + 'design decision rather than a policy I can wave at you. Extracting a value off a '
          + 'certificate and filing it against a job is safe when the system records what it '
          + 'read and sends anything ambiguous to a person; having a model decide whether a part '
          + 'passes is not something I would build. If your customer\'s requirements rule out the '
          + 'approach, I will tell you that rather than work around them.',
      },
      {
        q: 'South Bend has one of the free programmes. Should I just go there?',
        a: 'If you have never used any of this, genuinely yes — go, it is a good afternoon and it '
          + 'costs you a drive. What you will come back with is the ability to use a chat window, '
          + 'which is worth having and is not the same as having the job done. Come to me when '
          + 'you want the part that keeps running after the workshop ends.',
      },
    ],
  },
]

/**
 * The 20 OpenWorks pilot cities, as of November 2026, for a REMOTE offer.
 *
 * ⚠️ NOT PAGES. Two gates, both open:
 *
 *   1. JD has not confirmed he will take remote clients. Every city page above
 *      promises I turn up in person; that promise cannot be made here, so the
 *      pages would have to say "delivered remotely, with on-site visits by
 *      arrangement" — which is a different offer and his call to make, not mine.
 *   2. There is no honest local paragraph available. Writing 20 plausible ones
 *      is the doorway farm the header of this file forbids.
 *
 * Kept as data so the list is a decision rather than a thing that got lost. If
 * JD says yes, each city still needs real local content before it gets a page —
 * and the ones that cannot get it do not get one.
 */
export const REMOTE_CANDIDATES = [
  'Chicago', 'Kansas City', 'Fargo', 'Madison', 'Cleveland', 'South Bend',
  'St. Louis', 'Jackson MS', 'Charlotte', 'Oklahoma City', 'Charleston SC',
  'Nashville', 'Austin', 'Houston', 'Atlanta', 'Los Angeles',
  'Incline Village NV', 'Olympia', 'Seattle', 'New York',
]

export const getCity = (slug: string) => CITIES.find((c) => c.slug === slug)
export const citySlugs = () => CITIES.map((c) => c.slug)
