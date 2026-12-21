import Hero from "./components/Hero";
import HowToHelp from "./components/HowToHelp";
import Sponsors from "./components/Sponsors";
import Contact from "./components/Contact";
import Impact from "./components/Impact";
import Gallery from "./components/Gallery";
import { campaign } from "./data/campaign";

export default function App() {
  return (
    <>
      <main>
        <Hero />
        {campaign.status === "ativa" && <HowToHelp />}
        <Impact />
        <Gallery />
        <Sponsors />
      </main>
      <Contact />
    </>
  );
}