/* ==========================================================================
   Formulary — data.js
   All static content: quiz questions, product library, chatbot knowledge
   base, ingredient glossary, and field-note articles.
   ========================================================================== */

const QUIZ_QUESTIONS = [
  {
    id: "skinType",
    label: "01",
    title: "How would you describe your skin type?",
    sub: "Pick the closest match — there's no wrong answer.",
    multi: false,
    options: [
      { value: "oily", text: "Oily", note: "Shiny most of the day, prone to congestion" },
      { value: "dry", text: "Dry", note: "Feels tight, flaky, or rough often" },
      { value: "combination", text: "Combination", note: "Oily T-zone, drier cheeks" },
      { value: "normal", text: "Normal / balanced", note: "Rarely oily or tight" },
      { value: "sensitive", text: "Sensitive", note: "Reacts easily — redness, stinging, heat" }
    ]
  },
  {
    id: "concerns",
    label: "02",
    title: "What are you most trying to fix?",
    sub: "Choose up to two. We'll build the routine around these.",
    multi: true,
    max: 2,
    options: [
      { value: "acne", text: "Breakouts & clogged pores" },
      { value: "dullness", text: "Dullness & uneven tone" },
      { value: "aging", text: "Fine lines & firmness" },
      { value: "redness", text: "Redness & sensitivity" },
      { value: "dehydration", text: "Dehydration & tightness" },
      { value: "pores", text: "Enlarged pores & texture" }
    ]
  },
  {
    id: "midday",
    label: "03",
    title: "By the middle of the day, your skin usually feels…",
    sub: "Think about a normal day, no product touch-ups.",
    multi: false,
    options: [
      { value: "shiny", text: "Shiny all over" },
      { value: "tight", text: "Tight and flaky" },
      { value: "tzone", text: "Shiny only down the center" },
      { value: "comfortable", text: "Comfortable, no change" },
      { value: "irritated", text: "Warm, red, or reactive" }
    ]
  },
  {
    id: "spf",
    label: "04",
    title: "How often do you currently wear SPF?",
    sub: "Be honest — this changes how we sequence your morning.",
    multi: false,
    options: [
      { value: "daily", text: "Every day, rain or shine" },
      { value: "sometimes", text: "Only when I remember" },
      { value: "rarely", text: "Rarely or never" }
    ]
  },
  {
    id: "budget_time",
    label: "05",
    title: "How many minutes do you want to spend on skincare?",
    sub: "This sets how many steps we hand you.",
    multi: false,
    options: [
      { value: "quick", text: "Quick — 3 to 4 steps" },
      { value: "standard", text: "Standard — 5 steps" },
      { value: "full", text: "Full ritual — 7 or more steps" }
    ]
  },
  {
    id: "spend",
    label: "06",
    title: "What's your comfort zone for product prices?",
    sub: "We'll only suggest items in this tier.",
    multi: false,
    options: [
      { value: "budget", text: "Budget-friendly" },
      { value: "mid", text: "Mid-range" },
      { value: "splurge", text: "Splurge-worthy" }
    ]
  }
];

