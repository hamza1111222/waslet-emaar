import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { TargetAudience } from "@/components/sections/TargetAudience";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProductPreview } from "@/components/sections/ProductPreview";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FutureVision } from "@/components/sections/FutureVision";
import { RoleCTA } from "@/components/sections/RoleCTA";
import { Waitlist } from "@/components/sections/Waitlist";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full overflow-hidden">
        <Hero />
        <Problem />
        <Solution />
        <TargetAudience />
        <HowItWorks />
        <ProductPreview />
        <Services />
        <WhyChooseUs />
        <FutureVision />
        <RoleCTA />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
