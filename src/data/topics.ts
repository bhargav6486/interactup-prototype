export interface ImpromptuTopic {
  id: number;
  category: "Campus & Learning" | "Career & Audits" | "Leadership & Voice" | "Startups & Society";
  prompt: string;
}

export const IMPROMPTU_TOPICS: ImpromptuTopic[] = [
  { id: 1, category: "Leadership & Voice", prompt: "Why the quietest person in a college team often holds the sharpest insight." },
  { id: 2, category: "Campus & Learning", prompt: "One skill your degree syllabus completely ignores—and how you are learning it." },
  { id: 3, category: "Career & Audits", prompt: "What a 2-hour Mystery Audit teaches you that a 200-page textbook cannot." },
  { id: 4, category: "Startups & Society", prompt: "Should every student founder work on a local Tier-2/3 problem before chasing metro apps?" },
  { id: 5, category: "Leadership & Voice", prompt: "The difference between speaking fast and speaking with conviction." },
  { id: 6, category: "Campus & Learning", prompt: "How joining a cross-stream circle (Law, Medical, Engineering, Arts) changes how you argue." },
  { id: 7, category: "Career & Audits", prompt: "If you had to explain your biggest project win in 30 seconds without buzzwords, how would you start?" },
  { id: 8, category: "Leadership & Voice", prompt: "Why pausing for two full seconds on stage feels scary—and why audiences respect it." },
  { id: 9, category: "Startups & Society", prompt: "One everyday friction on Indian campuses that deserves a student-built solution." },
  { id: 10, category: "Campus & Learning", prompt: "What makes a college club actually useful instead of just a resume line?" },
  { id: 11, category: "Leadership & Voice", prompt: "Describe a moment when you hesitated to speak up—and what you would say today." },
  { id: 12, category: "Career & Audits", prompt: "Why field observation (stock, asset, or customer audits) builds better managers than slides." },
  { id: 13, category: "Startups & Society", prompt: "What '100% free and inclusive' means when building a youth community across India." },
  { id: 14, category: "Leadership & Voice", prompt: "How theatre and roleplay remove the fear of looking foolish in interviews." },
  { id: 15, category: "Campus & Learning", prompt: "Why peer feedback beats solitary mirror practice for public speaking." },
  { id: 16, category: "Career & Audits", prompt: "One honest lesson from a group project that went off-track." },
  { id: 17, category: "Startups & Society", prompt: "Can LinkedIn personal branding be authentic for a first-year student? How?" },
  { id: 18, category: "Leadership & Voice", prompt: "Tell the story of a teacher, senior, or peer who gave you the mic when you were nervous." },
  { id: 19, category: "Campus & Learning", prompt: "What happens when Engineering, Commerce, and Humanities students solve the same brief?" },
  { id: 20, category: "Career & Audits", prompt: "How to handle a tough question when you genuinely do not know the answer." },
  { id: 21, category: "Startups & Society", prompt: "Why consistency (showing up every weekend) matters more than one viral pitch." },
  { id: 22, category: "Leadership & Voice", prompt: "How to open a 30-second pitch so the room stops checking their phones." },
  { id: 23, category: "Campus & Learning", prompt: "What a New Delhi immersion week can teach a student from a smaller town." },
  { id: 24, category: "Career & Audits", prompt: "One thing recruiters look for in a 2-minute conversation that never fits on a CV." },
  { id: 25, category: "Startups & Society", prompt: "If you could launch one civic initiative in your city tomorrow, what would it fix?" },
  { id: 26, category: "Leadership & Voice", prompt: "Why nervousness before speaking is a sign you care, not a sign you are unqualified." },
  { id: 27, category: "Campus & Learning", prompt: "How to disagree respectfully with a senior or professor in a live discussion." },
  { id: 28, category: "Career & Audits", prompt: "What makes a co-founder trustworthy when there is no funding yet?" },
  { id: 29, category: "Startups & Society", prompt: "Why regional language fluency and English fluency should reinforce each other, not compete." },
  { id: 30, category: "Leadership & Voice", prompt: "End a speech in one memorable sentence about why young people should lead early." },
  { id: 31, category: "Campus & Learning", prompt: "How 15 minutes of structured reading every day upgrades how you think out loud." },
  { id: 32, category: "Career & Audits", prompt: "What accountability looks like in a volunteer-led national NGO." },
];
