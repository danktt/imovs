import { getProperties } from "@/lib/actions/properties";
import { Hero } from "@/components/Hero";
import { PropertyGrid } from "@/components/PropertyGrid";
import Link from "next/link";

export default async function Home() {
  // Fetch some featured properties
  const properties = await getProperties(undefined, false, "discount");

  return (
    <main className="min-h-screen">
      <Hero />
      <PropertyGrid properties={properties} />

      {/* Seção adicional: Trust/Why Imovs */}
      <section className="bg-[#050505] py-24 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-10 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#887CFD]/10 flex items-center justify-center text-[#887CFD]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            </div>
            <h3 className="text-xl font-effra-medium text-white">Protocolo Anti-fantasmas</h3>
            <p className="text-white/40 leading-relaxed font-medium">
              Nosso scraper valida cada anúncio diariamente. Se o imóvel foi vendido ou o link está quebrado, ele é removido em tempo real.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#00C6C4]/10 flex items-center justify-center text-[#00C6C4]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>
            </div>
            <h3 className="text-xl font-effra-medium text-white">Análise de Tendência</h3>
            <p className="text-white/40 leading-relaxed font-medium">
              Acompanhe a variação do m² no tempo real. Saiba exatamente quanto o proprietário baixou o preço desde o primeiro anúncio.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#887CFD]/10 flex items-center justify-center text-[#887CFD]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
            </div>
            <h3 className="text-xl font-effra-medium text-white">Unificação de Fontes</h3>
            <p className="text-white/40 leading-relaxed font-medium">
              Um único imóvel pode estar em 5 imobiliárias com preços diferentes. Nós unificamos tudo em um só lugar para você poupar tempo.
            </p>
          </div>
        </div>
      </section>

      {/* Footer minimalista */}
      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="max-w-[1400px] mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <p className="text-2xl font-effra-medium text-white tracking-tighter">Imovs</p>
            <p className="text-white/20 text-sm">© 2026 Imovs Intelligence. Todos os direitos reservados.</p>
          </div>
          <div className="flex gap-8">
            <Link href="#" className="text-white/40 hover:text-white transition-colors text-sm font-medium">Sobre</Link>
            <Link href="#" className="text-white/40 hover:text-white transition-colors text-sm font-medium">API</Link>
            <Link href="#" className="text-white/40 hover:text-white transition-colors text-sm font-medium">Parceiros</Link>
            <Link href="#" className="text-white/40 hover:text-white transition-colors text-sm font-medium">Privacidade</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
