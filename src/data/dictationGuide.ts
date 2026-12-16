export interface DictationTip {
  numberBn: string;
  numberEn: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  detailsBn: string[];
  detailsEn: string[];
  checklistBn?: string[];
  checklistEn?: string[];
  stepsBn?: Array<{ step: string; text: string }>;
  stepsEn?: Array<{ step: string; text: string }>;
}

export const ADMISSION_RESOURCES = {
  bn: {
    eyebrow: "ভর্তির সাথে সম্পূর্ণ রিসোর্স প্যাক",
    title: "ভর্তির সঙ্গে যা যা পাচ্ছেন",
    subtitle: "ভর্তি হলেই নিচের সবগুলো রিসোর্স সাথে সাথে পেয়ে যাবেন",
    phoneLabel: "কোর্সের বিস্তারিত ও ভর্তি হেল্পলাইন",
    phoneDisplay: "01720-489108",
    phoneHref: "tel:01720489108",
    targetAudienceTitle: "কাদের জন্য এই প্রশিক্ষণ?",
    targetAudienceText:
      "এইচ.এস.সি ও স্নাতক সম্পন্নকারীদের — বিভিন্ন মন্ত্রণালয় ও বিভাগসহ বাংলাদেশ সুপ্রীম কোর্টের ব্যক্তিগত কর্মকর্তা (PO), সাঁটলিপিকার-কাম-কম্পিউটার অপারেটর এবং সাঁট-মুদ্রাক্ষরিক-কাম-কম্পিউটার অপারেটর পদের জন্য।",
    items: [
      {
        title: "১০০+ বাংলা ও ইংরেজি ডিকটেশন শিট",
        desc: "পরীক্ষা-উপযোগী ও গ্রেডেড গতি অনুযায়ী সাজানো প্রিন্টেড ও ডিজিটাল ডিকটেশন সেট।",
      },
      {
        title: "বাংলা ও ইংরেজি সাঁটলিপির PDF বই",
        desc: "মৌলিক নিয়ম থেকে উচ্চগতি পর্যন্ত পূর্ণাঙ্গ স্টাডি ম্যানুয়াল ও রেফারেন্স বই।",
      },
      {
        title: "বাংলা ও ইংরেজি ব্রিফ শিট",
        desc: "বারবার ব্যবহৃত শব্দের প্রচলিত ব্রিফ ও ফ্রেজের দ্রুত রিভিশন তালিকা।",
      },
      {
        title: "নিয়মিত অনুশীলনের স্টাডি ম্যাটেরিয়াল",
        desc: "প্রতিদিনের ল্যাব অনুশীলন, মডেল টেস্ট ও ট্রান্সক্রিপশন মূল্যায়ন শিট।",
      },
    ],
  },
  en: {
    eyebrow: "Complete Study Pack on Enrollment",
    title: "What You Receive Upon Admission",
    subtitle: "Get instant access to every resource below as soon as you enroll",
    phoneLabel: "Course Details & Admission Helpline",
    phoneDisplay: "01720-489108",
    phoneHref: "tel:01720489108",
    targetAudienceTitle: "Who Is This Training For?",
    targetAudienceText:
      "Designed for HSC & Graduate candidates targeting Personal Officer (PO), Stenographer-cum-Computer Operator, and Steno-Typist-cum-Computer Operator posts across Ministries, Divisions, and the Supreme Court of Bangladesh.",
    items: [
      {
        title: "100+ Bangla & English Dictation Sheets",
        desc: "Exam-grade graduated speed passages covering legal, administrative, and national topics.",
      },
      {
        title: "Bangla & English Shorthand PDF Books",
        desc: "Complete reference textbooks from foundational strokes to high-speed transcription.",
      },
      {
        title: "Bangla & English Brief Sheets",
        desc: "Quick-revision charts of high-frequency briefs, grammalogues, and phrases.",
      },
      {
        title: "Regular Practice Study Materials",
        desc: "Daily lab worksheets, timed mock exams, and accuracy evaluation templates.",
      },
    ],
  },
} as const;

