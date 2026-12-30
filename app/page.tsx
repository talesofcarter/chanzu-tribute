import Condolences from "@/components/Condolences";
import Farewell from "@/components/Farewell";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SubHero from "@/components/SubHero";
import Journey from "@/components/Journey";
import Legacy from "@/components/Legacy";
import Nav from "@/components/Nav";

export default function Page(): React.JSX.Element {
  return (
    <>
      <Nav />
      <Hero />
      <main id="main">
        <SubHero />
        <Journey />
        <Legacy />
        <Farewell />
        <Condolences />
      </main>
      <Footer />
    </>
  );
}
