import Image from "next/image";
import Kicker from "@/components/ui/Kicker";
import Reveal from "@/components/ui/Reveal";

// `focus` is which part of the screenshot the card shows (object-position).
const steps = [
  {
    title: "Plan your day",
    body: "Your apps start the day locked. Add two tasks and you get 30 minutes.",
    shot: "/app/plan.webp",
    alt: "Two tasks planned and a button to unlock 30 minutes",
    focus: "50% 14%",
  },
  {
    title: "Do the work",
    body: "Start a task and your apps lock while the timer runs. Film yourself, or just use the timer.",
    shot: "/app/session.webp",
    alt: "A focus timer at 19:54 with apps locked",
    focus: "50% 46%",
  },
  {
    title: "Take your break",
    body: "Trade 30 minutes of finished work for 15 minutes of screen time, or 60 for 30.",
    shot: "/app/claim.webp",
    alt: "A choice of 15 or 30 minutes of screen time",
    focus: "50% 88%",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how" className="scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
        <div className="max-w-2xl">
          <Kicker>How it works</Kicker>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl leading-tight text-ink-deep">
            Work first. Then scroll.
          </h2>
        </div>

        <ol className="mobile-card-rail list-none mt-14 md:grid md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal
                delay={i * 0.08}
                className="h-full overflow-hidden rounded-card bg-paper-card border border-line shadow-soft flex flex-col"
              >
                <Image
                  src={step.shot}
                  alt={step.alt}
                  width={660}
                  height={1435}
                  className="block w-full aspect-[1/1] object-cover"
                  style={{ objectPosition: step.focus }}
                />
                <div className="p-7">
                  <h3 className="font-display text-xl text-ink-deep">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-2.5 text-ink-mid leading-relaxed">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorksSection;
