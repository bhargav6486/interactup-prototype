/**
 * Shared FAQ entries for InteractUp.
 * Rendered by `FaqSection` and serialized as FAQPage JSON-LD on Home (`/`).
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: "practice-free",
    question: "How can I practice public speaking online for free on InteractUp?",
    answer:
      "Start with the 30-second impromptu challenge on the Practice page, then join weekly Fluency batches, Turncoat debates, extempore battles and InteractUp International meets at no cost.",
  },
  {
    id: "global-access",
    question: "Can students and working professionals anywhere in the world join?",
    answer:
      "Yes: alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts across time zones.",
  },
  {
    id: "overcome-stage-fear",
    question: "How does InteractUp help overcome stage fear?",
    answer:
      "Supportive peer-led Connect Circles and progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) help hesitant speakers build stage presence step by step.",
  },
  {
    id: "partner-with-us",
    question: "How can universities or companies partner with InteractUp?",
    answer:
      "Universities can launch an official College Chapter for competitions, skill research, internships and international delegations; companies can collaborate on national events, youth engagement, market research and pan-India live audits.",
  },
];
