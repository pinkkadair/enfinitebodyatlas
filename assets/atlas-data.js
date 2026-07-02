// Hormone Dynamics Atlas — educational content data
// Edit this file to update symptoms, conditions, and organ copy without touching app logic.
const SYMPTOMS = {
  hot_flashes:    {n:"Hot Flashes",         ic:"🔥", g:"f"},
  night_sweats:   {n:"Night Sweats",        ic:"🌙", g:"b"},
  fatigue:        {n:"Fatigue / Low Energy", ic:"🔋", g:"b"},
  weight_gain:    {n:"Weight Gain",         ic:"⚖️", g:"b"},
  mood_swings:    {n:"Mood Swings",         ic:"🎭", g:"b"},
  anxiety:        {n:"Anxiety",             ic:"😰", g:"b"},
  depression:     {n:"Low Mood / Depression",ic:"🌧️", g:"b"},
  brain_fog:      {n:"Brain Fog",           ic:"🌫️", g:"b"},
  low_libido:     {n:"Low Sex Drive",       ic:"💔", g:"b"},
  sleep_problems: {n:"Sleep Problems",      ic:"😴", g:"b"},
  hair_loss:      {n:"Hair Loss / Thinning",ic:"💇", g:"b"},
  dry_skin:       {n:"Dry Skin",            ic:"🏜️", g:"b"},
  joint_pain:     {n:"Joint Pain",          ic:"🦴", g:"b"},
  irregular:      {n:"Irregular Periods",   ic:"📅", g:"f"},
  heavy_periods:  {n:"Heavy Periods",       ic:"🩸", g:"f"},
  bloating:       {n:"Bloating",            ic:"🫧", g:"f"},
  vaginal_dry:    {n:"Vaginal Dryness",     ic:"💧", g:"f"},
  heart_palp:     {n:"Heart Palpitations",  ic:"💓", g:"b"},
  cold_intol:     {n:"Feeling Cold",        ic:"🥶", g:"b"},
  sugar_crave:    {n:"Sugar Cravings",      ic:"🍩", g:"b"},
  muscle_loss:    {n:"Muscle Loss",         ic:"💪", g:"m"},
  erectile:       {n:"Erectile Issues",     ic:"⬇️", g:"m"},
  low_motiv:      {n:"Loss of Motivation",  ic:"😶", g:"m"},
  belly_fat:      {n:"Belly Fat",           ic:"🫃", g:"m"},
  irritable:      {n:"Irritability",        ic:"😤", g:"b"},
  acne:           {n:"Acne / Oily Skin",    ic:"🔴", g:"f"},
  facial_hair:    {n:"Unwanted Facial Hair", ic:"🪒", g:"f"},
  severe_pms:     {n:"Severe PMS / pre-period crash", ic:"🌊", g:"f"},
};