/* Product library ---------------------------------------------------------
   category values used by the routine engine:
   cleanser, cleanser-oil, toner, serum-vitc, serum-niacinamide,
   serum-hyaluronic, serum-acne, exfoliant-aha, exfoliant-bha, retinol,
   moisturizer-gel, moisturizer-cream, eye-cream, facial-oil, spf, mask
*/
const PRODUCTS = [
  { name: "Bare Slate Gel Cleanser", category: "cleanser", tiers: ["budget", "mid", "splurge"], types: ["oily", "combination", "normal"], concerns: ["acne", "pores"], key: "Green tea + salicylic trace", blurb: "A foaming gel that clears the day without stripping." },
  { name: "Quiet Milk Cleanser", category: "cleanser", tiers: ["budget", "mid", "splurge"], types: ["dry", "sensitive", "normal"], concerns: ["dehydration", "redness"], key: "Oat + ceramide", blurb: "Cream-to-milk texture built for reactive skin." },
  { name: "First Press Cleansing Oil", category: "cleanser-oil", tiers: ["mid", "splurge"], types: ["oily", "combination", "dry", "normal"], concerns: ["acne", "dullness"], key: "Camellia + sunflower oil", blurb: "Melts SPF and makeup before your second cleanse." },
  { name: "Even Keel Toner", category: "toner", tiers: ["budget", "mid"], types: ["oily", "combination", "normal", "dry"], concerns: ["pores", "dullness"], key: "Niacinamide 4%", blurb: "Preps skin and tightens the look of pores." },
  { name: "Low Tide Essence", category: "toner", tiers: ["mid", "splurge"], types: ["dry", "sensitive", "normal"], concerns: ["dehydration", "redness"], key: "Birch sap + panthenol", blurb: "A hydrating first layer for thirsty, reactive skin." },
  { name: "Citrine Vitamin C Serum", category: "serum-vitc", tiers: ["mid", "splurge"], types: ["normal", "combination", "oily", "dry"], concerns: ["dullness", "aging"], key: "15% L-ascorbic acid", blurb: "Brightens tone and softens the look of dark marks." },
  { name: "Daybreak C Drops", category: "serum-vitc", tiers: ["budget"], types: ["normal", "combination", "oily"], concerns: ["dullness"], key: "10% sodium ascorbyl phosphate", blurb: "A gentler vitamin C for beginners and sensitive types." },
  { name: "Flat Line Niacinamide 10%", category: "serum-niacinamide", tiers: ["budget", "mid"], types: ["oily", "combination"], concerns: ["pores", "acne"], key: "Niacinamide + zinc", blurb: "Regulates oil and refines texture over time." },
  { name: "Well Water Hyaluronic Serum", category: "serum-hyaluronic", tiers: ["budget", "mid", "splurge"], types: ["dry", "normal", "combination", "sensitive", "oily"], concerns: ["dehydration"], key: "5-weight hyaluronic acid", blurb: "Layers of water-binding acid for lasting plumpness." },
  { name: "Clear Signal Spot Serum", category: "serum-acne", tiers: ["budget", "mid"], types: ["oily", "combination"], concerns: ["acne"], key: "2% salicylic acid", blurb: "A leave-on treatment for breakout-prone areas." },
  { name: "Soft Reset AHA 8%", category: "exfoliant-aha", tiers: ["mid", "splurge"], types: ["dry", "normal", "combination"], concerns: ["dullness", "aging"], key: "Glycolic + lactic acid", blurb: "A weekly polish for tone and texture, not for daily use." },
  { name: "Clean Slate BHA 2%", category: "exfoliant-bha", tiers: ["budget", "mid"], types: ["oily", "combination"], concerns: ["acne", "pores"], key: "Salicylic acid", blurb: "Oil-soluble exfoliant that reaches inside the pore." },
  { name: "Long Game Retinol 0.3%", category: "retinol", tiers: ["mid", "splurge"], types: ["normal", "combination", "oily", "dry"], concerns: ["aging", "dullness", "acne"], key: "Encapsulated retinol", blurb: "A slow-release retinoid for beginners building tolerance." },
  { name: "Cloud Cushion Gel Cream", category: "moisturizer-gel", tiers: ["budget", "mid"], types: ["oily", "combination", "normal"], concerns: ["dehydration", "pores"], key: "Hyaluronic + squalane", blurb: "Lightweight hydration with no greasy finish." },
  { name: "Deep Rest Barrier Cream", category: "moisturizer-cream", tiers: ["budget", "mid", "splurge"], types: ["dry", "sensitive", "normal"], concerns: ["dehydration", "redness"], key: "Ceramide 3 + cholesterol", blurb: "A rich cream that rebuilds a compromised barrier." },
  { name: "Wide Awake Eye Cream", category: "eye-cream", tiers: ["mid", "splurge"], types: ["normal", "dry", "combination", "oily", "sensitive"], concerns: ["aging", "dullness"], key: "Caffeine + peptides", blurb: "De-puffs and softens fine lines around the eyes." },
  { name: "Last Drop Facial Oil", category: "facial-oil", tiers: ["mid", "splurge"], types: ["dry", "normal", "sensitive"], concerns: ["dehydration", "aging"], key: "Rosehip + squalane", blurb: "Seals in every layer beneath it on cold, dry nights." },
  { name: "Overcast SPF 50 Fluid", category: "spf", tiers: ["budget", "mid"], types: ["oily", "combination", "normal"], concerns: ["dullness", "aging"], key: "Broad-spectrum, matte finish", blurb: "A weightless daily shield that layers under makeup." },
  { name: "Halo Tinted SPF 50", category: "spf", tiers: ["mid", "splurge"], types: ["dry", "sensitive", "normal"], concerns: ["redness", "aging"], key: "Broad-spectrum + iron oxide", blurb: "Tinted mineral SPF that also softens redness." },
  { name: "Still Water Sleeping Mask", category: "mask", tiers: ["mid", "splurge"], types: ["dry", "sensitive", "normal"], concerns: ["dehydration", "redness"], key: "Centella + panthenol", blurb: "An overnight seal for barrier repair while you sleep." },
  { name: "Clarity Clay Mask", category: "mask", tiers: ["budget", "mid"], types: ["oily", "combination"], concerns: ["acne", "pores"], key: "Kaolin + zinc", blurb: "A weekly draw for oil and congestion, ten minutes flat." }
];