export const DICTATION_GUIDE_HEADER = {
  bn: {
    eyebrow: "সাঁটলিপি বিশেষজ্ঞ গাইড",
    title: "সাঁটলিপিতে ডিকটেশন লেখার সময় যে কৌশলগুলো আপনাকে এগিয়ে রাখবে",
    subtitle:
      "প্রতিটি শব্দ লেখার চেষ্টা করতে গিয়ে পিছিয়ে পড়ছেন? বাস্তব উদাহরণ ও ৮টি পরীক্ষিত কৌশলের মাধ্যমে ডিকটেশন লেখার দক্ষতা বদলে ফেলুন।",
    closingTip:
      "নিয়ম জানুন, ব্রিফ আয়ত্ত করুন, নিয়মিত ডিকটেশন নিন এবং প্রতিটি অনুশীলন থেকে নিজের ভুল সংশোধন করুন। সঠিক পদ্ধতিতে ধারাবাহিক অনুশীলনই আপনাকে দক্ষ সাঁটলিপিকার হয়ে উঠতে সাহায্য করবে।",
  },
  en: {
    eyebrow: "Expert Shorthand Playbook",
    title: "Dictation Strategies That Keep You Ahead in the Exam Hall",
    subtitle:
      "Falling behind while trying to write every single outline? Upgrade your dictation technique with 8 practical strategies and a structured daily routine.",
    closingTip:
      "Learn the rules, master your briefs, take daily dictations, and audit every mistake. Consistent, methodical practice turns you into a confident, exam-ready stenographer.",
  },
} as const;

