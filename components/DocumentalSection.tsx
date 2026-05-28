import SectionAnchor from "./SectionAnchor";
import ImageWithFallback from "./ImageWithFallback";
import { momentos, type Momento } from "@/lib/data";

const TIPO_CONFIG: Record<string, { label: string; color: string; dot: string }> = {
  hito:       { label: "Hito",       color: "text-[#00ff87]  border-[#00ff87]/30",  dot: "bg-[#00ff87]" },
  victoria:   { label: "Victoria",   color: "text-[#b4ff00]  border-[#b4ff00]/30",  dot: "bg-[#b4ff00]" },
  titulo:     { label: "Título",     color: "text-[#ccff00]  border-[#ccff00]/30",  dot: "bg-[#ccff00]" },
  record:     { label: "Récord",     color: "text-[#39ff14]  border-[#39ff14]/30",  dot: "bg-[#39ff14]" },
  documental: { label: "Documental", color: "text-[#a8a8a8]  border-[#a8a8a8]/30",  dot: "bg-[#a8a8a8]" },
  partido:    { label: "Partido",    color: "text-[#6b6b6b]  border-[#6b6b6b]/30",  dot: "bg-[#6b6b6b]" },
};

function MomentoCard({ m, reverse }: { m: Momento; reverse: boolean }) {
  const cfg = TIPO_CONFIG[m.tipo] ?? TIPO_CONFIG.partido;
  const fecha = new Date(m.fecha).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className={`group flex gap-6 md:gap-10 items-start ${reverse ? "md:flex-row-reverse" : ""}`}>
      {/* Image */}
      <div className="relative w-40 md:w-52 shrink-0 aspect-[4/3] overflow-hidden bg-[#111] border border-[#1a1a1a] group-hover:border-[#00ff87]/30 transition-colors duration-300">
        <ImageWithFallback
          src={m.imagen}
          fallbackSrc="/momentos/placeholder.svg"
          alt={m.titulo}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#0a0a0a]/60" />
      </div>

      {/* Content */}
      <div className="flex-1 py-1">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[9px] font-bold tracking-widest uppercase border px-2 py-0.5 ${cfg.color}`}>
            {cfg.label}
          </span>
          <span className="text-[9px] text-[#2a2a2a] tracking-wider">{fecha}</span>
        </div>
        <h3 className="text-base md:text-lg font-black tracking-tight text-[#e8e8e8] leading-tight mb-2 group-hover:text-[#f9f9f9] transition-colors">
          {m.titulo}
        </h3>
        <p className="text-sm text-[#6b6b6b] leading-relaxed">{m.descripcion}</p>
        {m.etiquetas.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {m.etiquetas.map((tag) => (
              <span key={tag} className="text-[8px] tracking-widest uppercase text-[#2a2a2a] border border-[#1a1a1a] px-2 py-0.5">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function DocumentalSection() {
  const temporadas = [...new Set(momentos.map((m) => m.temporada))].sort();

  return (
    <section className="border-t border-[#1a1a1a] py-24">
      <SectionAnchor id="documental" />
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#00ff87] font-medium">Documental</span>
          <div className="h-px flex-1 bg-[#1a1a1a]" />
          <span className="text-[9px] tracking-widest uppercase text-[#2a2a2a] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff87] animate-pulse" />
            En rodaje
          </span>
        </div>
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#f9f9f9]">La historia.</h2>
          <p className="text-[#6b6b6b] text-sm mt-2 max-w-lg">
            Cada hito, cada gol raro, cada derrota con excusas. Grabado, ordenado y aquí para siempre.
          </p>
        </div>

        {/* Timeline por temporada */}
        <div className="space-y-20">
          {temporadas.map((temp) => {
            const items = momentos
              .filter((m) => m.temporada === temp)
              .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());

            return (
              <div key={temp}>
                {/* Season label */}
                <div className="flex items-center gap-4 mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#00ff87]"
                         style={{ boxShadow: "0 0 8px rgba(0,255,135,0.6)" }} />
                    <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#e8e8e8]">
                      Temporada {temp}
                    </p>
                  </div>
                  <div className="h-px flex-1 bg-[#1a1a1a]" />
                  <span className="text-[9px] text-[#2a2a2a] tracking-wider shrink-0">
                    {items.length} {items.length === 1 ? "momento" : "momentos"}
                  </span>
                </div>

                {/* Timeline vertical line + items */}
                <div className="relative">
                  {/* Vertical line */}
                  <div className="absolute left-3 top-2 bottom-2 w-px bg-[#1a1a1a] hidden md:block" />

                  <div className="space-y-10">
                    {items.map((m, i) => {
                      const cfg = TIPO_CONFIG[m.tipo] ?? TIPO_CONFIG.partido;
                      return (
                        <div key={m.id} className="md:pl-10 relative">
                          {/* Timeline dot */}
                          <div className={`absolute left-0 top-4 w-2.5 h-2.5 rounded-full hidden md:block shrink-0 ring-2 ring-[#0a0a0a] ${cfg.dot}`}
                               style={m.tipo === "titulo" ? { boxShadow: "0 0 10px rgba(204,255,0,0.5)" } : undefined} />
                          <MomentoCard m={m} reverse={i % 2 !== 0} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA — el documental sigue */}
        <div className="mt-20 border border-[#1a1a1a] p-8 text-center">
          <span className="inline-flex items-center gap-2 text-[9px] uppercase tracking-widest text-[#3d3d3d] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff87] animate-pulse" />
            Temporada 25/26 · Capítulos pendientes
          </span>
          <p className="text-2xl font-black text-[#e8e8e8] mb-2">El documental sigue.</p>
          <p className="text-sm text-[#3d3d3d] max-w-sm mx-auto">
            Cada partido añade un capítulo. Edita <code className="text-[#2a2a2a]">momentos.json</code> y aparece aquí automáticamente.
          </p>
        </div>

      </div>
    </section>
  );
}
