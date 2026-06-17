import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Studio from "@/components/Studio";
import Trust from "@/components/Trust";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CaseStudy />
        <Services />
        <Process />
        <Studio />
        <Trust />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
