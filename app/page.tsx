import MenuHighlight from "@/components/MenuHighlight";
import Header from "@/components/Header";
import About from "@/components/About";
import Navbar from "./components/navbar";
import Contact from "@/components/contact";
import RamadanMenu from "@/components/Ramadan/RamadanMenu";
// import Events from "@/components/Events"; // Section Événements retirée à la demande du client
import RamadanBubble from "@/components/Ramadan/RamadanBubble";
import AidPopup from "@/components/Aid/AidPopup";
import { FetesPopupEtBulle, FetesSections } from "@/components/Fetes/Fetes";

export default function Page() {
  const now = new Date();
  let isRamadan = false;
  // let isAid = now >= new Date("2026-03-19") && now < new Date("2026-03-21");
  let isAid = false;
  return (
    <div>
      {isAid && <AidPopup/>}
      {/* Noël et Réveillon : s'affichent et disparaissent seuls selon la date du visiteur (voir data/fetes.ts) */}
      <FetesPopupEtBulle />
      <Navbar ramadan={isRamadan}/>
      <Header />
      <About />
      <MenuHighlight />
      {isRamadan && <div id="iftar"><RamadanMenu /></div>}
      {isRamadan && <RamadanBubble />}
      <FetesSections />
      {/* Section Événements retirée à la demande du client — à réactiver si besoin
      <div id="evenements"><Events /></div>
      */}
      <div id="contact"><Contact /></div>
    </div>
  );
}