/* Chatbot knowledge base ----------------------------------------------- */
const SKIN_KB = [
  {
    tags: ["order", "layer", "layering", "sequence", "steps in order"],
    answer: "General rule: thinnest to thickest. Cleanse, toner or essence, treatment serums (water-based first, oil-based last), spot treatment, moisturizer, then SPF in the morning or an oil to seal at night."
  },
  {
    tags: ["retinol", "retinoid", "tretinoin"],
    answer: "Start retinol two to three nights a week on fully dry skin, always followed by moisturizer. Build up slowly over four to six weeks, and pair it with SPF the next morning since it increases sun sensitivity."
  },
  {
    tags: ["vitamin c", "vit c", "ascorbic"],
    answer: "Vitamin C works best in the morning, under SPF, to help fight environmental damage through the day. Store it somewhere dark and cool — it oxidizes fast once opened, so watch for it turning a deep amber color."
  },
  {
    tags: ["sunscreen", "spf", "reapply", "sun protection"],
    answer: "Apply about a quarter teaspoon for the face alone, roughly fifteen minutes before sun exposure, and reapply every two hours outdoors. Indoors on a normal day, one solid morning application is usually enough."
  },
  {
    tags: ["acne", "breakout", "pimple", "blemish", "spot"],
    answer: "Salicylic acid (BHA) is the go-to for clogged pores since it's oil-soluble, while benzoyl peroxide works faster on active inflammation. Avoid combining strong exfoliants and retinol on the same night while your skin adjusts."
  },
  {
    tags: ["dry", "dryness", "flaky", "flaking", "tight"],
    answer: "Look for ceramides and ceramide-supporting ingredients to rebuild your barrier, and layer a humectant like hyaluronic acid on damp skin before sealing with a heavier cream or oil."
  },
  {
    tags: ["oily", "oil control", "shine", "greasy"],
    answer: "Oily skin still needs a moisturizer — skipping it can trigger more oil production. Reach for a gel-cream texture and niacinamide, which helps regulate sebum without over-stripping skin."
  },
  {
    tags: ["sensitive", "redness", "irritat", "reactive", "sting"],
    answer: "Simplify the routine to a gentle cleanser, a barrier-repairing moisturizer, and mineral SPF. Introduce one new active at a time, and wait at least a week before judging whether it agrees with your skin."
  },
  {
    tags: ["patch test", "test a new product", "allergic"],
    answer: "Apply a small amount behind your ear or on your inner forearm once a day for three days before using a new product on your face. Watch for redness, itching, or bumps before committing to full use."
  },
  {
    tags: ["exfoliate", "exfoliation", "aha", "bha", "how often"],
    answer: "Two to three times a week is plenty for most skin types. Over-exfoliating shows up as tightness, a shiny or raw look, and sudden sensitivity to products you normally tolerate."
  },
  {
    tags: ["purge", "purging", "breaking out from new product"],
    answer: "Purging usually happens with retinoids and acids in the first two to six weeks, shows up where you normally break out, and clears faster than usual. A true reaction shows up in new areas and tends to linger."
  },
  {
    tags: ["niacinamide"],
    answer: "Niacinamide pairs well with almost everything and helps with oil control, redness, and the look of pores. It's one of the few actives gentle enough for daily use in both the morning and evening."
  },
  {
    tags: ["hyaluronic", "ha ", "hyaluronic acid"],
    answer: "Hyaluronic acid pulls in water, so it works best applied to damp skin and sealed with a moisturizer right after — used on dry skin in a dry climate, it can occasionally pull moisture the other way."
  },
  {
    tags: ["double cleanse", "double cleansing"],
    answer: "Double cleansing means an oil or balm cleanser first to lift SPF and makeup, followed by a gentle water-based cleanser to clear anything left behind. It's most useful on nights you've worn sunscreen or makeup."
  },
  {
    tags: ["dont mix", "don't mix", "combine", "mixing actives", "together"],
    answer: "A few pairs to keep on separate nights: retinol with AHA or BHA, and retinol with vitamin C. Niacinamide and hyaluronic acid are safe with almost anything, including retinol."
  },
  {
    tags: ["pregnan", "breastfeed"],
    answer: "During pregnancy or while breastfeeding, most dermatologists suggest avoiding retinoids and high-dose salicylic acid. Niacinamide, hyaluronic acid, vitamin C, and azelaic acid are commonly considered safer choices — but do check with a doctor first."
  },
  {
    tags: ["hello", "hi", "hey", "help"],
    answer: "Hi, I'm the Formulary assistant. Ask me about ingredients, routine order, or a specific skin concern — or take the Skin Quiz above for a full personalized routine."
  }
];