const CONDITIONS = {
  perimenopause: {
    n:"Perimenopause", ic:"🌅", col:"#f06292", g:"female",
    age:"Typically ages 35–50",
    short:"The transition phase before menopause when hormone levels start to shift. You still have periods, but they may become irregular.",
    full:"Perimenopause is the time when your body begins its natural shift toward menopause. Your ovaries slowly make less estrogen and progesterone. This doesn't happen all at once — hormone levels can go up and down like a roller coaster, which is why symptoms can come and go.\n\nProgesterone often drops first, which can cause heavier periods, anxiety, and sleep problems. Then estrogen starts to fluctuate, bringing hot flashes, brain fog, and mood swings. This phase can last 4 to 10 years before your periods stop completely.",
    syms:["hot_flashes","night_sweats","irregular","heavy_periods","mood_swings","anxiety","sleep_problems","brain_fog","fatigue","weight_gain","bloating","low_libido","heart_palp","joint_pain"],
    hormones:[
      {n:"Estrogen",col:"#f06292",ic:"✿",role:"Your main female hormone. During perimenopause, estrogen doesn't just drop — it swings high and low unpredictably. These swings cause most of the symptoms you feel.",lo:"Hot flashes, night sweats, brain fog, dry skin, vaginal dryness, bone loss",hi:"Bloating, breast tenderness, heavy periods, mood swings, headaches",lab:"Estradiol: optimal 60-200 pg/mL (varies by cycle phase)"},
      {n:"Progesterone",col:"#b388ff",ic:"🌿",role:"Your calming hormone. It is usually the first to decline — often years before estrogen drops. This creates an imbalance called estrogen dominance even when estrogen is normal.",lo:"Anxiety, insomnia, irritability, heavy periods, PMS, spotting",hi:"Drowsiness, bloating (rare — almost always too low in perimenopause)",lab:"Progesterone: optimal 10-25 ng/mL (luteal phase)"},
      {n:"Testosterone",col:"#448aff",ic:"◆",role:"Women need testosterone too. It starts dropping in your 30s and affects energy, sex drive, muscle tone, and mental sharpness.",lo:"Low libido, fatigue, muscle weakness, brain fog, low confidence",hi:"Acne, facial hair, hair thinning (rare unless PCOS)",lab:"Free Testosterone: optimal 3-6 pg/mL (women)"}
    ],
    bodyAreas:["brain","thyroid","heart","ovaries","adrenals","bones"],
    bhrt:"BHRT can replace the estrogen, progesterone, and testosterone your ovaries are producing less of. Bioidentical hormones are made to be identical to what your body naturally produces. Many women feel significantly better within weeks — better sleep, fewer hot flashes, clearer thinking, and more energy.",
    methods:["Pellets","Creams","Patches","Injections","Troches"],
    bodyTags:[
      {text:"Brain fog & mood swings",t:"8%",l:"68%"},
      {text:"Hot flashes",t:"16%",l:"30%"},
      {text:"Heart palpitations",t:"28%",l:"70%"},
      {text:"Weight gain",t:"42%",l:"28%"},
      {text:"Irregular periods",t:"53%",l:"68%"},
    ]
  },
  menopause: {
    n:"Menopause", ic:"🌺", col:"#e040fb", g:"female",
    age:"Typically after age 50",
    short:"When periods have stopped for 12 months. Hormone production has significantly declined, but symptoms and health risks continue.",
    full:"Menopause means your ovaries have mostly stopped making estrogen and progesterone. Your last period was at least 12 months ago. But menopause is not just about periods ending — the drop in hormones affects your whole body.\n\nWithout estrogen, your bones lose density faster, your heart loses some of its natural protection, your brain may not work as sharply, and your skin and hair change. Many women feel like they have lost themselves. The good news is that BHRT can restore what your body has lost and protect your long-term health.",
    syms:["hot_flashes","night_sweats","vaginal_dry","brain_fog","fatigue","weight_gain","mood_swings","depression","low_libido","sleep_problems","joint_pain","hair_loss","dry_skin","heart_palp"],
    hormones:[
      {n:"Estrogen",col:"#f06292",ic:"✿",role:"After menopause, estrogen drops to very low levels and stays there. This affects over 400 processes in your body — brain, heart, bones, skin, urinary health, and more.",lo:"Hot flashes, vaginal dryness, bone loss, heart disease risk, brain fog, depression, aging skin",hi:"Not typically a concern in menopause",lab:"Estradiol: often below 30 pg/mL without treatment"},
      {n:"Progesterone",col:"#b388ff",ic:"🌿",role:"Nearly gone after menopause. Progesterone helped keep you calm, sleeping well, and balanced. Its absence is felt deeply.",lo:"Anxiety, insomnia, restlessness, irritability",hi:"Not applicable in menopause",lab:"Progesterone: often near zero without treatment"},
      {n:"Testosterone",col:"#448aff",ic:"◆",role:"By menopause, women have lost about half their testosterone. This quiet loss affects energy, drive, mental sharpness, and intimacy.",lo:"Zero motivation, low sex drive, muscle wasting, bone loss, flat mood",hi:"Not typical in menopause",lab:"Free Testosterone: optimal 3-6 pg/mL (women)"}
    ],
    bodyAreas:["brain","thyroid","heart","ovaries","adrenals","bones","skin"],
    bhrt:"BHRT is one of the most effective treatments for menopause. It replaces the hormones your body no longer makes in adequate amounts. Studies show it can relieve symptoms, protect bone density, support heart health, and improve quality of life. Many patients say BHRT gave them their life back.",
    methods:["Pellets","Creams","Patches","Injections","Troches"],
    bodyTags:[
      {text:"Memory & clarity decline",t:"6%",l:"32%"},
      {text:"Bone density loss",t:"36%",l:"72%"},
      {text:"Heart protection fades",t:"28%",l:"30%"},
      {text:"Skin & hair changes",t:"16%",l:"70%"},
      {text:"Vaginal & urinary changes",t:"55%",l:"32%"},
    ]
  },
  andropause: {
    n:"Andropause", ic:"🔵", col:"#448aff", g:"male",
    age:"Typically ages 40+",
    short:"The gradual decline of testosterone in men. Unlike menopause, it happens slowly — but the effects on energy, mood, and body can be dramatic.",
    full:"Andropause is sometimes called male menopause. Starting around age 30, testosterone drops about 1-2% every year. By the time a man reaches his 40s or 50s, the total loss can be significant.\n\nLow testosterone doesn't just mean low sex drive. It affects your energy, your mood, your muscles, your weight, your sleep, your heart, and your ability to think clearly. Many men blame aging for symptoms that are actually caused by treatable hormone imbalance.\n\nUnlike women's menopause, andropause is gradual, so many men don't realize what is happening. They just know they don't feel like themselves anymore.",
    syms:["fatigue","low_libido","erectile","muscle_loss","weight_gain","belly_fat","brain_fog","depression","irritable","sleep_problems","low_motiv","night_sweats","joint_pain"],
    hormones:[
      {n:"Testosterone",col:"#448aff",ic:"◆",role:"Your primary male hormone. It is responsible for energy, muscle mass, bone density, sex drive, mood, mental clarity, and heart health. When it drops, everything slows down.",lo:"Fatigue, low libido, erectile dysfunction, muscle loss, belly fat, depression, brain fog, weak bones, poor sleep",hi:"Very rare naturally — only from excessive supplementation",lab:"Total Testosterone: optimal 600-900 ng/dL\nFree Testosterone: optimal 15-25 pg/mL"},
      {n:"Estrogen",col:"#f06292",ic:"✿",role:"Men need a small amount of estrogen for brain and bone health. But when testosterone drops, the ratio can shift and estrogen becomes too high relative to testosterone.",lo:"Bone loss, brain fog",hi:"Weight gain (especially chest and belly), emotional changes, water retention",lab:"Estradiol: optimal 20-35 pg/mL (men)"},
      {n:"Cortisol",col:"#ffab40",ic:"⚡",role:"Chronic stress raises cortisol, which directly lowers testosterone. This creates a vicious cycle — more stress, less testosterone, more belly fat, less energy, more stress.",lo:"Complete exhaustion, dizziness, salt cravings",hi:"Belly fat, anxiety, poor sleep, high blood sugar, muscle breakdown",lab:"AM Cortisol: optimal 10-18 mcg/dL"}
    ],
    bodyAreas:["brain","heart","adrenals","testes","muscles"],
    bhrt:"BHRT for men restores testosterone to optimal levels using bioidentical hormones identical to what your body makes. Most men notice improvements in energy, mood, and mental clarity within the first few weeks. Strength, body composition, and sex drive typically improve over the first 3-6 months.",
    methods:["Pellets","Injections","Creams","Patches"],
    bodyTags:[
      {text:"Brain fog & low mood",t:"7%",l:"68%"},
      {text:"Muscle loss",t:"25%",l:"28%"},
      {text:"Heart health risk",t:"29%",l:"70%"},
      {text:"Belly fat gain",t:"42%",l:"30%"},
      {text:"Low testosterone",t:"57%",l:"66%"},
    ]
  },
  pcos: {
    n:"PCOS", ic:"🔬", col:"#ffd740", g:"female",
    age:"Reproductive age (teens–40s)",
    short:"Polycystic Ovary Syndrome — a hormonal condition where androgens are too high, insulin resistance is common, and periods become irregular.",
    full:"PCOS is one of the most common hormone disorders in women. It affects up to 1 in 10 women of childbearing age. Despite the name, PCOS is not really about cysts on the ovaries — it is a whole-body hormone imbalance.\n\nIn PCOS, your body makes too many androgens (male-type hormones like testosterone). This disrupts ovulation, causes irregular periods, and can lead to acne, facial hair, and hair thinning. Many women with PCOS also have insulin resistance, which means the body has trouble using insulin properly. This drives weight gain, sugar cravings, and makes the hormone imbalance worse.\n\nPCOS is a leading cause of fertility challenges, but it is very treatable once you understand what is happening.",
    syms:["irregular","acne","facial_hair","hair_loss","weight_gain","sugar_crave","fatigue","anxiety","mood_swings","bloating","low_libido","depression"],
    hormones:[
      {n:"Testosterone",col:"#448aff",ic:"◆",role:"In PCOS, testosterone and other androgens are too high. This causes acne, facial hair, scalp hair thinning, and blocks normal ovulation.",lo:"Not the issue in PCOS",hi:"Acne, oily skin, facial/body hair growth, hair thinning on scalp, irregular ovulation",lab:"Free Testosterone: may be elevated above 6 pg/mL"},
      {n:"Insulin",col:"#ffd740",ic:"🍯",role:"Up to 70% of women with PCOS have insulin resistance. When insulin is too high, it tells the ovaries to make more testosterone, creating a vicious cycle.",lo:"Not typical in PCOS",hi:"Belly weight gain, sugar cravings, energy crashes, dark skin patches on neck/underarms, difficulty losing weight",lab:"Fasting Insulin: optimal under 10 uIU/mL"},
      {n:"Progesterone",col:"#b388ff",ic:"🌿",role:"Because PCOS disrupts ovulation, progesterone stays low. Without ovulation, there is no progesterone surge — leading to irregular or missing periods.",lo:"Irregular periods, anxiety, PMS, heavy bleeding when periods do come",hi:"Not typical in PCOS",lab:"Progesterone: often very low (under 1 ng/mL mid-cycle)"}
    ],
    bodyAreas:["brain","liver","ovaries","pancreas","kidneys","adrenals","skin"],
    bhrt:"Treatment for PCOS focuses on restoring balance. This may include progesterone to regulate cycles, managing insulin resistance through nutrition and targeted support, and addressing androgen levels. BHRT plays a supportive role alongside lifestyle changes and sometimes medications like metformin.",
    methods:["Progesterone Support","Lifestyle","Nutrition","Supplements"],
    bodyTags:[
      {text:"Acne & oily skin",t:"10%",l:"68%"},
      {text:"Hair thinning",t:"5%",l:"32%"},
      {text:"Insulin resistance",t:"40%",l:"70%"},
      {text:"Irregular ovulation",t:"52%",l:"32%"},
      {text:"Weight gain",t:"44%",l:"28%"},
    ]
  },
  thyroid: {
    n:"Thyroid Dysfunction", ic:"🦋", col:"#00e5ff", g:"both",
    age:"Any age, more common in women",
    short:"When your thyroid gland makes too much or too little hormone, it affects your entire body — metabolism, energy, weight, mood, and more.",
    full:"Your thyroid gland controls your metabolism — the speed at which every cell in your body works. When it is underactive (hypothyroid), everything slows down. You gain weight, feel cold, get tired, and can't think clearly. When it is overactive (hyperthyroid), everything speeds up — racing heart, anxiety, weight loss, and trembling.\n\nThyroid problems are 5 to 8 times more common in women, and they often show up or get worse during perimenopause and menopause. That is because estrogen directly affects how your thyroid works. When estrogen drops, thyroid function can suffer too.\n\nMany women are treated for thyroid problems without anyone checking their sex hormones — but the two are deeply connected.",
    syms:["fatigue","weight_gain","cold_intol","brain_fog","hair_loss","dry_skin","depression","anxiety","mood_swings","sleep_problems","heart_palp","joint_pain","irritable","sugar_crave"],
    hormones:[
      {n:"T3",col:"#00e5ff",ic:"🦋",role:"T3 is the active thyroid hormone that actually does the work. Every cell in your body has receptors for T3. When it is low, everything slows down.",lo:"Weight gain, fatigue, brain fog, cold intolerance, hair loss, dry skin, constipation, depression",hi:"Anxiety, racing heart, weight loss, tremors, sweating, insomnia",lab:"Free T3: optimal 3.0-4.0 pg/mL"},
      {n:"T4",col:"#26c6da",ic:"🦋",role:"T4 is the storage form of thyroid hormone. Your body must convert T4 into T3 for it to work. Stress, low estrogen, and nutritional gaps can block this conversion.",lo:"Same symptoms as low T3",hi:"Same symptoms as high T3",lab:"Free T4: optimal 1.0-1.5 ng/dL"},
      {n:"Cortisol",col:"#ffab40",ic:"⚡",role:"Chronic stress raises cortisol, which blocks the conversion of T4 to T3. This means you can have normal T4 levels but still feel terrible because T3 is low.",lo:"Exhaustion, dizziness, salt cravings",hi:"Blocks T4-to-T3 conversion, worsens thyroid symptoms",lab:"AM Cortisol: optimal 10-18 mcg/dL"}
    ],
    bodyAreas:["brain","thyroid","heart","kidneys","adrenals"],
    bhrt:"Sex hormones and thyroid hormones are deeply connected. Balancing estrogen, progesterone, and testosterone with BHRT often improves thyroid function. Some patients also need direct thyroid support (T3/T4). Addressing stress and cortisol is also key to proper thyroid hormone conversion.",
    methods:["Thyroid Medication","BHRT","Lifestyle","Nutrition"],
    bodyTags:[
      {text:"Brain fog & depression",t:"7%",l:"30%"},
      {text:"Thyroid underactive",t:"17%",l:"66%"},
      {text:"Slow heart rate",t:"28%",l:"32%"},
      {text:"Cold hands & feet",t:"78%",l:"28%"},
      {text:"Weight gain",t:"42%",l:"70%"},
    ]
  },
  adrenal: {
    n:"Adrenal Fatigue", ic:"⚡", col:"#ffab40", g:"both",
    age:"Any age, often 30s–50s",
    short:"When chronic stress overworks your adrenal glands, cortisol levels get disrupted. This drains your energy and throws other hormones off balance.",
    full:"Your adrenal glands make cortisol — the hormone that helps you handle stress. In short bursts, cortisol is helpful. But when stress is constant (work, family, poor sleep, inflammation), your adrenals have to keep pumping out cortisol.\n\nOver time, this leads to a pattern: cortisol stays too high at night (keeping you awake) and too low in the morning (making it hard to get up). Your body also starts stealing progesterone to make more cortisol — this is called the progesterone steal — which makes PMS, irregular periods, and anxiety worse.\n\nHigh cortisol also lowers testosterone, blocks thyroid conversion, raises insulin, and promotes belly fat. Fixing adrenal health is often the missing piece when other hormone treatments aren't working as well as they should.",
    syms:["fatigue","anxiety","sleep_problems","sugar_crave","weight_gain","belly_fat","irritable","brain_fog","mood_swings","low_libido","cold_intol","heart_palp"],
    hormones:[
      {n:"Cortisol",col:"#ffab40",ic:"⚡",role:"Should be highest in the morning and drop throughout the day. In adrenal fatigue, the pattern gets reversed or flattened — leaving you wired at night and exhausted in the morning.",lo:"Can't get out of bed, dizziness, salt cravings, overwhelmed by small stress, crashes at 2-3 PM",hi:"Belly fat, anxiety, insomnia, high blood sugar, thin skin, sugar cravings, immune suppression",lab:"AM Cortisol: optimal 10-18 mcg/dL\n4-point saliva cortisol shows the full daily pattern"},
      {n:"DHEA",col:"#69f0ae",ic:"🔋",role:"DHEA is your adrenals' other major hormone. It is a building block for estrogen and testosterone. When adrenals are stressed, DHEA drops — reducing your body's ability to make sex hormones.",lo:"Fatigue, low immunity, dry skin, joint pain, low sex drive, feeling old",hi:"Acne, oily skin (only from over-supplementation)",lab:"DHEA-S: optimal 150-350 mcg/dL (women), 200-500 mcg/dL (men)"},
      {n:"Progesterone",col:"#b388ff",ic:"🌿",role:"The progesterone steal: when your body needs more cortisol, it converts progesterone into cortisol. This is a major reason women feel anxious, can't sleep, and have worsening PMS during stressful times.",lo:"Anxiety, insomnia, irritability, heavy periods, worsening PMS",hi:"Not the issue — the problem is cortisol stealing it",lab:"Progesterone: optimal 10-25 ng/mL (luteal phase)"}
    ],
    bodyAreas:["brain","thyroid","pancreas","kidneys","adrenals"],
    bhrt:"Restoring adrenal health involves balancing cortisol, replenishing DHEA, and supporting the hormones that stress has depleted. BHRT helps by replacing progesterone and other stolen hormones. Combined with stress management, sleep optimization, and targeted nutrition, most patients see significant improvement.",
    methods:["DHEA","Progesterone","Lifestyle","Adaptogens","Nutrition"],
    bodyTags:[
      {text:"Wired but tired",t:"7%",l:"66%"},
      {text:"Cortisol disrupted",t:"38%",l:"30%"},
      {text:"Thyroid slows down",t:"17%",l:"34%"},
      {text:"Blood sugar swings",t:"40%",l:"70%"},
      {text:"Belly fat storage",t:"44%",l:"32%"},
    ]
  },
  pmdd: {
    n:"PMDD", ic:"🌊", col:"#9575cd", g:"female",
    age:"Cyclic — often worst the week or two before menses",
    short:"Premenstrual Dysphoric Disorder is a severe, cyclical mood and body syndrome tied to normal post-ovulation hormone shifts — especially progesterone and its calming metabolites.",
    full:"PMDD is more than bad PMS. For a week or two before your period, normal fluctuations in progesterone and estrogen can trigger outsized brain responses — intense irritability, sadness, anxiety, sleep disruption, and physical symptoms like bloating and joint pain.\n\nResearchers link PMDD to sensitivity to allopregnanolone (a calming molecule made from progesterone) and to serotonin-related pathways. That is why the same hormone levels can feel manageable one month and overwhelming another.\n\nTracking your cycle alongside symptoms helps separate PMDD from perimenopause (which can also worsen premenstrually). Treatment is individualized and may include timed medications, lifestyle supports, targeted hormones, and collaborative care.",
    syms:["severe_pms","mood_swings","depression","anxiety","irritable","sleep_problems","fatigue","bloating","brain_fog","joint_pain","sugar_crave"],
    hormones:[
      {n:"Progesterone pathway",col:"#b388ff",ic:"🌿",role:"After ovulation, progesterone rises. In PMDD, the brain can react paradoxically to its own calming metabolites — creating mood volatility instead of calm.",lo:"Not the main pattern in PMDD (levels can be normal)",hi:"Symptoms spike even when blood levels look normal — it is sensitivity, not always excess",lab:"Serum progesterone can be normal; diagnosis is clinical + cyclic pattern"},
      {n:"Estrogen",col:"#f06292",ic:"✿",role:"The mid-luteal drop in estrogen can interact with serotonin and sleep circuits, worsening low mood and anxiety before bleeding starts.",lo:"Can contribute to low mood when combined with other stressors",hi:"Rapid shifts (not sustained high estrogen) often line up with symptom windows",lab:"Estradiol: interpret in context of cycle day"},
      {n:"Cortisol",col:"#ffab40",ic:"⚡",role:"Stress stacks on top of hormone shifts. Higher perceived stress often tracks with worse luteal weeks.",lo:"Not the defining issue",hi:"Can amplify sleep loss, cravings, and mood reactivity before your period",lab:"AM Cortisol: optimal 10-18 mcg/dL"}
    ],
    bodyAreas:["brain","ovaries","thyroid","adrenals"],
    bhrt:"Care for PMDD is not one-size-fits-all. Some patients benefit from luteal-phase targeted therapies; others need non-hormonal options first. Bioidentical hormones may be part of a broader plan when appropriate, alongside cycle-aware strategies and mental health support.",
    methods:["Cycle tracking","Luteal-phase care","SSRIs (timed)","BHRT (select cases)","Nutrition & sleep"],
    bodyTags:[
      {text:"Cyclic mood shifts",t:"8%",l:"32%"},
      {text:"Luteal insomnia",t:"12%",l:"68%"},
      {text:"Ovary-driven timing",t:"52%",l:"50%"},
      {text:"Stress amplification",t:"38%",l:"30%"},
      {text:"Fluid retention",t:"44%",l:"70%"},
    ]
  }
};

