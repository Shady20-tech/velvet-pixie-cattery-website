import type { Article, PlannedGuide } from "./types";

export const articles: Article[] = [
  {
    slug: "sphynx-skin-and-ear-care",
    title: "Sphynx skin and ear care",
    subtitle: "A weekly routine that keeps hairless skin healthy, and the ears that come with it.",
    category: "Sphynx care",
    breed: "sphynx",
    summary:
      "Sphynx skin produces the same oils as any cat, with no coat to wick them away. A bath every one to two weeks, ears once a week and a warm bed in winter prevent most of the problems adopters bring to us.",
    readTime: "7 min",
    published: "2026-10-02",
    updated: "2026-12-04",
    author: "Velvet Pixie Cattery",
    vetReviewed: true,
    takeaways: [
      "Bathe every 1–2 weeks with a cat-specific, fragrance-free cleanser — never human shampoo.",
      "Clean ears weekly, with a cotton pad on the outer folds only. No cotton buds down the canal.",
      "Hairless skin burns. Keep the sunniest window shaded or filmed, and skip the garden.",
      "Warmth is a welfare need, not a luxury: 20–22 °C, a heated bed, and a sweater that actually fits.",
    ],
    sections: [
      {
        id: "why",
        title: "Why hairless skin needs a routine",
        blocks: [
          {
            type: "paragraph",
            text: "A Sphynx is not a cat without a coat in the sense most people imagine. The skin carries a fine down, produces sebum exactly as a coated cat does, and has nowhere to put it. Oil collects in the folds, behind the ears and under the chin, where it traps dust and skin cells and eventually irritates.",
          },
          {
            type: "paragraph",
            text: "That is the whole logic of the routine: remove the oil before it becomes a problem, gently and on a schedule, so the cat never learns that handling means a fight.",
          },
          {
            type: "callout",
            title: "Start early",
            text: "A kitten bathed from four weeks old treats it as part of the week. A two-year-old cat bathed for the first time treats it as an assault. If you adopt an older Sphynx, spend two weeks just handling paws and ears before you introduce water.",
            tone: "note",
          },
        ],
      },
      {
        id: "bathing",
        title: "The bath, step by step",
        blocks: [
          {
            type: "paragraph",
            text: "Every one to two weeks is right for most Sphynx. Weekly if the skin feels tacky or the cat sleeps under the duvet; every ten days is typical. More often than weekly strips the skin and causes it to overproduce oil, which is the opposite of what you want.",
          },
          {
            type: "list",
            items: [
              "Warm the room first. A bathroom at 24 °C, with a towel already out, is the difference between compliance and escape.",
              "Fill a basin or sink to ankle depth with water at 37–38 °C — comfortable on your inner wrist.",
              "Wet the body with a cloth or jug. Keep water out of the ears and off the face.",
              "Apply a cat-specific, fragrance-free cleanser, work it into the folds and rinse for twice as long as feels necessary.",
              "Wrap the cat in a warm towel immediately and dry the folds properly. Damp skin in a cold room causes chills.",
              "Clean the ears after the bath, not before — the water loosens what you are about to remove.",
              "Reward. Every time. Even the cat who tolerates it deserves the same payment.",
            ],
            ordered: true,
          },
          {
            type: "callout",
            title: "What never goes on a cat",
            text: "Human shampoo, dish soap, tea tree oil, and anything containing essential oils or permethrin. Cats groom themselves, and these are toxic when ingested. If a product is not labelled for cats, it does not go on the cat.",
            tone: "warning",
          },
        ],
      },
      {
        id: "ears",
        title: "Ears: weekly, five minutes, no cotton buds",
        blocks: [
          {
            type: "paragraph",
            text: "Sphynx ears produce more wax than most breeds, and the shape holds it. A little brown wax is normal. A dark, coffee-ground discharge, an odour, or head-shaking is not — that is a vet visit, not a cleaning problem.",
          },
          {
            type: "list",
            items: [
              "Squeeze cat ear cleaner onto a cotton pad, not into the ear canal.",
              "Wipe the outer folds and the visible part of the canal with your finger wrapped in the pad.",
              "Never push a cotton bud into the canal. You cannot see past the bend and you will pack wax deeper.",
              "One pad per ear. Do not carry dirt from one side to the other.",
              "If the ear looks red, swollen or painful, stop and book the vet.",
            ],
          },
        ],
      },
      {
        id: "sun",
        title: "Sun protection",
        blocks: [
          {
            type: "paragraph",
            text: "Hairless skin burns, and repeated sun exposure on pale cats is a genuine skin-cancer risk. The practical answer is environmental rather than chemical: shade, UV window film on the sunniest glass, and a cat bed that is not directly in a sunbeam for six hours a day.",
          },
          {
            type: "paragraph",
            text: "Pet-safe sunscreens exist, but a cat will lick them off. We do not rely on them. If your cat insists on the windowsill at midday, film the window.",
          },
        ],
      },
      {
        id: "winter",
        title: "Warmth in winter",
        blocks: [
          {
            type: "paragraph",
            text: "These cats run warm and lose heat fast. Cold is not a preference for a Sphynx, it is discomfort — and they will find the radiator, the laptop or your neck if you do not provide something better.",
          },
          {
            type: "list",
            items: [
              "Keep the house at 20–22 °C. Below 18 °C, most Sphynx need a sweater indoors.",
              "A heated bed with a chew-proof cable, or a microwaveable pad under a blanket, gives a reliable warm spot.",
              "Sweaters should cover the chest and back without restricting the shoulders. If the cat walks stiffly, it is too tight.",
              "Check for overheating: panting, flushed skin or restlessness in a sweater means take it off.",
              "Drafts matter more than air temperature. A cushion next to a cold window is not a warm bed.",
            ],
          },
        ],
      },
      {
        id: "nails-teeth",
        title: "Nails, paws and teeth",
        blocks: [
          {
            type: "paragraph",
            text: "Nail beds collect oil and become tacky, which is why Sphynx nails look grubby faster than other breeds. Trim every one to two weeks and wipe the nail beds with the same pad you used on the ears. Teeth need brushing two to three times a week — hairless breeds are no more prone to dental disease, but they are no less prone either.",
          },
        ],
      },
      {
        id: "normal-or-vet",
        title: "Normal, or a vet visit?",
        blocks: [
          {
            type: "table",
            head: ["What you see", "Normal", "Call the vet"],
            rows: [
              ["Brown wax in the ear", "Yes, weekly cleaning keeps it down", "Dark discharge, smell, head-shaking"],
              ["Greasy skin", "Yes, between baths", "Rash, scabs, or skin that stays greasy a day after a bath"],
              ["Blackheads on the chin", "Common, and mostly cosmetic", "Swelling, pus or pain"],
              ["Pink skin after sun", "Mild warmth", "Redness that persists, or any blister"],
              ["Small bald patches", "Occasional, especially on pressure points", "Spreading patches, itching, or flaking"],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "devon-rex-coat-care",
    title: "Devon Rex coat care",
    subtitle: "The curls are fragile. Here is how to keep them, without brushing them away.",
    category: "Devon Rex care",
    breed: "devon-rex",
    summary:
      "Devon Rex coats are short, thin and waved — and they are easy to ruin with kindness. Gentle weekly handling, a bath every four to eight weeks and correct ear care keep the coat and skin in condition.",
    readTime: "6 min",
    published: "2026-10-02",
    updated: "2026-12-04",
    author: "Velvet Pixie Cattery",
    vetReviewed: true,
    takeaways: [
      "Do not brush a Devon daily. Fingers or a soft rubber mitt once a week is enough.",
      "Bathe every 4–8 weeks, or when the coat feels greasy at the base.",
      "Ears weekly: the breed's large ears trap wax, and wax left alone becomes an infection.",
      "Low shedding is not no shedding. Expect fine hair on dark furniture, forever.",
    ],
    sections: [
      {
        id: "the-coat",
        title: "What the coat actually is",
        blocks: [
          {
            type: "paragraph",
            text: "A Devon Rex coat is short, fine and waved, sometimes almost absent on the belly and throat. The wave comes from a mutation in the same gene family that produces the Sphynx's hairlessness, which is why Devons have thin, breakable hair and why some lines are greasier than others.",
          },
          {
            type: "paragraph",
            text: "Because the coat is thin, it does not protect the skin the way a normal coat does. Devons get cold easily, sunburn on pale areas, and skin irritation from products that a coated cat would never notice.",
          },
        ],
      },
      {
        id: "brushing",
        title: "Brushing: less than you think",
        blocks: [
          {
            type: "paragraph",
            text: "The most common coat mistake we see is daily brushing with a normal slicker brush. On a Devon that breaks the wave, irritates the skin and produces a sparse, fuzzy coat within weeks.",
          },
          {
            type: "list",
            items: [
              "Once a week, run your fingers through the coat. That is genuinely enough for most Devons.",
              "If you want a tool, use a soft rubber mitt in the direction of the coat, not against it.",
              "Never use a slicker, a rake or a furminator on a Devon. They are built for dense double coats.",
              "Leave the neck and chest alone — the hair there is finest and breaks first.",
              "If the coat feels greasy at the base rather than at the tips, it is time for a bath, not more brushing.",
            ],
          },
        ],
      },
      {
        id: "bathing",
        title: "Bathing, every four to eight weeks",
        blocks: [
          {
            type: "paragraph",
            text: "Some Devons stay clean for two months; others need a bath monthly. Judge by feel, not by the calendar: if the coat is tacky or the cat leaves a mark on a white pillowcase, it is time.",
          },
          {
            type: "list",
            items: [
              "Use a cat-specific, fragrance-free shampoo at half the label dose — thin coats take very little product.",
              "Water at 37–38 °C, warmed room, towel ready.",
              "Rinse longer than you think. Residue is what causes the flaking people blame on dry skin.",
              "Dry gently with a towel. Do not use a hot hairdryer; thin skin scalds.",
              "No conditioner unless your vet recommends one. Most coat conditioners weigh the wave down.",
            ],
            ordered: true,
          },
          {
            type: "callout",
            title: "Skip the puppy shampoo",
            text: "Dog products are formulated for a different skin pH and often contain permethrin or essential oils. Neither belongs on a cat that grooms itself.",
            tone: "warning",
          },
        ],
      },
      {
        id: "ears",
        title: "Ears: the weekly five minutes",
        blocks: [
          {
            type: "paragraph",
            text: "Devon ears are enormous and produce a lot of wax. Left alone, wax builds into a dark coating that eventually supports a bacterial or yeast infection — usually announced by a smell before anything else.",
          },
          {
            type: "list",
            items: [
              "Weekly is right for most Devons; twice weekly in summer if the ears are waxy.",
              "Use a vet-approved ear cleaner on a cotton pad. Wipe the folds, never the deep canal.",
              "Do not pluck ear hair unless your vet has asked you to. It protects the canal.",
              "Brown wax is normal. Coffee-ground discharge, redness, or one-sided head tilt is not.",
            ],
          },
        ],
      },
      {
        id: "paws-skin",
        title: "Paws, nails and skin hygiene",
        blocks: [
          {
            type: "paragraph",
            text: "Devons produce more sebum than most breeds, and it collects where the coat is thinnest: the chin, the base of the tail, the paw pads and the nail beds. Chin acne is common and usually harmless — a blackhead studded along the jaw that clears with weekly wiping.",
          },
          {
            type: "table",
            head: ["Problem", "What it looks like", "What to do"],
            rows: [
              ["Chin acne", "Blackheads or small bumps under the chin", "Wipe weekly; switch from plastic to ceramic or steel bowls"],
              ["Stud tail", "Greasy, dark patch at the tail base on entire males", "Bathe with degreasing cat shampoo; discuss neutering"],
              ["Greasy flanks", "Oily patches on the sides and belly", "Bathe; check food and bedding for residue"],
              ["Nail-bed grime", "Dark build-up under the nail", "Trim nails, wipe beds with a cotton pad each fortnight"],
            ],
          },
        ],
      },
      {
        id: "shedding",
        title: "Shedding and the honesty section",
        blocks: [
          {
            type: "paragraph",
            text: "Devons shed less than a normal cat, not nothing. The hair is short and fine, so it does not form tumbleweeds, but it does settle into fabric and it does cling to dark sofas. A lint roller in the hall is a realistic accessory for the first year.",
          },
          {
            type: "paragraph",
            text: "They also groom themselves and swallow hair, so hairballs happen occasionally. Weekly brushing with fingers helps; so does a hairball-friendly diet if your vet recommends one.",
          },
          {
            type: "callout",
            title: "Cold and sun",
            text: "The coat does not keep a Devon warm. At 18 °C or below they will seek laps, radiators and duvets. On pale cats, the ears and nose burn in strong sun — shade beats sunscreen, because sunscreen gets licked off.",
            tone: "note",
          },
        ],
      },
    ],
  },
];

export const plannedGuides: PlannedGuide[] = [
  {
    title: "Feeding a high-energy, low-body-fat cat",
    category: "Nutrition",
    summary:
      "Sphynx and Devon Rex run hot. Portioning, moisture-rich food, and reading body condition instead of the scale alone.",
    readTime: "8 min",
  },
  {
    title: "HCM in plain language",
    category: "Health",
    summary:
      "What a cardiac screening actually measures, why a clear scan is not a lifetime guarantee, and the questions to ask your vet.",
    readTime: "9 min",
  },
  {
    title: "The first 72 hours home",
    category: "New kitten",
    summary:
      "One room, one routine, no visitors. A calm, evidence-led settling plan for the first three days and nights.",
    readTime: "6 min",
  },
  {
    title: "Spay and neuter at six months",
    category: "Health",
    summary:
      "Why our contract asks for proof at six months, what recovery looks like, and how to prepare the house beforehand.",
    readTime: "5 min",
  },
  {
    title: "Kitten-proofing a small apartment",
    category: "Home setup",
    summary:
      "Vertical space, window safety, plants to remove and the three zones every kitten needs in a compact home.",
    readTime: "7 min",
  },
  {
    title: "Keeping a hairless cat warm in winter",
    category: "Home setup",
    summary:
      "Heated beds, sweater fit, draft-free corners and safe heat sources — plus what to avoid when the house gets cold.",
    readTime: "5 min",
  },
];
