import Kicker from "@/components/ui/Kicker";

const ProblemSection = () => {
  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 pb-20 text-center">
      <Kicker className="justify-center">The problem</Kicker>
      <p className="mt-6 font-display text-3xl sm:text-[2.5rem] leading-[1.18] text-ink-deep">
        You sat down to work. An hour later you&apos;re still on your phone.
      </p>
      <p className="mt-7 text-lg text-ink-mid leading-relaxed max-w-2xl mx-auto">
        Drift puts the work first. The apps that pull you in stay locked until
        you&apos;ve planned your day and made a start.
      </p>
    </section>
  );
};

export default ProblemSection;
