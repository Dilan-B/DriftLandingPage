import Kicker from "@/components/ui/Kicker";
import Reveal from "@/components/ui/Reveal";

const FeaturesSection = () => {
  const features = [
    {
      title: "Real iOS blocking",
      body: "Drift uses Apple's Screen Time, so iOS itself locks the apps you pick.",
      icon: "shield",
    },
    {
      title: "One simple list",
      body: "Today's tasks in one place. Did it before? Add the same tasks again in a tap.",
      icon: "list",
    },
    {
      title: "Proof, not promises",
      body: "AI checks that the task got done, from your recording, a photo or a few words.",
      icon: "check",
    },
    {
      title: "Time that means something",
      body: "Your minutes only count down while you're using an app you chose to block.",
      icon: "clock",
    },
    {
      title: "Blocked hours",
      body: "Keep class, sleep or deep work locked, even with minutes saved up.",
      icon: "moon",
    },
    {
      title: "Friends",
      body: "Post a timelapse, like and comment on theirs, or make a pact to finish together.",
      icon: "friends",
    },
  ];

  return (
    <section
      id="features"
      className="scroll-mt-20"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-2xl">
          <Kicker>Inside Drift</Kicker>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl leading-tight text-ink-deep">
            Everything you need, nothing extra.
          </h2>
        </div>

        <div className="feature-card-rail mt-14 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 3) * 0.08}
              className="group rounded-card bg-paper-card border border-line shadow-soft p-7 h-full transition-all duration-300 hover:shadow-lift hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="grid place-items-center h-11 w-11 rounded-[14px] bg-earn-sage-lo text-earn-sage">
                  <FeatureIcon name={f.icon} />
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl text-ink-deep">
                {f.title}
              </h3>
              <p className="mt-2.5 text-ink-mid leading-relaxed">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureIcon = ({ name }: { name: string }) => {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "list":
      return (
        <svg {...common}>
          <path d="M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l3 2" />
        </svg>
      );
    case "friends":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 19c.6-3.6 3-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.2c1.7.9 2.7 2.5 3 4.8" />
        </svg>
      );
    case "moon":
      return (
        <svg {...common}>
          <path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z" />
        </svg>
      );
    default:
      return null;
  }
};

export default FeaturesSection;
