import Link from "next/link";
import DriftMark from "@/components/decorative/DriftMark";

const Footer = () => {
  const year = new Date().getFullYear();

  const columns = [
    {
      title: "Product",
      links: [
        { href: "/#how", label: "How it works" },
        { href: "/#features", label: "Features" },
        { href: "/#record", label: "Record yourself" },
        { href: "/#pricing", label: "Pricing" },
        { href: "/family", label: "Family plan" },
      ],
    },
    {
      title: "Guides",
      links: [
        { href: "/guides/how-to-stop-doomscrolling", label: "Stop doomscrolling" },
        { href: "/guides/reduce-screen-time-iphone", label: "Reduce screen time" },
        { href: "/vs/apple-screen-time", label: "Drift vs Screen Time" },
        { href: "/vs/opal", label: "Drift vs Opal" },
        { href: "/vs/one-sec", label: "Drift vs one sec" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
        { href: "/community-guidelines", label: "Community Guidelines" },
        { href: "/safety", label: "Safety & AI" },
      ],
    },
    {
      title: "Help",
      links: [
        { href: "/support", label: "Support & FAQ" },
        { href: "/contact", label: "Contact" },
        { href: "/partners", label: "Partners" },
      ],
    },
  ];

  const social = [
    { href: "https://www.instagram.com/drift.productivity", label: "Instagram" },
    { href: "https://www.tiktok.com/@drift_productivity", label: "TikTok" },
  ];

  return (
    <footer className="mt-24 border-t border-line bg-paper-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <DriftMark className="h-10 w-auto" />
              <span className="font-wordmark font-extrabold text-xl uppercase tracking-tight text-ink-deep">
                Drift
              </span>
            </div>
            <p className="text-ink-mid text-[15px] leading-relaxed max-w-xs">
              Plan your day, do the work, then take the break you earned.
            </p>
            <div className="mt-5 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-mid hover:text-earn-deep transition-colors px-3 py-1.5 rounded-full border border-line hover:bg-paper-sand"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-kicker uppercase text-[10px] tracking-[0.16em] text-ink-faint mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-ink-mid hover:text-earn-deep transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ink-faint text-sm">
            © {year} Drift. All rights reserved.
          </p>
          <p className="text-ink-faint text-sm">
            iOS now. Android coming soon.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
