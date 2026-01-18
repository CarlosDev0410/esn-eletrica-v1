import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ServiceAC } from "@/components/sections/ServiceAC";
import { ServicePainting } from "@/components/sections/ServicePainting";
import { ServiceHydraulic } from "@/components/sections/ServiceHydraulic";
import { ServiceElectrical } from "@/components/sections/ServiceElectrical";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-black">
      <Header />
      <Hero />
      <div id="sobre"><About /></div>
      <div id="servicos" className="flex flex-col">
        <ServiceElectrical />
        <ServiceAC />
        <ServiceHydraulic />
        <ServicePainting />
      </div>
      <div id="contato"><Footer /></div>
    </main>
  );
}