/** Illustrative meter values (0–100) for estrogen, progesterone, androgen, cortisol “activity” models per pattern */
const SIGNAL_LEVELS = {
  default: [50, 50, 48, 50],
  perimenopause: [78, 32, 46, 54],
  menopause: [18, 14, 34, 48],
  andropause: [38, 20, 28, 52],
  pcos: [55, 24, 72, 58],
  thyroid: [42, 40, 38, 46],
  adrenal: [44, 30, 36, 68],
  pmdd: [62, 70, 40, 56],
};

/** Per-symptom axis profiles [estrogen, progesterone, androgen, cortisol] — educational relative “network load”, averaged from selections */
const SYMPTOM_SIGNAL_PROFILE = {
  hot_flashes:    [78, 40, 44, 58],
  night_sweats:   [76, 42, 44, 56],
  fatigue:        [48, 46, 44, 58],
  weight_gain:    [52, 48, 56, 64],
  mood_swings:    [70, 48, 46, 56],
  anxiety:        [52, 44, 46, 74],
  depression:     [48, 44, 42, 60],
  brain_fog:      [54, 46, 44, 58],
  low_libido:     [50, 46, 58, 52],
  sleep_problems: [52, 44, 46, 70],
  hair_loss:      [48, 46, 70, 52],
  dry_skin:       [56, 50, 44, 48],
  joint_pain:     [52, 50, 46, 54],
  irregular:      [64, 56, 50, 48],
  heavy_periods:  [68, 44, 44, 46],
  bloating:       [58, 52, 46, 50],
  vaginal_dry:    [40, 42, 44, 48],
  heart_palp:     [54, 46, 46, 66],
  cold_intol:     [44, 44, 40, 48],
  sugar_crave:    [48, 46, 54, 68],
  muscle_loss:    [46, 44, 60, 52],
  erectile:       [46, 42, 52, 56],
  low_motiv:      [44, 42, 58, 56],
  belly_fat:      [50, 46, 58, 70],
  irritable:      [58, 44, 50, 64],
  acne:           [54, 48, 78, 52],
  facial_hair:    [52, 48, 84, 48],
  severe_pms:     [64, 54, 46, 58],
};

