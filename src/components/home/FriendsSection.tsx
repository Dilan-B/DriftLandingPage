import Kicker from "@/components/ui/Kicker";
import Phone from "@/components/decorative/Phone";

const POINTS = [
  {
    title: "Post what you got done",
    body: "Share a timelapse once the task is finished. Only your friends can see it, and nothing is ever posted for you.",
  },
  {
    title: "Cheer each other on",
    body: "Like a session or leave a comment. The more a friend has earned today, the higher they float.",
  },
  {
    title: "Make a pact",
    body: "Two of you stay locked until you've both finished a task. Nobody gets to scroll while the other one works.",
  },
];

const FriendsSection = () => (
  <section id="friends" className="scroll-mt-20">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 grid lg:grid-cols-2 gap-14 items-center">
      <div>
        <Kicker>With friends</Kicker>
        <h2 className="mt-5 font-display text-4xl sm:text-5xl leading-tight text-ink-deep">
          Work is better when someone sees it.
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
      <div className="flex items-start justify-center">
        <Phone
          src="/app/friends.webp"
          alt="The Friends tab: friends floating over green hills, higher the more they earned today, above a posted timelapse"
          className="relative z-10 w-[56%] max-w-[270px] -rotate-3"
        />
        <Phone
          src="/app/post.webp"
          alt="A friend's posted study session with 3 likes and 2 comments"
          className="-ml-[12%] mt-16 w-[56%] max-w-[270px] rotate-3"
        />
      </div>
    </div>
  </section>
);

export default FriendsSection;
