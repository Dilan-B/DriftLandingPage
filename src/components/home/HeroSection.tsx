import Kicker from "@/components/ui/Kicker";
import Phone from "@/components/decorative/Phone";
import Parallax from "@/components/decorative/Parallax";
import Scene from "@/components/decorative/Scene";
import { APP_STORE_URL } from "@/lib/links";

const HeroSection = () => {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <Parallax />
      <Scene className="-z-10" ground="var(--paper-warm)" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
          {/* copy */}
          <div className="lg:pb-24">
            <div className="reveal reveal-1">
              <Kicker className="text-white/80">For iPhone</Kicker>
            </div>
            <h1 className="reveal reveal-2 mt-5 font-display text-[3.25rem] sm:text-7xl leading-[1.02]">
              Get your
              <br />
              day done.
            </h1>
            <p className="reveal reveal-3 mt-6 text-lg text-white/85 leading-relaxed max-w-md">
              Drift is a daily planner, focus timer and app blocker in one. Your
              distracting apps stay locked while you work, and finished tasks
              buy you a break.
            </p>

            <div className="reveal reveal-4 mt-8">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-btn bg-[#2EC27E] px-7 py-4 text-base font-semibold text-[#06281D] transition-all hover:-translate-y-[1px] hover:bg-[#45D190] active:scale-[0.98]"
              >
                Download on the App Store
              </a>
              <p className="mt-3 text-sm text-white/75">
                Free for personal use. Android coming soon.
              </p>
            </div>

            <p className="reveal reveal-5 mt-9 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#071B3A]/45 px-4 py-2 text-sm text-white/85">
              <svg
                className="h-4 w-4 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 3v6l-5 9a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 18l-5-9V3" />
                <path d="M8 3h8M7 14h10" />
              </svg>
              <span>
                The official tool in a{" "}
                <span className="font-semibold text-white">Johns Hopkins</span>{" "}
                research study
              </span>
            </p>
          </div>

          {/* the app */}
          <div className="reveal reveal-4 flex justify-center">
            <Phone
              src="/app/plan.webp"
              alt="Drift's Today screen: apps locked, two tasks planned, and a button to unlock 30 minutes"
              className="w-[270px] sm:w-[300px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
