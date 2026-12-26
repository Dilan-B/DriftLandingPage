import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ProblemSection from "@/components/home/ProblemSection";
import ScrollStory from "@/components/home/ScrollStory";
import FeaturesSection from "@/components/home/FeaturesSection";
import RecordSection from "@/components/home/RecordSection";
import FriendsSection from "@/components/home/FriendsSection";
import PricingSection from "@/components/home/PricingSection";
import FAQSection from "@/components/home/FAQSection";
import DoorSection from "@/components/home/DoorSection";
import PageSky from "@/components/decorative/PageSky";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import { OG_IMAGES } from "@/lib/pageMetadata";
import { appSchema, homeFaqSchema } from "@/lib/structuredData";

const TITLE = "Drift: Focus Timer, Planner & App Blocker for iPhone";
const DESCRIPTION =
  "Plan your day, record yourself working, and keep distracting apps locked until it's done. Free focus timer, daily planner and app blocker for iPhone.";

export const metadata: Metadata = {
  // absolute: the homepage title already leads with the brand
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    images: OG_IMAGES,
  },
  twitter: { title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[appSchema, homeFaqSchema]} />
      <PageSky />
      <HeroSection />
      <ProblemSection />
      <ScrollStory />
      <RecordSection />
      <FriendsSection />
      <FeaturesSection />
      <PricingSection />
      <FAQSection />
      <DoorSection />
    </>
  );
}