export const DICTATION_TIPS: DictationTip[] = [
  {
    numberBn: "১",
    numberEn: "01",
    titleBn: "ডিকটেশনের সময় একটি শব্দের পেছনে আটকে থাকবেন না",
    titleEn: "Never Get Stuck on a Single Word During Dictation",
    summaryBn:
      "একটি শব্দের আউটলাইন লিখতে গিয়ে সময় নষ্ট করলে পরবর্তী পাঁচটি শব্দ ছুটে যেতে পারে।",
    summaryEn:
      "Spending extra seconds figuring out one outline causes you to miss the next five words.",
    detailsBn: [
      "ধরুন, পরীক্ষক একটি নির্দিষ্ট গতিতে ডিকটেশন দিচ্ছেন। আপনি একটি শব্দের আউটলাইন লিখতে গিয়ে আটকে গেলেন এবং সেটি লিখতে লিখতে পরীক্ষক আরও পাঁচটি শব্দ বলে ফেললেন। আগের শব্দটি নিয়ে ব্যস্ত থাকলে পরবর্তী শব্দগুলোও ছুটে যাবে।",
      "করণীয় (প্রথমত): পরিচিত শব্দের আউটলাইন দ্রুত লেখার অভ্যাস গড়ে তুলুন।",
      "করণীয় (দ্বিতীয়ত): কোনো শব্দ বাদ পড়ে গেলে পরিস্থিতি বুঝে দ্রুত পরবর্তী শব্দে মনোযোগ ফেরানোর অনুশীলন করুন।",
    ],
    detailsEn: [
      "If the examiner dictates at a steady speed and you pause on one difficult word, you risk losing the entire next phrase.",
      "First, build muscle memory to write familiar outlines automatically.",
      "Second, if a word slips past, immediately refocus on the speaker's current phrase rather than chasing the missed word.",
    ],
  },
  {
    numberBn: "২",
    numberEn: "02",
    titleBn: "পুনরাবৃত্ত শব্দ শনাক্ত করুন এবং ব্রিফ ব্যবহারে দক্ষ হোন",
    titleEn: "Spot Repeated Words & Master Standard Briefs",
    summaryBn:
      "বিষয়ভিত্তিক বারবার আসা শব্দের জন্য পূর্ণ আউটলাইনের বদলে প্রচলিত ও পাঠোদ্ধারযোগ্য ব্রিফ ব্যবহার করুন।",
    summaryEn:
      "Use established, readable briefs instead of full strokes for recurring topic words.",
    detailsBn: [
      "ধরুন, ডিকটেশনের বিষয় ‘বাংলাদেশের নদ-নদী’—এখানে ‘বাংলাদেশ’, ‘নদী’, ‘নদীর পানি’, ‘নদীভাঙন’ ইত্যাদি শব্দ বারবার আসতে পারে। প্রতিবার পূর্ণাঙ্গ আউটলাইন লেখার পরিবর্তে প্রচলিত ব্রিফ ব্যবহার সময় সাশ্রয়ের কার্যকর উপায়।",
      "এক: শব্দটি আগে থেকেই পরিচিত হলে তার প্রচলিত ব্রিফ দ্রুত মনে করার অভ্যাস গড়ে তুলুন।",
      "দুই: নিজস্ব সংক্ষিপ্ত রূপ ব্যবহার করতে চাইলে নিশ্চিত হোন সেটি আপনার শেখা সাঁটলিপি পদ্ধতির সঙ্গে সামঞ্জস্যপূর্ণ এবং পরে সহজে পাঠোদ্ধারযোগ্য। অপরিচিত বা অস্পষ্ট ব্রিফ ট্রান্সক্রিপশনে সমস্যা তৈরি করে।",
    ],
    detailsEn: [
      "For example, in a passage on 'Rivers of Bangladesh', words like 'Bangladesh', 'river', and 'erosion' repeat often. Using standard briefs saves crucial seconds.",
      "One: train rapid recall of standard briefs for familiar recurring terms.",
      "Two: ensure any custom short form aligns with your shorthand system and remains effortlessly readable during transcription.",
    ],
  },
  {
    numberBn: "৩",
    numberEn: "03",
    titleBn: "একই শব্দের পুনরাবৃত্তিকে কাজে লাগান",
    titleEn: "Turn Word Repetition Into Extra Writing Time",
    summaryBn:
      "সহজ ও পুনরাবৃত্ত শব্দের ব্রিফ থেকে বাঁচানো সময় কঠিন শব্দের আউটলাইন ও ধারাবাহিকতা রক্ষায় ব্যয় করুন।",
    summaryEn:
      "Reinvest time saved on repeated words into tough outlines and keeping pace with the speaker.",
    detailsBn: [
      "ধরুন, একটি ডিকটেশনে মোট ১০০টি শব্দ রয়েছে, যার মধ্যে ‘বাংলাদেশ’ ১০ বার এবং ‘নদী’ ৫ বার এসেছে। এই শব্দগুলোর ব্রিফ ভালোভাবে আয়ত্ত থাকলে লেখায় তুলনামূলক কম সময় লাগে।",
      "সাশ্রয় হওয়া সময়টুকু ব্যবহার করুন: (ক) তুলনামূলক কঠিন শব্দের আউটলাইন লেখার জন্য, (খ) বক্তার পরবর্তী বক্তব্য অনুসরণ করার জন্য এবং (গ) ডিকটেশনের ধারাবাহিকতা বজায় রাখার জন্য।",
    ],
    detailsEn: [
      "In a 100-word passage where key nouns repeat 10–15 times, fluent briefs create tiny time buffers throughout the dictation.",
      "Use that saved time to write unfamiliar outlines cleanly, stay synced with the speaker's cadence, and maintain uninterrupted flow.",
    ],
  },
  {
    numberBn: "৪",
    numberEn: "04",
    titleBn: "ডিকটেশনের বিষয়বস্তু সম্পর্কে ধারণা রাখুন",
    titleEn: "Anticipate Topic Vocabulary Before Dictation Starts",
    summaryBn:
      "ডিকটেশনের বিষয় জানা থাকলে সম্ভাব্য শব্দের মানসিক প্রস্তুতি নেওয়া সহজ হয়, তবে অনুমাননির্ভর শব্দ লেখা যাবে না।",
    summaryEn:
      "Knowing the topic primes expected vocabulary mentally—while always transcribing only what is actually spoken.",
    detailsBn: [
      "বিষয় ‘বাংলাদেশের নদ-নদী’ হলে নদী, পানি, বন্যা, ভাঙন, কৃষি, যোগাযোগ, পলি, নৌপরিবহন ইত্যাদি শব্দ আসতে পারে। আবার বিষয় ‘জাতীয় বাজেট’ হলে আয়, ব্যয়, রাজস্ব, উন্নয়ন, অর্থনীতি, কর, বরাদ্দ ইত্যাদি শব্দ আসার সম্ভাবনা থাকে।",
      "এ ধরনের শব্দের আউটলাইন আগে থেকে অনুশীলন করা থাকলে ডিকটেশন চলাকালে চিনতে সুবিধা হয়।",
      "সতর্কতা: বিষয়বস্তুর ভিত্তিতে শব্দ অনুমান করা প্রস্তুতির একটি কৌশল মাত্র—বক্তা যা বলছেন তার পরিবর্তে কখনোই অনুমাননির্ভর শব্দ লেখা যাবে না।",
    ],
    detailsEn: [
      "Topics like 'Rivers of Bangladesh' bring terms such as flood, agriculture, silt, and navigation; 'National Budget' brings revenue, allocation, tax, and development.",
      "Pre-practicing domain vocabulary makes recognition instant during live dictation.",
      "Remember: topic priming is strictly a readiness aid—never guess or substitute words the speaker did not say.",
    ],
  },
  {
    numberBn: "৫",
    numberEn: "05",
    titleBn: "কোনো শব্দ বাদ পড়ে গেলে কী করবেন?",
    titleEn: "How to Handle Missed Words & Analyze Causes Afterward",
    summaryBn:
      "তাৎক্ষণিকভাবে পরবর্তী শব্দে মন দিন এবং ডিকটেশন শেষে বাদ পড়া শব্দের মূল কারণ চিহ্নিত করুন।",
    summaryEn:
      "Recover immediately during the test, then diagnose why each missed word happened afterward.",
    detailsBn: [
      "শব্দ দ্রুত মনে করতে পারলে লিখুন; কিন্তু মনে করতে গিয়ে পরবর্তী বক্তব্য হারিয়ে যাওয়ার আশঙ্কা থাকলে পরীক্ষার নির্দেশনা অনুযায়ী দ্রুত পরবর্তী শব্দে মনোযোগ ফেরান।",
      "ডিকটেশনের পর বাদ পড়া শব্দগুলো চিহ্নিত করে কারণ বিশ্লেষণ করুন: শব্দটি কি অপরিচিত ছিল? আউটলাইন মনে পড়েনি? হাতের গতি কম ছিল? নাকি একটি শব্দ নিয়ে বেশি সময় ব্যয় করেছেন?",
      "সঠিক কারণ শনাক্ত করতে পারলে পরবর্তী দিনের অনুশীলন অনেক বেশি ফলপ্রসূ হবে।",
    ],
    detailsEn: [
      "If recall is instant, write it; if hesitation threatens the following phrase, move on cleanly per exam protocol.",
      "Afterward, audit every gap: Was the vocabulary unfamiliar? Did outline recall lag? Was hand speed the bottleneck? Or did you over-linger on one stroke?",
    ],
  },
  {
    numberBn: "৬",
    numberEn: "06",
    titleBn: "গতি বাড়ানোর পাশাপাশি নির্ভুলতা বজায় রাখুন",
    titleEn: "Balance Speed With Clean, Readable Accuracy",
    summaryBn:
      "দ্রুত লিখলেও পরে পাঠোদ্ধার করতে না পারলে ট্রান্সক্রিপশন ব্যর্থ হয়—তাই প্রতিটি অনুশীলনের পর ৩টি বিষয় যাচাই করুন।",
    summaryEn:
      "Speed without readability fails transcription—verify these three metrics after every session.",
    detailsBn: [
      "একজন শিক্ষার্থী দ্রুত অনেক শব্দ লিখতে পারেন, কিন্তু পরে সেগুলো সঠিকভাবে পড়তে না পারলে ট্রান্সক্রিপশনে ভুল হবে। তাই প্রতিটি অনুশীলনের পর নিচের তিনটি বিষয় নিয়মিত যাচাই করুন:",
    ],
    detailsEn: [
      "Fast outlines only count when you can read them back accurately under time pressure. Check these three metrics after every drill:",
    ],
    checklistBn: [
      "কতটি শব্দ লিখতে পেরেছেন?",
      "কতটি শব্দ সঠিকভাবে লিখেছেন এবং পরে পড়তে পেরেছেন?",
      "কোন ধরনের শব্দ বা আউটলাইনে সবচেয়ে বেশি ভুল হয়েছে?",
    ],
    checklistEn: [
      "How many total words were you able to capture?",
      "How many words were written cleanly and read back accurately?",
      "Which word types or outlines caused the most errors?",
    ],
  },
  {
    numberBn: "৭",
    numberEn: "07",
    titleBn: "প্রতিদিনের অনুশীলন কীভাবে সাজাবেন?",
    titleEn: "Your 6-Step Daily Shorthand Practice Routine",
    summaryBn:
      "ধারাবাহিক উন্নতির জন্য প্রতিদিন ৬টি নির্দিষ্ট ধাপে অনুশীলন সম্পন্ন করুন।",
    summaryEn:
      "Follow this structured 6-step daily practice loop for steady WPM and accuracy gains.",
    detailsBn: [
      "একটি কার্যকর দৈনিক অনুশীলনপদ্ধতি নিচের ৬টি ধাপে সাজাতে পারেন:",
    ],
    detailsEn: [
      "Structure your daily training session around these six sequential steps:",
    ],
    stepsBn: [
      { step: "প্রথম ধাপ", text: "১০ মিনিট পরিচিত শব্দ ও ব্রিফ পুনরাবৃত্তি করুন।" },
      {
        step: "দ্বিতীয় ধাপ",
        text: "১০ মিনিট নির্দিষ্ট বিষয়ের গুরুত্বপূর্ণ শব্দের আউটলাইন অনুশীলন করুন।",
      },
      {
        step: "তৃতীয় ধাপ",
        text: "নিজের বর্তমান দক্ষতা অনুযায়ী উপযুক্ত গতিতে একটি ডিকটেশন নিন।",
      },
      { step: "চতুর্থ ধাপ", text: "ডিকটেশন শেষে লেখা পড়ে ট্রান্সক্রিপশন করুন।" },
      {
        step: "পঞ্চম ধাপ",
        text: "ভুল, বাদ পড়া শব্দ এবং সময় নষ্ট হওয়ার কারণ চিহ্নিত করুন।",
      },
      {
        step: "ষষ্ঠ ধাপ",
        text: "পরবর্তী দিনের অনুশীলনে আগের ভুলগুলো সংশোধনের চেষ্টা করুন।",
      },
    ],
    stepsEn: [
      { step: "Step 1", text: "Review familiar words and briefs for 10 minutes." },
      {
        step: "Step 2",
        text: "Drill key topic-specific word outlines for 10 minutes.",
      },
      {
        step: "Step 3",
        text: "Take a timed dictation matched to your current WPM level.",
      },
      {
        step: "Step 4",
        text: "Read back your shorthand notes and transcribe them completely.",
      },
      {
        step: "Step 5",
        text: "Log every mistake, skipped word, and time-loss trigger.",
      },
      {
        step: "Step 6",
        text: "Target and correct yesterday's weak outlines in the next session.",
      },
    ],
  },
  {
    numberBn: "৮",
    numberEn: "08",
    titleBn: "পরীক্ষার প্রস্তুতিতে সবচেয়ে গুরুত্বপূর্ণ বিষয়",
    titleEn: "What Matters Most for Final Exam Success",
    summaryBn:
      "পরীক্ষার নির্ধারিত গতি, সময়, নির্ভুলতা ও মূল্যায়নপদ্ধতি মেনে নিয়মিত চর্চাই নিশ্চিত সাফল্যের পথ।",
    summaryEn:
      "Align preparation with exact exam speed, timing, accuracy rules, and evaluation standards.",
    detailsBn: [
      "সাঁটলিপির পরীক্ষায় পাস করার জন্য কোনো একটি একক কৌশলই সবার ক্ষেত্রে নিশ্চিত ফল দেবে এমন নয়—বরং পরীক্ষার নির্ধারিত গতি, সময়, নির্ভুলতার শর্ত, ট্রান্সক্রিপশনের নিয়ম এবং মূল্যায়নপদ্ধতি অনুযায়ী প্রস্তুতি নিতে হবে।",
      "তবে নিয়মিত অনুশীলন, পরিচিত শব্দের ব্রিফ আয়ত্ত করা, দ্রুত সিদ্ধান্ত নেওয়া এবং নিজের ভুল বিশ্লেষণ করা—এই দক্ষতাগুলো গড়ে তোলা সাফল্যের জন্য অপরিহার্য।",
    ],
    detailsEn: [
      "No single shortcut guarantees passing on its own—preparation must match official exam speeds, time limits, transcription rules, and grading criteria.",
      "Building daily practice discipline, fluent brief recall, fast recovery decisions, and systematic error review makes all the difference.",
    ],
  },
];