const AREA_HINTS={
  brain:{t:"Brain / HPA axis",x:"The hypothalamus and pituitary sit deep in the brain and regulate downstream glands. Sleep, stress, temperature, and mood are tightly wired to this axis."},
  hypothalamus:{t:"Hypothalamus (neuroendocrine)",x:"At the base of the brain, it links the nervous and endocrine systems and sends releasing signals to the pituitary."},
  pituitary:{t:"Pituitary gland",x:"Pea-sized gland under the brain. It releases trophic hormones (ACTH, TSH, LH/FSH, GH, prolactin) that coordinate downstream glands."},
  thyroid:{t:"Thyroid system",x:"In the anterior neck (below the larynx). It sets metabolic speed for many tissues; levels that run high or low change energy, weight, heart rate, and mood."},
  thymus:{t:"Thymus (immune-endocrine)",x:"In the upper chest behind the sternum. Primarily immune-maturation, but anatomically important in your atlas and often mistaken for thyroid."},
  lungs:{t:"Lungs",x:"Paired thoracic organs flanking the heart. Included as core chest landmarks in this atlas so labels line up with visible anatomy."},
  heart:{t:"Heart / cardiovascular",x:"Most of the cardiac mass sits slightly left of the sternum in the chest. Sex and stress hormones influence vessels, rhythm, and workload — palpitations always deserve clinical context."},
  liver:{t:"Liver",x:"Occupies the right upper abdomen (your right, viewer’s left in a front-facing figure). It clears and activates hormones, makes binding proteins, and shapes glucose and lipid balance."},
  spleen:{t:"Spleen",x:"Sits in the left upper abdomen (your left, viewer's right), lateral to the stomach. Not a hormone gland, but an important visceral landmark."},
  stomach:{t:"Stomach",x:"Lies mainly in the left upper abdomen (your left, viewer’s right). Shown for orientation beside the liver; primary digestive, with indirect links to hunger and stress hormones."},
  pancreas:{t:"Pancreas",x:"Behind the stomach; makes insulin and glucagon. Insulin resistance often appears with androgen patterns (e.g., PCOS) and metabolic symptoms."},
  adrenals:{t:"Adrenal glands",x:"Small glands sitting on top of each kidney. They make cortisol, aldosterone, and DHEA — central to stress response and daily rhythm."},
  kidneys:{t:"Kidneys",x:"Paired retroperitoneal organs flanking the spine. They filter blood, help blood pressure and fluid balance, and sit just below the adrenal glands."},
  intestines:{t:"Intestines",x:"Central lower abdomen and pelvis. Included as a positional landmark to separate abdominal from true pelvic reproductive structures."},
  bladder:{t:"Bladder",x:"Midline low pelvis behind the pubic bone. Included for pelvic orientation relative to uterus/ovaries or testes."},
  ovaries:{t:"Ovaries (R/L)",x:"Paired glands in the true pelvis, lateral to the uterus. Main source of estrogen and progesterone in cycling women, plus some testosterone."},
  uterus:{t:"Uterus",x:"Midline pelvic organ between bladder and rectum. Its lining responds to estrogen and progesterone; it is a target organ, not a major hormone-secreting gland."},
  testes:{t:"Testes",x:"Paired glands in the scrotum; primary source of testosterone in men, with broad effects on energy, muscle, mood, bone, and sexual function."},
  bones:{t:"Skeleton / bones",x:"Estrogen and testosterone support bone density; parathyroid hormone and vitamin D also matter. When sex hormones fall, long-term skeletal risk can rise."},
  muscles:{t:"Muscles",x:"Skeletal muscle reflects anabolic hormones (e.g., testosterone, adequate thyroid) and use patterns."},
  skin:{t:"Skin & hair",x:"Androgens affect oil glands and follicles; estrogen supports skin thickness and moisture — common places people notice hormone shifts."},
};

function clampSig(n){return Math.max(12,Math.min(94,Math.round(n)))}

/** Blend averaged symptom profiles with optional selected pattern for coherent teaching model */
function computeNetworkSignals(pickedSet, condKey){
  const keys=[...pickedSet].filter(k=>SYMPTOM_SIGNAL_PROFILE[k]);
  let base;
  if(keys.length===0){
    base=SIGNAL_LEVELS.default.slice();
  }else{
    const sums=[0,0,0,0];
    keys.forEach(k=>{
      const row=SYMPTOM_SIGNAL_PROFILE[k];
      for(let i=0;i<4;i++)sums[i]+=row[i];
    });
    const n=keys.length;
    base=sums.map(s=>s/n);
  }
  if(condKey&&SIGNAL_LEVELS[condKey]){
    const c=SIGNAL_LEVELS[condKey];
    base=base.map((v,i)=>v*0.58+c[i]*0.42);
  }
  return base.map(clampSig);
}
