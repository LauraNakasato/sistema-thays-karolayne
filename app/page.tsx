import Hero from "../components/Hero";
import Services from "../components/Services";
import Atendimentos from "../components/Atendimentos";
import Sobre from "../components/Sobre";
import Instagram from "../components/Instagram";
import Localizacao from "../components/Localizacao";
import Footer from "../components/Footer"; // <-- Importe o Footer

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Atendimentos />
      <Sobre />
      <Instagram />
      <Localizacao />
      <Footer /> {/* <-- Adicione no final */}
    </>
  );
}