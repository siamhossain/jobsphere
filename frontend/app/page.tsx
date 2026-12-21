import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { alternates: { canonical: "/" } };

import { getHomeData } from "@/lib/home";
import HeroSection from "@/components/home/HeroSection";
import StatsStrip from "@/components/home/StatsStrip";
import CompaniesMarquee from "@/components/home/CompaniesMarquee";
import CategorySection from "@/components/home/Categories/CategorySection";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedSection from "@/components/home/Featured/FeaturedSection";
import LatestSection from "@/components/home/Latest/LatestSection";
import CtaSection from "@/components/home/CtaSection";

export default async function Home() {
  const data = await getHomeData();

  return (
    <>
      <HeroSection data={data} />
      <StatsStrip data={data} />
      {data && <CompaniesMarquee companies={data.companies} />}
      {data && <CategorySection categories={data.categories} />}
      <FeaturedSection />
      <HowItWorks />
      <LatestSection />
      <CtaSection />
    </>
  );
}
