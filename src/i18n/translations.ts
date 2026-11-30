import type { Language, LocalizedText } from '../types/wonderlab';

export function localize(lang: Language, text: LocalizedText): string {
  return text[lang] || text.en;
}

export const UI_STRINGS = {
  appName: { en: 'WonderLab', bn: 'ওয়ান্ডারল্যাব' },
  tagline: {
    en: 'Play. Experiment. Discover. Become a Scientist.',
    bn: 'খেলো। পরীক্ষা করো। আবিষ্কার করো। বিজ্ঞানী হও।',
  },
  nav: {
    universe: { en: 'Science Universe', bn: 'বিজ্ঞান জগৎ' },
    virtualLab: { en: 'Virtual Lab', bn: 'ভার্চুয়াল ল্যাব' },
    realLab: { en: 'Real Lab', bn: 'রিয়েল ল্যাব' },
    missions: { en: 'Missions', bn: 'মিশন সেন্টার' },
    journal: { en: 'My Journal', bn: 'আমার জার্নাল' },
    parent: { en: 'Parent Hub', bn: 'অভিভাবক প্যানেল' },
  },
  theme: {
    day: { en: 'Day Mode', bn: 'দিন মুড' },
    night: { en: 'Night Mode', bn: 'রাত মুড' },
  },
  ageGroups: {
    explorer: { en: 'Explorers (6–8 yrs)', bn: 'এক্সপ্লোরার (৬–৮ বছর)' },
    junior: { en: 'Junior Scientists (9–12 yrs)', bn: 'জুনিয়র বিজ্ঞানী (৯–১২ বছর)' },
  },
  common: {
    startExperiment: { en: 'Enter 3D Lab', bn: '৩ডি ল্যাবে প্রবেশ করো' },
    continue: { en: 'Continue', bn: 'এগিয়ে যাও' },
    back: { en: 'Back', bn: 'পেছনে' },
    reset: { en: 'Reset', bn: 'রিসেট' },
    save: { en: 'Save', bn: 'সেভ করো' },
    completed: { en: 'Completed', bn: 'সম্পন্ন' },
    inProgress: { en: 'In Progress', bn: 'চলমান' },
    offlineReady: { en: 'Offline Ready', bn: 'অফলাইন রেডি' },
    onlineSynced: { en: 'Synced', bn: 'সিঙ্কড' },
    pendingSync: { en: 'Pending Sync', bn: 'সিঙ্ক বাকি' },
    listen: { en: 'Read Aloud', bn: 'শুনুন' },
    stopListening: { en: 'Stop Voice', bn: 'ভয়েস বন্ধ' },
    xp: { en: 'XP', bn: 'এক্সপি' },
    level: { en: 'Rank', bn: 'র‍্যাঙ্ক' },
    tryAgain: { en: 'Try Another Experiment!', bn: 'আরেকটি পরীক্ষা করে দেখো!' },
    noPunishmentNote: {
      en: 'In science, unexpected results are discoveries! Change a variable and test again.',
      bn: 'বিজ্ঞানে অপ্রত্যাশিত ফলাফলও একটি আবিষ্কার! চলো ভ্যারিয়েবল বদলে আবার পরীক্ষা করি।',
    },
    modelDisclaimer: {
      en: 'Scientific Model Note',
      bn: 'বৈজ্ঞানিক মডেল নোট',
    },
  },
  stages: {
    introduction: { en: '1. Discover', bn: '১. জানো' },
    hypothesis: { en: '2. Predict', bn: '২. অনুমান' },
    experiment: { en: '3. Experiment', bn: '৩. পরীক্ষা' },
    observation: { en: '4. Observe', bn: '৪. পর্যবেক্ষণ' },
    explanation: { en: '5. Explain', bn: '৫. ব্যাখ্যা' },
    assessment: { en: '6. Quiz', bn: '৬. কুইজ' },
    reward: { en: '7. Reward', bn: '৭. পুরস্কার' },
  },
  hub: {
    welcome: { en: 'Welcome back, Scientist', bn: 'স্বাগতম, ছোট বিজ্ঞানী' },
    selectLabPrompt: {
      en: 'Click any 3D Laboratory Island or choose a lab below to start discovering!',
      bn: 'আবিষ্কার শুরু করতে যেকোনো ৩ডি ল্যাব দ্বীপে ক্লিক করো অথবা নিচ থেকে একটি ল্যাব বেছে নাও!',
    },
    mascotGreetingExplorer: {
      en: 'Hi! I am Professor Spark! Tap a glowing lab island and let us do fun science together!',
      bn: 'হ্যালো! আমি প্রফেসর স্পার্ক! উজ্জ্বল যেকোনো ল্যাব দ্বীপে ট্যাপ করো, চলো একসাথে মজার বিজ্ঞান শিখি!',
    },
    mascotGreetingJunior: {
      en: 'Welcome to the WonderLab Hub! Pick a laboratory, form a hypothesis, and test variables in real-time 3D.',
      bn: 'ওয়ান্ডারল্যাব হাবে স্বাগতম! একটি ল্যাব বেছে নাও, অনুমান তৈরি করো এবং ৩ডি সিমুলেশনে ভ্যারিয়েবল পরীক্ষা করো।',
    },
    comingSoonPhase2: {
      en: 'Phase 2 Laboratories (Solar System, Magnetism, Gravity) — Coming Soon',
      bn: 'দ্বিতীয় ধাপের ল্যাব (সৌরজগৎ, চুম্বকত্ব, অভিকর্ষ) — শীঘ্রই আসছে',
    },
  },
  realLab: {
    title: { en: 'Real-World Lab', bn: 'রিয়েল-ওয়ার্ল্ড ল্যাব' },
    subtitle: {
      en: 'Safe, guided physical experiments using everyday household items — with adult supervision.',
      bn: 'ঘরোয়া নিরাপদ উপকরণ দিয়ে হাতে-কলমে বিজ্ঞান পরীক্ষা — বড়দের তত্ত্বাবধানে।',
    },
    safetyGreen: { en: 'GREEN · Low-Risk Supervised', bn: 'সবুজ · কম ঝুঁকিপূর্ণ (তত্ত্বাবধানে)' },
    safetyAmber: { en: 'AMBER · Adult Participation Required', bn: 'হলুদ · বড়দের অংশগ্রহণ আবশ্যক' },
    materials: { en: 'Materials Needed', bn: 'প্রয়োজনীয় উপকরণ' },
    safetyFirst: { en: 'Safety Rules', bn: 'নিরাপত্তা নির্দেশিকা' },
    preparation: { en: 'Preparation', bn: 'প্রস্তুতি' },
    procedure: { en: 'Step-by-Step Procedure', bn: 'ধাপে ধাপে নিয়মাবলি' },
    expectedObs: { en: 'What to Look For', bn: 'কী পর্যবেক্ষণ করবে' },
    reflection: { en: 'Think & Discuss', bn: 'ভাবো ও আলোচনা করো' },
    parentApprovalNeeded: {
      en: 'Parent Approval Required Before Starting',
      bn: 'শুরু করার আগে অভিভাবকের অনুমতি প্রয়োজন',
    },
    parentApproved: {
      en: 'Approved by Parent / Guardian',
      bn: 'অভিভাবক কর্তৃক অনুমোদিত',
    },
    approveNow: {
      en: 'Approve with Parent PIN (Default: 1234)',
      bn: 'অভিভাবক পিন দিয়ে অনুমোদন দিন (ডিফল্ট: 1234)',
    },
    markDone: {
      en: 'Complete Real-World Activity (+50 XP)',
      bn: 'রিয়েল ল্যাব অ্যাক্টিভিটি সম্পন্ন করো (+৫০ XP)',
    },
    prohibitedBanner: {
      en: 'Safety Guarantee: No open flames, toxic chemicals, pressurized containers, mains electricity, or unsupervised sharp tools.',
      bn: 'নিরাপত্তা নিশ্চয়তা: খোলা আগুন, বিষাক্ত রাসায়নিক, চাপে থাকা পাত্র, বিদ্যুৎ বা ধারালো যন্ত্রপাতি সম্পূর্ণ নিষিদ্ধ।',
    },
  },
  journal: {
    title: { en: 'My Science Journal', bn: 'আমার বিজ্ঞান জার্নাল' },
    subtitle: {
      en: 'Record your predictions, observations, sketches, and discoveries just like a real scientist!',
      bn: 'একজন আসল বিজ্ঞানীর মতো তোমার অনুমান, পর্যবেক্ষণ, আঁকা ছবি এবং আবিষ্কার লিখে রাখো!',
    },
    newEntry: { en: 'New Observation Entry', bn: 'নতুন পর্যবেক্ষণ লিখো' },
    hypothesis: { en: 'What I Expected (Hypothesis)', bn: 'আমি কী আশা করেছিলাম (অনুমান)' },
    whatIDid: { en: 'What I Did', bn: 'আমি কী করেছি' },
    observation: { en: 'What I Observed', bn: 'আমি কী দেখেছি' },
    conclusion: { en: 'What I Learned', bn: 'আমি কী শিখলাম' },
    sketchPad: { en: 'Science Sketch Pad (Draw what you saw!)', bn: 'বিজ্ঞান স্কেচ প্যাড (যা দেখেছ আঁকো!)' },
    clearCanvas: { en: 'Clear Drawing', bn: 'মুছে ফেলো' },
    saveEntry: { en: 'Save to Journal (+25 XP)', bn: 'জার্নালে সেভ করো (+২৫ XP)' },
    noEntries: {
      en: 'Your journal is ready! Complete an experiment or write your first observation above.',
      bn: 'তোমার জার্নাল তৈরি! একটি পরীক্ষা শেষ করো অথবা উপরে তোমার প্রথম পর্যবেক্ষণ লিখো।',
    },
  },
  parent: {
    title: { en: 'Parent & Guardian Dashboard', bn: 'অভিভাবক ড্যাশবোর্ড' },
    pinPrompt: {
      en: 'Enter 4-digit Parent PIN to access controls & child progress reports (Default PIN: 1234)',
      bn: 'অভিভাবক কন্ট্রোল ও প্রোগ্রেস রিপোর্ট দেখতে ৪-ডিজিটের পিন দিন (ডিফল্ট পিন: 1234)',
    },
    unlock: { en: 'Unlock Parent Hub', bn: 'আনলক করুন' },
    wrongPin: { en: 'Incorrect PIN. Default demo PIN is 1234.', bn: 'ভুল পিন। ডেমো পিন হলো 1234।' },
    addChild: { en: 'Add Child Profile', bn: 'নতুন শিশুর প্রোফাইল যোগ করুন' },
    childName: { en: 'Child Display Name (No full real name required)', bn: 'শিশুর ডাকনাম' },
    safetyApprovals: { en: 'Real-World Experiment Approvals', bn: 'রিয়েল ল্যাব অনুমতিসমূহ' },
    weeklySummary: { en: 'Learning Summary & Progress', bn: 'শেখার অগ্রগতি ও রিপোর্ট' },
    privacyNote: {
      en: 'COPPA / GDPR-K Privacy-First: No ads, no public chat, no precise location, local-first storage with parent-controlled sync.',
      bn: 'শিশু গোপনীয়তা সুরক্ষা (COPPA / GDPR-K): কোনো বিজ্ঞাপন নেই, পাবলিক চ্যাট নেই, লোকেশন ট্র্যাকিং নেই।',
    },
    syncSection: { en: 'Offline-First & Supabase Cloud Sync', bn: 'অফলাইন স্টোরেজ ও সুপাবেস ক্লাউড সিঙ্ক' },
  },
} as const;
