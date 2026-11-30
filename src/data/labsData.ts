import type {
  BadgeDefinition,
  LabDefinition,
  LabId,
  MissionDefinition,
  RankDefinition,
} from '../types/wonderlab';

export const AVATARS = [
  { id: 'astronaut', emoji: '👩‍🚀', label: { en: 'Space Explorer', bn: 'মহাকাশ অভিযাত্রী' } },
  { id: 'chemist', emoji: '🧑‍🔬', label: { en: 'Lab Scientist', bn: 'ল্যাব বিজ্ঞানী' } },
  { id: 'botanist', emoji: '🌿', label: { en: 'Nature Explorer', bn: 'প্রকৃতি বন্ধু' } },
  { id: 'robot', emoji: '🤖', label: { en: 'Robo Buddy', bn: 'রোবো বন্ধু' } },
  { id: 'owl', emoji: '🦉', label: { en: 'Wise Owl', bn: 'জ্ঞানী পেঁচা' } },
  { id: 'fox', emoji: '🦊', label: { en: 'Curious Fox', bn: 'কৌতূহলী শিয়াল' } },
];

export const RANKS: RankDefinition[] = [
  { level: 1, title: { en: 'Junior Explorer', bn: 'জুনিয়র এক্সপ্লোরার' }, minXp: 0, minMissions: 0, emoji: '🌱' },
  { level: 2, title: { en: 'Lab Assistant', bn: 'ল্যাব অ্যাসিস্ট্যান্ট' }, minXp: 120, minMissions: 2, emoji: '🧪' },
  { level: 3, title: { en: 'Science Explorer', bn: 'সায়েন্স এক্সপ্লোরার' }, minXp: 260, minMissions: 4, emoji: '🔭' },
  { level: 4, title: { en: 'Junior Scientist', bn: 'জুনিয়র বিজ্ঞানী' }, minXp: 450, minMissions: 6, emoji: '⚗️' },
  { level: 5, title: { en: 'Master Scientist', bn: 'মাস্টার বিজ্ঞানী' }, minXp: 700, minMissions: 9, emoji: '🏆' },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'water-scientist',
    labId: 'water-cycle',
    title: { en: 'Water Scientist', bn: 'পানি বিজ্ঞানী' },
    description: {
      en: 'Completed the Water Cycle 3D Lab & assessment.',
      bn: 'পানি চক্র ৩ডি ল্যাব ও কুইজ সফলভাবে সম্পন্ন করেছ।',
    },
    icon: '💧',
    color: 'from-sky-400 to-blue-600',
  },
  {
    id: 'volcano-explorer',
    labId: 'volcano',
    title: { en: 'Volcano Explorer', bn: 'আগ্নেয়গিরি অভিযাত্রী' },
    description: {
      en: 'Explored gas formation & eruptions in the Volcano Lab.',
      bn: 'আগ্নেয়গিরি ল্যাবে গ্যাস তৈরি ও অগ্ন্যুৎপাত আবিষ্কার করেছ।',
    },
    icon: '🌋',
    color: 'from-orange-500 to-red-600',
  },
  {
    id: 'green-scientist',
    labId: 'plant-growth',
    title: { en: 'Green Scientist', bn: 'সবুজ বিজ্ঞানী' },
    description: {
      en: 'Grew a healthy plant from seed in the Plant Growth Lab.',
      bn: 'উদ্ভিদ বৃদ্ধি ল্যাবে বীজ থেকে সুস্থ চারা বড় করেছ।',
    },
    icon: '🌱',
    color: 'from-emerald-400 to-green-600',
  },
  {
    id: 'curious-journaler',
    title: { en: 'Curious Observer', bn: 'মনোযোগী পর্যবেক্ষক' },
    description: {
      en: 'Recorded 2 or more scientific observations in your Journal.',
      bn: 'তোমার বিজ্ঞান জার্নালে ২টি বা তার বেশি পর্যবেক্ষণ লিখেছ।',
    },
    icon: '📓',
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'hands-on-hero',
    title: { en: 'Real-World Hero', bn: 'হাতে-কলমে বিজ্ঞানী' },
    description: {
      en: 'Completed a supervised Real-World Experiment safely!',
      bn: 'বড়দের তত্ত্বাবধানে নিরাপদে একটি রিয়েল ল্যাব পরীক্ষা সম্পন্ন করেছ!',
    },
    icon: '🧤',
    color: 'from-amber-400 to-orange-500',
  },
];

