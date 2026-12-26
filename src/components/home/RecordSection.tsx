import Kicker from "@/components/ui/Kicker";
import Phone from "@/components/decorative/Phone";

const POINTS = [
  {
    title: "Prop up your phone and start",
    body: "The screen goes black to save battery, your apps stay locked, and the clock stops if you leave.",
  },
  {
    title: "Keep it or share it",
    body: "A whole session becomes a short timelapse. It stays on your phone unless you post or share it.",
  },
  {
    title: "Can't film?",
    body: "Use the plain timer, then show what you did with a photo, a short video or a few words.",
  },
];

const RecordSection = () => (
  <section id="record" className="scroll-mt-20">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 grid lg:grid-cols-2 gap-14 items-center">
      <div className="order-2 lg:order-1 flex justify-center">
        <Phone
          src="/app/timelapse.webp"
          alt="A finished timelapse of someone studying at a desk, stamped with the time and task"
          className="w-[250px] sm:w-[290px]"
        />
      </div>
      <div className="order-1 lg:order-2">
        <Kicker>Record yourself</Kicker>
        <h2 className="mt-5 font-display text-4xl sm:text-5xl leading-tight text-ink-deep">
          It&apos;s harder to quit on camera.
        </h2>
        <dl className="mt-9 space-y-7 max-w-md">
          {POINTS.map((p) => (
            <div key={p.title}>
              <dt className="font-semibold text-lg text-ink-deep">{p.title}</dt>
              <dd className="mt-1 text-ink-mid leading-relaxed">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default RecordSection;
