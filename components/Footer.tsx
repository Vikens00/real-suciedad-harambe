export default function Footer() {
  return (
    <footer className="border-t border-[#333] bg-[#0a0a0a] mt-24">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="text-center md:text-left">
          <p className="text-xs font-bold tracking-widest uppercase text-white">
            Real Suciedad Harambe
          </p>
          <p className="text-[11px] text-[#666] mt-1">
            Fútbol 7 Amateur · Liga Empresas · Champions Regional
          </p>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-[9px] uppercase tracking-widest text-[#444]">Patrocinador oficial</span>
          <a
            href="https://zzenlabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold tracking-wider text-[#aaa] hover:text-[#00ff87] transition-colors duration-200"
          >
            Zzen Labs
          </a>
          <span className="text-[9px] text-[#444]">Nootrópicos · Rendimiento Mental</span>
        </div>

        <div className="text-center md:text-right">
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#555]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff87] animate-pulse" />
            Temporada 25/26 · En rodaje
          </span>
          <p className="text-[10px] text-[#333] mt-1">
            © {new Date().getFullYear()} RSH
          </p>
        </div>

      </div>
    </footer>
  );
}