/* Ingredient glossary ---------------------------------------------------- */
const GLOSSARY = [
  { term: "Retinol", role: "Cell turnover, anti-aging", caution: "Start low, use at night, always follow with SPF the next day." },
  { term: "Niacinamide", role: "Oil control, barrier support, tone", caution: "Very well tolerated; safe to use daily." },
  { term: "Hyaluronic Acid", role: "Hydration, plumping", caution: "Apply to damp skin and seal with moisturizer." },
  { term: "Salicylic Acid (BHA)", role: "Unclogs pores, treats acne", caution: "Oil-soluble; avoid stacking with other strong exfoliants." },
  { term: "Glycolic Acid (AHA)", role: "Surface exfoliation, brightening", caution: "Increases sun sensitivity; wear SPF." },
  { term: "Vitamin C", role: "Brightening, antioxidant defense", caution: "Store away from light and heat; can oxidize." },
  { term: "Ceramides", role: "Rebuilds the skin barrier", caution: "Safe for all skin types, especially compromised barriers." },
  { term: "Peptides", role: "Supports firmness and repair", caution: "Pairs well with most actives; low irritation risk." },
  { term: "Squalane", role: "Lightweight moisture, seals hydration", caution: "Non-comedogenic for most skin types." },
  { term: "Azelaic Acid", role: "Redness, acne, uneven tone", caution: "Gentle enough for sensitive skin in most cases." },
  { term: "Zinc Oxide", role: "Mineral sun protection", caution: "Can leave a slight cast on very deep skin tones." },
  { term: "Benzoyl Peroxide", role: "Kills acne-causing bacteria", caution: "Can bleach fabric and hair; introduce gradually." },
  { term: "Centella Asiatica", role: "Calming, barrier repair", caution: "Well suited to sensitive or reactive skin." },
  { term: "Panthenol", role: "Soothing, moisture retention", caution: "Low irritation risk across skin types." },
  { term: "Alpha Arbutin", role: "Brightening, evens dark spots", caution: "Best paired with daily SPF for visible results." }
];

/* Field notes / articles -------------------------------------------------- */
const ARTICLES = [
  {
    title: "The order actually matters",
    tag: "3 min",
    excerpt: "Apply products from thinnest to thickest, or the heavier ones block everything underneath from absorbing.",
    body: "Texture, not marketing category, decides the order. A watery essence goes before a gel serum, which goes before a cream, which goes before an oil. Spot treatments go directly on the blemish before your moisturizer so they aren't diluted. SPF is always the final step in the morning — it needs to sit on top to form an even film."
  },
  {
    title: "Purging is not the same as breaking out",
    tag: "2 min",
    excerpt: "New retinol or acid in your routine can bring everything to the surface at once — here's how to tell if it's normal.",
    body: "Purging happens because actives speed up cell turnover, pushing existing congestion to the surface faster than usual. It shows up in your normal breakout zones, tends to resolve in two to six weeks, and doesn't come with unusual itching or swelling. A true reaction shows up in new places, often within days, and gets worse instead of better — that's the signal to stop and patch test again."
  },
  {
    title: "Sunscreen, without the myths",
    tag: "4 min",
    excerpt: "You still need it on cloudy days, indoors near windows, and underneath makeup.",
    body: "UVA rays, the ones responsible for aging, pass through clouds and glass. A morning-only application under makeup fades in coverage by midday, so a setting spray or powder SPF on top helps if you're out for hours. Mineral and chemical filters are both effective — the best sunscreen is the one you'll actually reapply."
  },
  {
    title: "The patch test, done properly",
    tag: "2 min",
    excerpt: "One test on your forearm can save you a week of an angry face.",
    body: "Apply a small amount of the new product to your inner forearm or behind your ear once daily for three days. No reaction after that window is a reasonable green light for the face. This matters most for anything with a high concentration of actives — retinoids, acids, and fragrance-heavy formulas."
  },
  {
    title: "How often to actually exfoliate",
    tag: "2 min",
    excerpt: "More is not better — over-exfoliated skin looks shiny, feels raw, and reacts to everything.",
    body: "Two to three sessions a week covers most skin types, and sensitive skin may only need one. Signs you've gone too far: stinging from products that never used to sting, a tight and shiny look, and visible flaking that appears suddenly rather than gradually."
  },
  {
    title: "Pairs to keep on separate nights",
    tag: "3 min",
    excerpt: "A short list of active ingredients that cancel each other out or raise irritation risk when combined.",
    body: "Retinol with AHA or BHA on the same night raises irritation risk without adding benefit — alternate nights instead. Retinol and vitamin C are best kept apart too, one for morning and one for night. Niacinamide, hyaluronic acid, and SPF are safe to combine with almost anything in your routine."
  }
];
