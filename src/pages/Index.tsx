import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { JudgePersonas } from "@/components/JudgePersonas";
import { VerdictExample } from "@/components/VerdictExample";
import { TasteCalibration } from "@/components/TasteCalibration";
import { Testimonials } from "@/components/Testimonials";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <HowItWorks />
      <JudgePersonas />
      <VerdictExample />
      <TasteCalibration />
      <Testimonials />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Index;