export const MISSIONS: MissionDefinition[] = [
  {
    id: 'm-water-virtual',
    labId: 'water-cycle',
    title: { en: 'Make It Rain!', bn: 'বৃষ্টি নামাও!' },
    description: {
      en: 'Heat water, cool the sky, and trigger real precipitation in the Water Cycle Lab.',
      bn: 'পানি গরম করো, আকাশ ঠান্ডা করো এবং পানি চক্র ল্যাবে বৃষ্টিপাত ঘটাও।',
    },
    rewardXp: 80,
    type: 'virtual',
  },
  {
    id: 'm-water-real',
    labId: 'water-cycle',
    title: { en: 'Cloud in a Cup', bn: 'কাপের ভেতর মেঘ' },
    description: {
      en: 'Complete the supervised Warm Water & Ice condensation activity.',
      bn: 'বড়দের তত্ত্বাবধানে গরম পানি ও বরফের ঘনীভবন পরীক্ষাটি করো।',
    },
    rewardXp: 60,
    type: 'real',
  },
  {
    id: 'm-volcano-virtual',
    labId: 'volcano',
    title: { en: 'Fizz & Flow', bn: 'ফেনা ও প্রবাহ' },
    description: {
      en: 'Trigger a CO₂ foam eruption and adjust vent width in the Volcano Lab.',
      bn: 'আগ্নেয়গিরি ল্যাবে কার্বন ডাই-অক্সাইড ফেনা অগ্ন্যুৎপাত ঘটাও।',
    },
    rewardXp: 80,
    type: 'virtual',
  },
  {
    id: 'm-volcano-real',
    labId: 'volcano',
    title: { en: 'Kitchen Volcano Model', bn: 'ঘরোয়া আগ্নেয়গিরি মডেল' },
    description: {
      en: 'Safely perform the baking soda & vinegar model with an adult.',
      bn: 'বড়দের সাথে নিরাপদে বেকিং সোডা ও ভিনেগার মডেল পরীক্ষা করো।',
    },
    rewardXp: 60,
    type: 'real',
  },
  {
    id: 'm-plant-virtual',
    labId: 'plant-growth',
    title: { en: 'Seed to Bloom', bn: 'বীজ থেকে চারা' },
    description: {
      en: 'Germinate a seed and grow roots, stem, and leaves in the Plant Growth Lab.',
      bn: 'উদ্ভিদ বৃদ্ধি ল্যাবে বীজ অঙ্কুরিত করে শিকড়, কাণ্ড ও পাতা বড় করো।',
    },
    rewardXp: 80,
    type: 'virtual',
  },
  {
    id: 'm-plant-real',
    labId: 'plant-growth',
    title: { en: 'Cup Sprout Watcher', bn: 'কাপে বীজ পর্যবেক্ষণ' },
    description: {
      en: 'Plant bean seeds in a clear cup with damp cotton and log changes.',
      bn: 'স্বচ্ছ কাপে ভেজা তুলায় শিমের বীজ বসিয়ে পরিবর্তন পর্যবেক্ষণ করো।',
    },
    rewardXp: 60,
    type: 'real',
  },
  {
    id: 'm-journal-first',
    labId: 'any',
    title: { en: 'Scientist Notebook', bn: 'বিজ্ঞানীর নোটবুক' },
    description: {
      en: 'Record your first observation & sketch in My Science Journal.',
      bn: 'আমার বিজ্ঞান জার্নালে তোমার প্রথম পর্যবেক্ষণ ও ছবি সেভ করো।',
    },
    rewardXp: 40,
    type: 'journal',
  },
  {
    id: 'm-repeat-curious',
    labId: 'any',
    title: { en: 'Test Again Bonus', bn: 'পুনরায় পরীক্ষার বোনাস' },
    description: {
      en: 'Run 2 or more experiment trials to compare how variables change results.',
      bn: 'ভ্যারিয়েবল বদলে ফলাফল তুলনা করতে ২টি বা বেশি পরীক্ষা চালাও।',
    },
    rewardXp: 50,
    type: 'repeat',
  },
];

