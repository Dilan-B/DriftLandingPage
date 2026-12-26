// Single source of truth for the homepage FAQ. Rendered by FAQSection and
// mirrored into FAQPage structured data, so the two can never drift apart.
export interface Faq {
  question: string;
  answer: string;
}

export const HOME_FAQS: Faq[] = [
  {
    question: "What is Drift?",
    answer:
      "Drift is a daily planner, focus timer and app blocker for iPhone. You plan your day, record yourself working or use a plain timer, and trade finished work for screen time. The apps that distract you stay locked in between.",
  },
  {
    question: "Does Drift really block apps?",
    answer:
      "Yes. Drift uses Apple's Screen Time, so iOS itself does the blocking. iOS also decides the exact moment apps lock and unlock, so it can happen a little late.",
  },
  {
    question: "How is Drift different from Apple's built-in Screen Time limits?",
    answer:
      "Screen Time limits are easy to tap past. Drift uses the same system-level shield, but blocked apps only unlock after you finish a task, so the minutes are earned instead of ignored.",
  },
  {
    question: "Do I have to record myself?",
    answer:
      "No. If you can't film, use the plain timer and show what you did with a photo, a short video or a few words. AI checks it either way, and you can contact us if it gets something wrong.",
  },
    {
    question: "Who can see what I post?",
    answer:
      "Only the friends you've added in Drift. Nothing is posted unless you choose to, you can delete a post at any time, and you can report or block anyone.",
  },
  {
    question: "Can parents use Drift to manage their kids' screen time?",
    answer:
      "Yes. With the Family plan, a parent assigns tasks to their kids' devices and approves them before screen time unlocks.",
  },
  {
    question: "What data does Drift collect?",
    answer:
      "What it needs to run your account, tasks and screen time. Recordings stay on your phone unless you post one to your friends; to check a task, only a few still pictures are sent, and we don't keep them. We don't sell your data. Our privacy policy has the details.",
  },
  {
    question: "How do I manage my account?",
    answer:
      "Account settings and deletion live inside the Drift app. This website does not have a login.",
  },
  {
    question: "Who is Drift for?",
    answer:
      "Anyone who keeps opening the same apps without meaning to: students, professionals, parents, or anyone trying to cut down on doomscrolling and get a cleaner break from their phone.",
  },
  {
    question: "How much does Drift cost?",
    answer:
      "Personal accounts are free right now, with no limits and no ads. Family, where a parent sets tasks on their kids' iPhones and approves them, is a subscription: $7.99/month for one child up to $19.99/month for five.",
  },
  {
    question: "Is Drift available on Android?",
    answer:
      "Drift is available now on iPhone. Android is coming soon.",
  },
  {
    question: "Is Drift used in research?",
    answer:
      "Yes. A research team at Johns Hopkins uses Drift as the official tool in their study, offering it to their study participants.",
  },
];
