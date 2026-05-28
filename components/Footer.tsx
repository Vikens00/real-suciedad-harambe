export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#0a0a0a] mt-24">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Club */}
        <div className="text-center md:text-left">
          <p className="text-xs font-bold tracking-widest uppercase text-[#e8e8e8]">
            Real Suciedad Harambe
          </p>
          <p className="text-[11px] text-[#3d3d3d] mt-1">
            Fútbol 7 Amateur · Liga Empresas · Champions Regional
          </p>
        </div>

        {/* Sponsor */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-[9px] uppercase tracking-widest text-[#2a2a2a]">Patrocinador oficial</span>
          <a
            href="https://zzenlabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold tracking-wider text-[#6b6b6b] hover:text-[#00ff87] transition-colors duration-200"
          >
            Zzen Labs
          </a>
          <span className="text-[9px] text-[#2a2a2a]">Nootrópicos · Rendimiento Mental</span>
        </div>

        {/* Documental badge */}
        <div className="text-center md:text-right">
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#3d3d3d]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff87] animate-pulse" />
            Temporada 25/26 · En rodaje
          </span>
          <p className="text-[10px] text-[#2a2a2a] mt-1">
            © {new Date().getFullYear()} RSH
          </p>
        </div>

      </div>
    </footer>
  );
}