export const LABS: LabDefinition[] = [
  {
    id: 'water-cycle',
    title: { en: 'Water Cycle Laboratory', bn: 'পানি চক্র ল্যাবরেটরি' },
    shortTitle: { en: 'Water Cycle', bn: 'পানি চক্র' },
    zoneName: { en: 'Water Science Zone', bn: 'পানি বিজ্ঞান জোন' },
    tagline: {
      en: 'Heat water, form clouds, and discover how rain is born!',
      bn: 'পানি গরম করো, মেঘ বানাও এবং কীভাবে বৃষ্টি হয় তা আবিষ্কার করো!',
    },
    color: 'from-sky-400 to-blue-600',
    accentHex: '#0ea5e9',
    emoji: '💧',
    badgeId: 'water-scientist',
    learningObjectives: [
      { en: 'Understand evaporation from liquid water into water vapor.', bn: 'তরল পানি থেকে জলীয় বাষ্পে রূপান্তর (বাষ্পীভবন) বোঝা।' },
      { en: 'Understand condensation when warm vapor cools in the upper air.', bn: 'উষ্ণ বাষ্প ঠান্ডা হয়ে মেঘের ফোঁটা তৈরি (ঘনীভবন) বোঝা।' },
      { en: 'Discover why droplets must grow heavy enough before precipitation falls.', bn: 'ফোঁটাগুলো যথেষ্ট ভারী হলেই কেন বৃষ্টি নামে তা জানা।' },
      { en: 'Observe water collection returning to the basin.', bn: 'বৃষ্টির পানি আবার জলাশয়ে ফিরে আসা পর্যবেক্ষণ করা।' },
    ],
    introStory: {
      explorer: {
        en: 'Where does rain come from? In this glowing 3D lab, you control the sun heater and the cool cloud top! Let us watch water fly up as invisible vapor, turn into fluffy clouds, and fall back as raindrops!',
        bn: 'বৃষ্টি কোথা থেকে আসে? এই ৩ডি ল্যাবে তুমি সূর্যের তাপ ও ঠান্ডা মেঘ নিয়ন্ত্রণ করতে পারবে! চলো দেখি কীভাবে পানি বাষ্প হয়ে উপরে ওঠে, মেঘ বানায় আর বৃষ্টি হয়ে নেমে আসে!',
      },
      junior: {
        en: 'The Water Cycle is driven by thermal energy and phase changes. Manipulate water availability, heating intensity, and upper-air cooling to observe evaporation rate, vapor saturation, cloud droplet growth, and precipitation.',
        bn: 'পানি চক্র তাপশক্তি ও অবস্থার পরিবর্তনের মাধ্যমে চলে। পানির পরিমাণ, তাপের তীব্রতা ও উপরের বাতাসের শীতলতা পরিবর্তন করে বাষ্পীভবন, ঘনীভবন এবং বৃষ্টিপাতের হার পর্যবেক্ষণ করো।',
      },
    },
    hypothesisPrompt: {
      en: 'What do you predict will happen if you turn UP the heat AND make the upper air cool?',
      bn: 'তুমি কী অনুমান করো—তাপ বাড়ালে এবং উপরের বাতাস ঠান্ডা রাখলে কী ঘটবে?',
    },
    hypothesisChoices: [
      { en: 'Water will evaporate, condense into thick clouds, and eventually rain.', bn: 'পানি বাষ্প হয়ে ঘনীভূত হবে, ঘন মেঘ বানাবে এবং শেষে বৃষ্টি নামবে।' },
      { en: 'Cooling the air alone will make rain immediately, even with zero heat.', bn: 'কোনো তাপ ছাড়াই শুধু বাতাস ঠান্ডা করলেই সাথে সাথে বৃষ্টি নামবে।' },
      { en: 'Nothing will happen to the water level or clouds.', bn: 'পানির স্তর বা মেঘে কোনো পরিবর্তন হবে না।' },
    ],
    scientificModelNote: {
      en: 'This 3D simulation is an educational model of phase changes. In nature, cooling alone does not guarantee rainfall — enough water vapor must rise, condense, and coalesce into heavy droplets first.',
      bn: 'এই ৩ডি সিমুলেশনটি একটি শিক্ষামূলক বৈজ্ঞানিক মডেল। প্রকৃতিতে শুধু ঠান্ডা হলেই বৃষ্টি হয় না—যথেষ্ট জলীয় বাষ্প উঠে ঘনীভূত হয়ে ভারী ফোঁটা তৈরি হতে হয়।',
    },
    explanation: {
      explorer: {
        en: 'Awesome discovery! Heat gives water tiny energy boosts so it floats up as vapor (Evaporation). Up high where it is cool, vapor hugs together into tiny cloud droplets (Condensation). When droplets get heavy, they fall as rain (Precipitation) and collect back in the pool!',
        bn: 'দারুণ আবিষ্কার! তাপ পানিকে বাষ্প হয়ে উপরে উঠতে সাহায্য করে (বাষ্পীভবন)। উপরে ঠান্ডা বাতাসে বাষ্প জমে ছোট ছোট মেঘের ফোঁটা হয় (ঘনীভবন)। ফোঁটাগুলো ভারী হলে বৃষ্টি হয়ে নিচে পড়ে (বৃষ্টিপাত) এবং আবার পাত্রে জমা হয়!',
      },
      junior: {
        en: 'Evaporation rate increases with heating intensity and exposed water surface. As warm water vapor rises into a cooler zone, it loses thermal energy and condenses into microscopic cloud droplets. Precipitation only begins once cloud droplet accumulation crosses the saturation threshold — proving cooling alone cannot produce rain without sufficient vapor.',
        bn: 'তাপের তীব্রতা ও পানির পরিমাণের সাথে বাষ্পীভবনের হার বাড়ে। উষ্ণ জলীয় বাষ্প শীতল স্তরে পৌঁছালে তাপ হারিয়ে ক্ষুদ্র ফোঁটায় ঘনীভূত হয়। মেঘের ফোঁটাগুলো যথেষ্ট ঘন ও ভারী হলেই কেবল বৃষ্টিপাত শুরু হয়—তাই শুধু শীতলতা থাকলেই পর্যাপ্ত বাষ্প ছাড়া বৃষ্টি হয় না।',
      },
    },
    quickObservations: [
      { en: 'Steam/vapor rose faster when heat increased', bn: 'তাপ বাড়ানোয় বাষ্প দ্রুত উপরে উঠেছে' },
      { en: 'Clouds grew thicker when cooling was high', bn: 'শীতলতা বাড়ানোয় মেঘ ঘন হয়েছে' },
      { en: 'Rain started only after droplets built up', bn: 'ফোঁটা জমে ভারী হওয়ার পর বৃষ্টি শুরু হয়েছে' },
      { en: 'No rain formed when water was empty', bn: 'পানি না থাকায় কোনো বৃষ্টি হয়নি' },
    ],
    quiz: [
      {
        id: 'wc-q1',
        question: { en: 'What is it called when liquid water turns into rising water vapor?', bn: 'তরল পানি তাপ পেয়ে জলীয় বাষ্প হয়ে উপরে ওঠাকে কী বলে?' },
        options: [
          { en: 'Evaporation', bn: 'বাষ্পীভবন (Evaporation)' },
          { en: 'Freezing', bn: 'জমাট বাঁধা (Freezing)' },
          { en: 'Melting', bn: 'গলন (Melting)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Evaporation is when liquid water absorbs heat energy and changes into water vapor.',
          bn: 'তাপশক্তি গ্রহণ করে তরল পানি জলীয় বাষ্পে পরিণত হওয়াকে বাষ্পীভবন বলে।',
        },
      },
      {
        id: 'wc-q2',
        question: { en: 'Does cooling the air alone always create rain?', bn: 'শুধু বাতাস ঠান্ডা করলেই কি সবসময় বৃষ্টি হয়?' },
        options: [
          { en: 'Yes, cold air always rains instantly.', bn: 'হ্যাঁ, ঠান্ডা বাতাসেই সাথে সাথে বৃষ্টি হয়।' },
          { en: 'No — enough water vapor must condense and grow into heavy droplets first.', bn: 'না — আগে পর্যাপ্ত জলীয় বাষ্প ঘনীভূত হয়ে ভারী ফোঁটা তৈরি হতে হয়।' },
          { en: 'Rain only happens in summer.', bn: 'বৃষ্টি শুধু গ্রীষ্মকালে হয়।' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Precipitation needs both water vapor and sufficient cooling so droplets grow heavy enough to fall.',
          bn: 'বৃষ্টিপাতের জন্য পর্যাপ্ত জলীয় বাষ্প এবং তা ঘনীভূত হয়ে ভারী ফোঁটা তৈরি হওয়া প্রয়োজন।',
        },
      },
    ],
    realActivity: {
      labId: 'water-cycle',
      title: { en: 'Mini Water Cycle in a Clear Glass', bn: 'স্বচ্ছ গ্লাসে মিনি পানি চক্র' },
      ageSuitability: { en: 'Ages 6–12 (with Adult Supervision)', bn: 'বয়স ৬–১২ বছর (বড়দের তত্ত্বাবধানে)' },
      learningObjective: {
        en: 'Observe real evaporation and condensation droplets forming under a cool surface.',
        bn: 'ঠান্ডা তলের নিচে বাস্তব বাষ্পীভবন ও ঘনীভবনের ফোঁটা তৈরি হতে দেখা।',
      },
      safetyRating: 'amber',
      adultSupervisionRequired: true,
      materials: [
        { en: '1 clear glass or transparent heat-safe container', bn: '১টি স্বচ্ছ কাঁচের গ্লাস বা পাত্র' },
        { en: 'Warm (NOT boiling) tap water', bn: 'হালকা গরম (ফুটন্ত নয়) পানি' },
        { en: 'Clear plastic wrap', bn: 'স্বচ্ছ প্লাস্টিক র‍্যাপ' },
        { en: '3–4 ice cubes', bn: '৩–৪ টুকরো বরফ' },
      ],
      safetyNotes: [
        { en: 'An adult MUST pour the warm water. Never use boiling water.', bn: 'অবশ্যই বড় কেউ হালকা গরম পানি ঢালবেন। কখনোই ফুটন্ত পানি ব্যবহার করা যাবে না।' },
        { en: 'Children should observe without lifting or touching hot containers.', bn: 'শিশুরা গরম পাত্র না ধরে নিরাপদ দূরত্ব থেকে পর্যবেক্ষণ করবে।' },
      ],
      preparation: [
        { en: 'Place the clear container on a flat, sturdy table.', bn: 'স্বচ্ছ পাত্রটি একটি সমতল ও নিরাপদ টেবিলে রাখো।' },
        { en: 'Have plastic wrap and ice cubes ready nearby.', bn: 'প্লাস্টিক র‍্যাপ ও বরফের টুকরো হাতের কাছে রাখো।' },
      ],
      steps: [
        { en: 'An adult pours warm water about one-third up the clear glass.', bn: 'বড় কেউ গ্লাসের এক-তৃতীয়াংশ পরিমাণ হালকা গরম পানি ঢালবেন।' },
        { en: 'Quickly cover the top tightly with clear plastic wrap.', bn: 'দ্রুত গ্লাসের মুখ স্বচ্ছ প্লাস্টিক র‍্যাপ দিয়ে ঢেকে দাও।' },
        { en: 'Place 3–4 ice cubes on top of the plastic wrap.', bn: 'প্লাস্টিক র‍্যাপের উপরে ৩–৪ টুকরো বরফ রাখো।' },
        { en: 'Wait 3–5 minutes and watch the underside of the plastic wrap!', bn: '৩–৫ মিনিট অপেক্ষা করো এবং প্লাস্টিক র‍্যাপের নিচের দিকে তাকাও!' },
      ],
      expectedObservations: [
        { en: 'Mist forms inside the glass as warm water evaporates.', bn: 'হালকা গরম পানি বাষ্পীভূত হয়ে গ্লাসের ভেতরে কুয়াশার মতো তৈরি হয়।' },
        { en: 'Tiny water droplets condense underneath the cold ice-topped plastic wrap and slowly drip back down.', bn: 'বরফের নিচে ঠান্ডা প্লাস্টিক র‍্যাপে ছোট ছোট পানির ফোঁটা জমে এবং ধীরে ধীরে নিচে ঝরে পড়ে।' },
      ],
      scientificExplanation: {
        en: 'Warm water evaporates into invisible vapor. When the rising vapor hits the ice-cooled plastic wrap, it condenses back into liquid water droplets — just like clouds forming in cool upper air!',
        bn: 'গরম পানি বাষ্প হয়ে উপরে ওঠে। বরফে ঠান্ডা প্লাস্টিক র‍্যাপের সংস্পর্শে এলে তা আবার তরল পানির ফোঁটায় ঘনীভূত হয়—ঠিক যেমন উপরের ঠান্ডা আকাশে মেঘ তৈরি হয়!',
      },
      reflectionQuestions: [
        { en: 'Why did droplets appear under the ice instead of at the bottom?', bn: 'পাত্রের নিচে না জমে বরফের নিচেই কেন পানির ফোঁটা জমল?' },
        { en: 'What would change if we used cold water instead of warm water?', bn: 'হালকা গরম পানির বদলে ঠান্ডা পানি নিলে কী পরিবর্তন হতো?' },
      ],
    },
  },

  {
    id: 'volcano',
    title: { en: 'Volcano Laboratory', bn: 'আগ্নেয়গিরি ল্যাবরেটরি' },
    shortTitle: { en: 'Volcano Lab', bn: 'আগ্নেয়গিরি' },
    zoneName: { en: 'Earth Science Zone', bn: 'পৃথিবী বিজ্ঞান জোন' },
    tagline: {
      en: 'Mix safe reactants, watch CO₂ bubbles expand, and explore eruption geometry!',
      bn: 'নিরাপদ উপাদান মিশিয়ে গ্যাসের বুদবুদ ও অগ্ন্যুৎপাতের গঠন দেখো!',
    },
    color: 'from-orange-500 to-red-600',
    accentHex: '#f97316',
    emoji: '🌋',
    badgeId: 'volcano-explorer',
    learningObjectives: [
      { en: 'Identify volcanic cone structure and vent opening.', bn: 'আগ্নেয়গিরির শঙ্কু গঠন এবং জ্বালামুখ (vent) চিনতে পারা।' },
      { en: 'Explore how gas formation creates foam expansion and pressure.', bn: 'গ্যাস তৈরি হয়ে কীভাবে ফেনা প্রসারিত হয় তা পর্যবেক্ষণ করা।' },
      { en: 'Distinguish a classroom baking-soda reaction from real geological magma.', bn: 'ক্লাসরুমের বেকিং সোডা পরীক্ষা এবং আসল ভূতাত্ত্বিক ম্যাগমার পার্থক্য বোঝা।' },
    ],
    introStory: {
      explorer: {
        en: 'Ready for a fizzy volcano model? Mix baking soda and vinegar in our 3D volcano! Watch carbon dioxide bubbles puff up into colorful foam and flow down the mountain!',
        bn: 'ফেনা-ভরা আগ্নেয়গিরি দেখতে চাও? আমাদের ৩ডি আগ্নেয়গিরিতে বেকিং সোডা ও ভিনেগার মেশাও! দেখো কীভাবে গ্যাসের বুদবুদ ফেনা হয়ে পাহাড় বেয়ে গড়িয়ে পড়ে!',
      },
      junior: {
        en: 'In this model, you control baking soda mass, vinegar volume, vent opening width, and cone slope. Observe how CO₂ gas generation rate and vent geometry affect eruption height and foam flow.',
        bn: 'এই মডেলে তুমি বেকিং সোডার পরিমাণ, ভিনেগারের আয়তন, জ্বালামুখের প্রস্থ এবং ঢাল নিয়ন্ত্রণ করতে পারবে। কার্বন ডাই-অক্সাইড গ্যাস তৈরির হার কীভাবে অগ্ন্যুৎপাতের উচ্চতা বদলায় তা পরীক্ষা করো।',
      },
    },
    hypothesisPrompt: {
      en: 'What happens if you make the volcano vent narrower while keeping the same reaction amount?',
      bn: 'একই পরিমাণ উপাদান রেখে আগ্নেয়গিরির মুখ (vent) সরু করলে কী হবে বলে তুমি মনে করো?',
    },
    hypothesisChoices: [
      { en: 'The foam shoots higher out of the narrower vent.', bn: 'সরু মুখ দিয়ে ফেনা আরও উঁচুতে ছিটকে উঠবে।' },
      { en: 'The reaction stops completely and makes no bubbles.', bn: 'বিক্রিয়া পুরোপুরি বন্ধ হয়ে যাবে এবং কোনো বুদবুদ হবে না।' },
      { en: 'The volcano turns into ice.', bn: 'আগ্নেয়গিরিটি বরফে পরিণত হবে।' },
    ],
    scientificModelNote: {
      en: 'Important Scientific Distinction: Baking soda + vinegar creates carbon dioxide (CO₂) gas bubbles — it is a fun classroom analogy for gas-driven eruption flow, NOT chemically real molten rock (magma).',
      bn: 'গুরুত্বপূর্ণ বৈজ্ঞানিক তথ্য: বেকিং সোডা ও ভিনেগারের বিক্রিয়ায় কার্বন ডাই-অক্সাইড (CO₂) গ্যাস তৈরি হয়। এটি অগ্ন্যুৎপাতের একটি মডেল মাত্র—আসল গলিত পাথর বা ম্যাগমা নয়।',
    },
    explanation: {
      explorer: {
        en: 'Pop! Fizz! Mixing baking soda and vinegar creates lots of carbon dioxide gas bubbles. The bubbles push the foam up and out of the volcano top! Remember: real volcanoes erupt hot melted rock called magma, while our lab uses safe fizzy gas bubbles to model how gas pushes things up!',
        bn: 'ফিসফিস! বেকিং সোডা আর ভিনেগার মিশলে অনেক কার্বন ডাই-অক্সাইড গ্যাসের বুদবুদ তৈরি হয়। সেই গ্যাস ফেনাকে ঠেলে উপরে বের করে আনে! মনে রেখো, আসল আগ্নেয়গিরিতে গরম গলিত পাথর (ম্যাগমা) থাকে, আর আমাদের মডেলটি গ্যাসের চাপ বোঝার নিরাপদ উপায়!',
      },
      junior: {
        en: 'Sodium bicarbonate (baking soda) reacts with acetic acid (vinegar) to release CO₂ gas rapidly. Trapped gas expands the liquid into foam. A narrower vent focuses the upward velocity, increasing eruption height, while a steeper cone accelerates flow speed. Real geological eruptions are driven by dissolved volcanic gases in molten magma deep underground.',
        bn: 'সোডিয়াম বাইকার্বনেট (বেকিং সোডা) ও অ্যাসিটিক অ্যাসিড (ভিনেগার) বিক্রিয়া করে দ্রুত CO₂ গ্যাস উৎপন্ন করে। সরু জ্বালামুখ উপরের দিকে বেগ বাড়িয়ে অগ্ন্যুৎপাতের উচ্চতা বাড়ায়। বাস্তব ভূতাত্ত্বিক আগ্নেয়গিরিতে মাটির গভীরে গলিত ম্যাগমায় দ্রবীভূত গ্যাসের চাপে অগ্ন্যুৎপাত ঘটে।',
      },
    },
    quickObservations: [
      { en: 'More baking soda + vinegar produced taller foam', bn: 'বেশি বেকিং সোডা ও ভিনেগারে ফেনা বেশি উঁচু হয়েছে' },
      { en: 'A narrower vent made the eruption shoot higher', bn: 'জ্বালামুখ সরু করায় ফেনা আরও উঁচুতে উঠেছে' },
      { en: 'Foam flowed down the slope and settled', bn: 'ফেনা ঢাল বেয়ে নিচে গড়িয়ে থিতিয়ে গেছে' },
      { en: 'Zero vinegar or soda caused no eruption', bn: 'ভিনেগার বা সোডা শূন্য রাখায় কোনো বিক্রিয়া হয়নি' },
    ],
    quiz: [
      {
        id: 'vl-q1',
        question: { en: 'What gas creates the fizzy bubbles when baking soda and vinegar mix?', bn: 'বেকিং সোডা ও ভিনেগার মিশলে কোন গ্যাস বুদবুদ তৈরি করে?' },
        options: [
          { en: 'Carbon dioxide (CO₂)', bn: 'কার্বন ডাই-অক্সাইড (CO₂)' },
          { en: 'Helium', bn: 'হিলিয়াম' },
          { en: 'Solid lava rock', bn: 'কঠিন লাভা পাথর' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The reaction releases carbon dioxide (CO₂) gas, which expands into foamy bubbles.',
          bn: 'এই বিক্রিয়ায় কার্বন ডাই-অক্সাইড (CO₂) গ্যাস নির্গত হয়ে ফেনা ও বুদবুদ তৈরি করে।',
        },
      },
      {
        id: 'vl-q2',
        question: { en: 'Is the baking soda + vinegar volcano chemically identical to real magma?', bn: 'বেকিং সোডা ও ভিনেগারের বিক্রিয়া কি রাসায়নিকভাবে আসল ম্যাগমার মতোই?' },
        options: [
          { en: 'Yes, it makes real melted rock.', bn: 'হ্যাঁ, এটি আসল গলিত পাথর তৈরি করে।' },
          { en: 'No — it is a safe classroom analogy showing how gas pushes foam upward.', bn: 'না — এটি কেবল গ্যাসের চাপে ফেনা ওঠার একটি নিরাপদ শিক্ষামূলক মডেল।' },
          { en: 'Yes, both are made of vinegar.', bn: 'হ্যাঁ, দুটোই ভিনেগার দিয়ে তৈরি।' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Real volcanoes erupt molten rock (magma) and volcanic gases; baking soda + vinegar is an educational analogy.',
          bn: 'আসল আগ্নেয়গিরিতে গলিত শিলা (ম্যাগমা) থাকে; বেকিং সোডা ও ভিনেগার একটি শিক্ষামূলক উদাহরণ মাত্র।',
        },
      },
    ],
    realActivity: {
      labId: 'volcano',
      title: { en: 'Safe Tabletop Fizzy Volcano Model', bn: 'নিরাপদ টেবিলটপ ফিজি আগ্নেয়গিরি মডেল' },
      ageSuitability: { en: 'Ages 6–12 (with Adult Supervision)', bn: 'বয়স ৬–১২ বছর (বড়দের তত্ত্বাবধানে)' },
      learningObjective: {
        en: 'Observe carbon dioxide gas bubble formation and foam expansion safely.',
        bn: 'নিরাপদে কার্বন ডাই-অক্সাইড গ্যাসের বুদবুদ ও ফেনা তৈরি হতে দেখা।',
      },
      safetyRating: 'green',
      adultSupervisionRequired: true,
      materials: [
        { en: '2 tablespoons baking soda', bn: '২ টেবিল চামচ বেকিং সোডা' },
        { en: 'Half cup white vinegar', bn: 'আধা কাপ সাদা ভিনেগার' },
        { en: 'Small open plastic cup or bottle (NEVER sealed)', bn: 'ছোট খোলা প্লাস্টিক কাপ (কখনোই মুখ বন্ধ নয়)' },
        { en: 'Deep tray to catch foam', bn: 'ফেনা ধরার জন্য বড় ট্রে' },
        { en: 'Modeling clay or paper cone volcano shape', bn: 'ক্লে বা কাগজের তৈরি আগ্নেয়গিরি কাঠামো' },
      ],
      safetyNotes: [
        { en: 'NEVER seal or cap the container — gas must escape freely.', bn: 'পাত্রের মুখ কখনোই বন্ধ করা যাবে না — গ্যাস মুক্তভাবে বের হতে হবে।' },
        { en: 'Use small quantities only and avoid eye contact with vinegar.', bn: 'অল্প পরিমাণ উপকরণ ব্যবহার করো এবং ভিনেগার চোখ থেকে দূরে রাখো।' },
        { en: 'Do not taste or drink any experiment materials.', bn: 'পরীক্ষার কোনো উপকরণ মুখে দেওয়া যাবে না।' },
      ],
      preparation: [
        { en: 'Place the open cup in the center of the tray and shape clay or paper around it.', bn: 'ট্রের মাঝখানে খোলা কাপটি রেখে চারপাশে ক্লে বা কাগজ দিয়ে পাহাড়ের আকৃতি দাও।' },
      ],
      steps: [
        { en: 'Spoon 2 tablespoons of baking soda into the open cup.', bn: 'খোলা কাপের ভেতরে ২ টেবিল চামচ বেকিং সোডা দাও।' },
        { en: 'Slowly pour half a cup of vinegar into the cup.', bn: 'ধীরে ধীরে আধা কাপ ভিনেগার ঢেলে দাও।' },
        { en: 'Step back slightly and watch the fizzy foam expand and flow onto the tray!', bn: 'একটু পিছিয়ে দাঁড়িয়ে ফেনা ওঠা ও ট্রে-তে গড়িয়ে পড়া দেখো!' },
        { en: 'Record what you saw and heard in your Science Journal.', bn: 'যা দেখলে ও শুনলে তা তোমার বিজ্ঞান জার্নালে লিখে রাখো।' },
      ],
      expectedObservations: [
        { en: 'Immediate fizzing sound and rapid bubble expansion.', bn: 'সাথে সাথে ফিসফিস শব্দ এবং দ্রুত বুদবুদ ও ফেনা তৈরি হয়।' },
        { en: 'Foam rises over the rim and slowly settles once the reactants finish.', bn: 'ফেনা মুখ উপচে নিচে গড়িয়ে পড়ে এবং বিক্রিয়া শেষে থিতিয়ে যায়।' },
      ],
      scientificExplanation: {
        en: 'Baking soda (a base) and vinegar (an acid) react to produce carbon dioxide gas. The escaping gas creates bubbles that push liquid foam out of the open cone.',
        bn: 'বেকিং সোডা (ক্ষার) ও ভিনেগার (অম্ল) বিক্রিয়া করে কার্বন ডাই-অক্সাইড গ্যাস তৈরি করে, যা বুদবুদ বানিয়ে ফেনাকে বাইরে ঠেলে দেয়।',
      },
      reflectionQuestions: [
        { en: 'What did you hear during the reaction, and why?', bn: 'বিক্রিয়ার সময় কী শব্দ শুনলে এবং কেন?' },
        { en: 'How is this classroom model different from a real volcano?', bn: 'এই মডেলটি আসল আগ্নেয়গিরি থেকে কীভাবে আলাদা?' },
      ],
    },
  },

  {
    id: 'plant-growth',
    title: { en: 'Plant Growth Laboratory', bn: 'উদ্ভিদ বৃদ্ধি ল্যাবরেটরি' },
    shortTitle: { en: 'Plant Growth', bn: 'উদ্ভিদ বৃদ্ধি' },
    zoneName: { en: 'Plant Biology Zone', bn: 'উদ্ভিদ জীববিজ্ঞান জোন' },
    tagline: {
      en: 'Sprout a seed, watch roots dive deep, and grow healthy green leaves!',
      bn: 'বীজ অঙ্কুরিত করো, শিকড়ের বৃদ্ধি দেখো এবং সুস্থ সবুজ চারা বড় করো!',
    },
    color: 'from-emerald-400 to-green-600',
    accentHex: '#10b981',
    emoji: '🌱',
    badgeId: 'green-scientist',
    learningObjectives: [
      { en: 'Understand seed germination and its requirement for water and suitable temperature.', bn: 'বীজের অঙ্কুরোদগম এবং এর জন্য পানি ও উপযুক্ত পরিবেশের ভূমিকা বোঝা।' },
      { en: 'Identify roots, stem, and leaves as the plant develops.', bn: 'উদ্ভিদের শিকড়, কাণ্ড ও পাতা চিনতে পারা।' },
      { en: 'Explore why light is vital for healthy leaf growth after emergence.', bn: 'চারা বের হওয়ার পর সুস্থ পাতা ও বৃদ্ধির জন্য আলোর গুরুত্ব বোঝা।' },
    ],
    introStory: {
      explorer: {
        en: 'Inside every tiny seed sleeps a baby plant! Give it water, cozy soil, and sunlight as it grows. Peek through our clear 3D planter to watch roots grow down and green leaves stretch up!',
        bn: 'প্রতিটি ছোট বীজের ভেতর একটি ছোট্ট চারা ঘুমিয়ে আছে! পানি, মাটি ও সূর্যের আলো দিয়ে আমাদের স্বচ্ছ ৩ডি টবে দেখো কীভাবে শিকড় নিচে নামে আর সবুজ পাতা উপরে ওঠে!',
      },
      junior: {
        en: 'Investigate how water quantity, light exposure, soil nutrients, and elapsed days affect each biological stage: Germination → Root Development → Stem Emergence → Leaf Development → Mature Plant.',
        bn: 'পানির পরিমাণ, আলোর উপস্থিতি, মাটির পুষ্টি এবং সময় কীভাবে অঙ্কুরোদগম → শিকড় → কাণ্ড → পাতা → পূর্ণাঙ্গ উদ্ভিদ ধাপগুলোকে প্রভাবিত করে তা পরীক্ষা করো।',
      },
    },
    hypothesisPrompt: {
      en: 'Can a bean seed begin germinating underground in the dark if it has water and warm soil?',
      bn: 'পর্যাপ্ত পানি ও উপযুক্ত মাটি থাকলে একটি শিমের বীজ কি মাটির নিচে অন্ধকারেও অঙ্কুরোদগম শুরু করতে পারে?',
    },
    hypothesisChoices: [
      { en: 'Yes! Germination needs water & warmth first; light becomes essential after the sprout emerges.', bn: 'হ্যাঁ! অঙ্কুরোদগমের জন্য প্রথমে পানি ও তাপ লাগে; চারা বের হওয়ার পর আলোর প্রয়োজন হয়।' },
      { en: 'No — every seed needs bright sunlight just to crack open.', bn: 'না — প্রতিটি বীজ ফাটতে হলেই সরাসরি কড়া রোদ লাগে।' },
      { en: 'Seeds grow best with zero water.', bn: 'পানি ছাড়াই বীজ সবচেয়ে ভালো বাড়ে।' },
    ],
    scientificModelNote: {
      en: 'Important Botanical Distinction: Most seeds (like beans) germinate using stored energy when given water and suitable warmth — they do NOT need sunlight to germinate. However, light is critical after stem emergence for photosynthesis and healthy leaves.',
      bn: 'গুরুত্বপূর্ণ উদ্ভিদবিজ্ঞান তথ্য: বেশিরভাগ বীজ (যেমন শিম) পানি ও উপযুক্ত উষ্ণতা পেলেই সঞ্চিত খাদ্য দিয়ে অঙ্কুরোদগম শুরু করে—অঙ্কুরোদগমের জন্য সূর্যের আলো বাধ্যতামূলক নয়। তবে চারা বের হওয়ার পর সালোকসংশ্লেষণ ও সুস্থ বৃদ্ধির জন্য আলো অত্যন্ত জরুরি।',
    },
    explanation: {
      explorer: {
        en: 'You grew a living plant! First, water wakes up the seed underground (Germination) so roots grow down to drink. Then the stem pops up, and sunlight helps the green leaves make food so the plant grows tall and strong!',
        bn: 'তুমি একটি সুন্দর গাছ বড় করেছ! প্রথমে পানি বীজটিকে জাগিয়ে তোলে (অঙ্কুরোদগম) এবং শিকড় নিচে নামে। এরপর কাণ্ড উপরে উঠে আসে, আর সূর্যের আলোয় সবুজ পাতা খাবার তৈরি করে গাছকে বড় করে!',
      },
      junior: {
        en: 'Seed germination is triggered by water absorption (imbibition) and suitable temperature — not sunlight for typical bean seeds. Once the shoot emerges above soil, chlorophyll in the leaves captures light energy for photosynthesis. Too little water halts germination, while overwatering can reduce soil oxygen and stress roots.',
        bn: 'পানি শোষণ ও উপযুক্ত তাপমাত্রার মাধ্যমে বীজের অঙ্কুরোদগম ঘটে—সাধারণ শিমের বীজের অঙ্কুরোদগমে রোদের প্রয়োজন হয় না। চারা মাটির উপরে উঠলে পাতার ক্লোরোফিল আলোর সাহায্যে সালোকসংশ্লেষণ করে খাদ্য তৈরি করে। পানি খুব কম হলে অঙ্কুরোদগম হয় না, আর অতিরিক্ত জলাবদ্ধতায় শিকড় দুর্বল হয়ে পড়ে।',
      },
    },
    quickObservations: [
      { en: 'Seed germinated with water even at low light', bn: 'কম আলোতেও পানি পেয়ে বীজ অঙ্কুরিত হয়েছে' },
      { en: 'Roots grew downward before leaves opened', bn: 'পাতা মেলার আগেই শিকড় নিচের দিকে বেড়েছে' },
      { en: 'Sunlight made the emerged leaves healthy and green', bn: 'সূর্যের আলোয় বের হওয়া পাতা সুস্থ ও সবুজ হয়েছে' },
      { en: 'Dry soil stopped the seed from sprouting', bn: 'শুকনো মাটিতে বীজ অঙ্কুরিত হয়নি' },
    ],
    quiz: [
      {
        id: 'pg-q1',
        question: { en: 'What does a typical bean seed need MOST to start germinating?', bn: 'একটি সাধারণ শিমের বীজের অঙ্কুরোদগম শুরু হতে সবচেয়ে বেশি কী প্রয়োজন?' },
        options: [
          { en: 'Water and suitable warmth', bn: 'পানি ও উপযুক্ত উষ্ণতা' },
          { en: 'Bright direct sunlight only, no water', bn: 'পানি ছাড়া শুধু কড়া রোদ' },
          { en: 'Ice cubes', bn: 'বরফের টুকরো' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Water softens the seed coat and activates stored food so germination begins — even underground in the dark!',
          bn: 'পানি বীজের আবরণ নরম করে এবং ভেতরের সঞ্চিত শক্তি সক্রিয় করে অঙ্কুরোদগম শুরু করে—এমনকি মাটির নিচে অন্ধকারেও!',
        },
      },
      {
        id: 'pg-q2',
        question: { en: 'Why does the young plant need light after its stem and leaves emerge?', bn: 'কাণ্ড ও পাতা বের হওয়ার পর ছোট চারার কেন আলো প্রয়োজন?' },
        options: [
          { en: 'So leaves can make food through photosynthesis for healthy growth', bn: 'যাতে পাতা সালোকসংশ্লেষণের মাধ্যমে খাবার তৈরি করে সুস্থভাবে বাড়তে পারে' },
          { en: 'Light turns roots into rocks', bn: 'আলো শিকড়কে পাথর বানিয়ে দেয়' },
          { en: 'Plants never use light', bn: 'গাছের কখনোই আলোর প্রয়োজন হয় না' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Once leaves appear, light powers photosynthesis so the plant stays green, sturdy, and healthy.',
          bn: 'পাতা গজানোর পর আলো সালোকসংশ্লেষণে সাহায্য করে, ফলে গাছ সবুজ ও মজবুত থাকে।',
        },
      },
    ],
    realActivity: {
      labId: 'plant-growth',
      title: { en: 'Clear Cup Bean Sprout Observatory', bn: 'স্বচ্ছ কাপে শিমের বীজ অঙ্কুরোদগম পর্যবেক্ষণ' },
      ageSuitability: { en: 'Ages 6–12 (Low-Risk Supervised)', bn: 'বয়স ৬–১২ বছর (কম ঝুঁকিপূর্ণ)' },
      learningObjective: {
        en: 'Watch real roots and stems emerge over 5–7 days and log daily observations.',
        bn: '৫–৭ দিন ধরে বাস্তব শিকড় ও কাণ্ড গজানো দেখা এবং প্রতিদিন জার্নালে নোট করা।',
      },
      safetyRating: 'green',
      adultSupervisionRequired: false,
      materials: [
        { en: '2–3 dried bean seeds (e.g., kidney or mung beans)', bn: '২–৩টি শুকনো শিম বা মুগ ডালের বীজ' },
        { en: '1 clear plastic or glass cup', bn: '১টি স্বচ্ছ প্লাস্টিক বা কাঁচের কাপ' },
        { en: 'Cotton balls or folded paper towels', bn: 'তুলা অথবা ভাঁজ করা টিস্যু পেপার' },
        { en: 'Clean tap water', bn: 'পরিষ্কার পানি' },
      ],
      safetyNotes: [
        { en: 'Wash hands after handling seeds and soil.', bn: 'বীজ ও মাটি ধরার পর হাত ভালো করে ধুয়ে নাও।' },
        { en: 'Do not eat raw sprouting seeds.', bn: 'কাঁচা অঙ্কুরিত বীজ খাওয়া যাবে না।' },
      ],
      preparation: [
        { en: 'Dampen the cotton or paper towel with water (moist, not flooded).', bn: 'তুলা বা টিস্যু পেপার পানি দিয়ে ভিজিয়ে নাও (ভেজা থাকবে, জলাবদ্ধ নয়)।' },
      ],
      steps: [
        { en: 'Place the damp cotton inside the clear cup.', bn: 'স্বচ্ছ কাপের ভেতরে ভেজা তুলা বসাও।' },
        { en: 'Tuck 2–3 bean seeds against the inner wall of the cup so you can see them clearly.', bn: 'কাপের ভেতরের দেয়াল ঘেঁষে ২–৩টি বীজ বসাও যাতে বাইরে থেকে দেখা যায়।' },
        { en: 'Keep the cotton moist each day. Once green shoots appear, move the cup near a bright window.', bn: 'প্রতিদিন তুলা ভেজা রাখো। সবুজ অঙ্কুর বের হলে কাপটি আলোকিত জানালার পাশে রাখো।' },
        { en: 'Draw the roots and stem in your WonderLab Science Journal on Day 1, Day 3, and Day 6!', bn: '১ম, ৩য় ও ৬ষ্ঠ দিনে শিকড় ও কাণ্ডের ছবি তোমার বিজ্ঞান জার্নালে আঁকো!' },
      ],
      expectedObservations: [
        { en: 'Seeds swell after 1–2 days as they absorb water.', bn: '১–২ দিনে পানি শোষণ করে বীজ ফুলে ওঠে।' },
        { en: 'A white root grows downward first, followed by a green stem and leaves growing upward.', bn: 'প্রথমে সাদা শিকড় নিচের দিকে নামে, পরে সবুজ কাণ্ড ও পাতা উপরের দিকে ওঠে।' },
      ],
      scientificExplanation: {
        en: 'Water activates enzymes inside the seed to start germination. Roots always grow downward to anchor and absorb water, while shoots grow upward toward light.',
        bn: 'পানি বীজের ভেতরের এনজাইম সক্রিয় করে অঙ্কুরোদগম শুরু করে। শিকড় নিচে নেমে পানি শোষণ করে এবং কাণ্ড আলোর দিকে উপরে বাড়ে।',
      },
      reflectionQuestions: [
        { en: 'Which grew first: the root or the leaves?', bn: 'কোনটি আগে বের হলো: শিকড় নাকি পাতা?' },
        { en: 'What happened when you placed the sprouted cup near sunlight?', bn: 'অঙ্কুরিত কাপটি রোদের কাছে রাখার পর কী পরিবর্তন দেখলে?' },
      ],
    },
  },
];

export function getLabById(id: LabId): LabDefinition {
  return LABS.find((l) => l.id === id) ?? LABS[0];
}

export function getRankForChild(xp: number, completedMissionsCount: number): RankDefinition {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp || completedMissionsCount >= rank.minMissions) {
      current = rank;
    }
  }
  return current;
}
