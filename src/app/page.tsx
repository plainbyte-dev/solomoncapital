import { About } from "@/components/About";
import { AppShowcase } from "@/components/AppShowcase";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { GlobalPerspective } from "@/components/GlobalPerspective";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Profile } from "@/components/Profile";
import { Security } from "@/components/Security";
import { Services } from "@/components/Services";
import { Values } from "@/components/Values";
import { WhyUs } from "@/components/WhyUs";

export default function Home() {
  return (
    <MotionProvider>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <AppShowcase />
        <GlobalPerspective />
        <Security />
        <Profile />
        <Values />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
