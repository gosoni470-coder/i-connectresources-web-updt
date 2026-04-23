import dynamic from "next/dynamic";
// const HeroNewSection = dynamic(() => import("./Home/Hero"));
const IntroSection = dynamic(() => import("./Home/IntroSection"));
const BusinessImpact = dynamic(() => import("./Home/BusinessImpact"));
const Services = dynamic(() => import("../temp/services.jsx"));
import Frame from "./Home/UniqueDifferences";
// import HeroAlt from "@/temp/HeroAlt";
import OldHero from "@/temp/OldHero";
import Hero3 from "@/temp/Hero3";
// const Frame = dynamic(() => import("./Home/UniqueDifferences"));
const NewsletterSection = dynamic(() => import("./Home/NewsletterSection"));
export default function Page() {
  return (
    <>
      {/* <OldHero /> */}
    <Hero3/>
      {/* <HeroNewSection /> */}
      {/* <HeroAlt /> */}
      <IntroSection />
      <BusinessImpact />
      <Services />
      <Frame />
      <NewsletterSection />
      </>
  );
}