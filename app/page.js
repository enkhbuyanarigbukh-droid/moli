import Chrome from "@/components/Chrome";
import CreditsScene from "@/components/CreditsScene";
import ExpertScene from "@/components/ExpertScene";
import FeaturesScene from "@/components/FeaturesScene";
import Finale from "@/components/Finale";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import IntroSequence from "@/components/IntroSequence";
import JourneyScene from "@/components/JourneyScene";
import Marquee from "@/components/Marquee";
import QuestionScene from "@/components/QuestionScene";
import StatsScene from "@/components/StatsScene";
import WhyScene from "@/components/WhyScene";

export default function Page() {
  return (
    <>
      <IntroSequence />
      <Chrome />
      <main className="film">
        <Hero />
        <Marquee />
        <QuestionScene />
        <StatsScene />
        <WhyScene />
        <JourneyScene />
        <FeaturesScene />
        <ExpertScene />
        <CreditsScene />
        <Finale />
      </main>
      <Footer />
    </>
  );
}
