import DriftMark from "@/components/decorative/DriftMark";
import Scene from "@/components/decorative/Scene";
import { APP_STORE_URL } from "@/lib/links";

const CTASection = () => {
  return (
    <section id="download" className="scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
        <div className="relative isolate overflow-hidden rounded-sheet px-7 sm:px-14 pt-16 pb-28 text-center text-white">
          <Scene className="-z-10" sun={{ x: "50%", y: "26%" }} glowOnly />
          <DriftMark className="mx-auto h-24 w-auto" />
          <h2 className="mt-8 font-display text-4xl sm:text-5xl leading-tight">
            What are you getting done today?
          </h2>
          <div className="mt-9">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-btn bg-[#2EC27E] px-7 py-4 text-base font-semibold text-[#06281D] transition-all hover:-translate-y-[1px] hover:bg-[#45D190] active:scale-[0.98]"
            >
              Download on the App Store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
