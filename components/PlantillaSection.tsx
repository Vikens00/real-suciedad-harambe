import SectionAnchor from "./SectionAnchor";
import ImageWithFallback from "./ImageWithFallback";
import { jugadores, partidos, type Jugador } from "@/lib/data";

const STAT_LABELS: Record<string, string> = {
  ritmo: "RIT",
  tiro: "TIR",
  pase: "PAS",
  regate: "REG",
  defensa: "DEF",
  fisico: "FIS",
};

const POSICION_COLOR: Record<string, string> = {
  PT:  "text-[#b4ff00]",
  DFC: "text-[#00ff87]",
  EXT: "text-[#39ff14]",
  MED: "text-[#ccff00]",
  DC:  "text-[#00ff87]",
};

function getRating(stats: Jugador["stats"]): number {
  const vals = Object.values(stats);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

function getGolesContados(jugadorId: number): number {
  return partidos.flatMap((p) => p.goleadores).filter((g) => g.jugadorId === jugadorId).length;
}

function FifaCard({ j }: { j: Jugador }) {
  const rating = getRating(j.stats);
  const golesReal = getGolesContados(j.id);
  const posColor = POSICION_COLOR[j.posicion] ?? "text-[#00ff87]";

  return (
    <div className="group relative w-[200px] select-none cursor-default">
      {/* Card body */}
      <div className="relative bg-[#111] border border-[#2a2a2a] group-hover:border-[#00ff87]/40 transition-all duration-300 overflow-hidden"
           style={{ aspectRatio: "200/280" }}>

        {/* Top band */}
        <div className="absolute top-0 left-0 right-0 h-[90px] bg-gradient-to-b from-[#1a1a1a] to-transparent" />

        {/* Rating + pos — top left */}
        <div className="absolute top-3 left-3 z-10 leading-none">
          <p className="text-3xl font-black text-[#f9f9f9] leading-none"
             style={{ textShadow: "0 0 16px rgba(0,255,135,0.35)" }}>
            {rating}
          </p>
          <p className={`text-[10px] font-bold tracking-widest mt-0.5 ${posColor}`}>{j.posicion}</p>
        </div>

        {/* Number — top right */}
        <div className="absolute top-3 right-3 z-10">
          <p className="text-[11px] font-bold text-[#3d3d3d]">#{j.numero}</p>
        </div>

        {/* Player image */}
        <div className="relative w-full h-[140px] overflow-hidden">
          <ImageWithFallback
            src={j.foto}
            fallbackSrc="/jugadores/placeholder.svg"
            alt={j.nombre}
            fill
            className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          {/* Gradient overlay bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#111] to-transparent" />
        </div>

        {/* Name area */}
        <div className="px-3 pb-1 pt-0">
          <p className="text-xs font-black tracking-widest uppercase text-[#e8e8e8] truncate leading-tight">
            {j.nombre.split(" ")[0]} <span className="text-[#f9f9f9] font-black">{j.nombre.split(" ").slice(1).join(" ")}</span>
          </p>
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#3d3d3d] mt-0.5">{j.mote}</p>
        </div>

        {/* Divider */}
        <div className="mx-3 h-px bg-[#1a1a1a] group-hover:bg-[#00ff87]/20 transition-colors" />

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-px px-3 pt-2 pb-3">
          {Object.entries(j.stats).map(([key, val]) => (
            <div key={key} className="text-center">
              <p className="text-[13px] font-black text-[#e8e8e8] leading-none">{val}</p>
              <p className="text-[8px] tracking-wider text-[#3d3d3d] mt-0.5">{STAT_LABELS[key]}</p>
            </div>
          ))}
        </div>

        {/* Bottom strip: G / A / PJ */}
        <div className="absolute bottom-0 left-0 right-0 flex border-t border-[#1a1a1a] bg-[#0d0d0d]">
          {[
            { label: "G", value: golesReal },
            { label: "A", value: j.asistencias },
            { label: "PJ", value: j.partidos },
          ].map((s) => (
            <div key={s.label} className="flex-1 text-center py-1.5">
              <p className="text-[11px] font-bold text-[#00ff87] leading-none">{s.value}</p>
              <p className="text-[8px] tracking-wider text-[#2a2a2a]">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Neon glow on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
             style={{ boxShadow: "inset 0 0 0 1px rgba(0,255,135,0.2), 0 0 24px rgba(0,255,135,0.08)" }} />
      </div>
    </div>
  );
}

export default function PlantillaSection() {
  const porteros = jugadores.filter((j) => j.posicion === "PT");
  const defensas = jugadores.filter((j) => ["DFC", "LAT"].includes(j.posicion));
  const medios   = jugadores.filter((j) => ["MED", "MC", "MCO"].includes(j.posicion));
  const delanteros = jugadores.filter((j) => ["DC", "EXT", "SD"].includes(j.posicion));

  const grupos = [
    { label: "Porteros", jugadores: porteros },
    { label: "Defensas", jugadores: defensas },
    { label: "Centrocampistas", jugadores: medios },
    { label: "Delanteros", jugadores: delanteros },
  ].filter((g) => g.jugadores.length > 0);

  return (
    <section className="border-t border-[#1a1a1a] py-24">
      <SectionAnchor id="plantilla" />
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#00ff87] font-medium">Plantilla</span>
          <div className="h-px flex-1 bg-[#1a1a1a]" />
        </div>
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#f9f9f9]">Los elegidos.</h2>
          <p className="text-[#6b6b6b] text-sm mt-2">
            Siete hombres. Stats reales, egos inventados. Datos actualizados desde{" "}
            <code className="text-[#3d3d3d] text-xs">partidos.json</code>.
          </p>
        </div>

        {/* Cards por grupo */}
        <div className="space-y-14">
          {grupos.map((grupo) => (
            <div key={grupo.label}>
              <p className="text-[9px] tracking-[0.4em] uppercase text-[#3d3d3d] font-medium mb-6">
                {grupo.label}
              </p>
              <div className="flex flex-wrap gap-5">
                {grupo.jugadores.map((j) => (
                  <FifaCard key={j.id} j={j} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Leyenda stats */}
        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-1">
          {Object.entries(STAT_LABELS).map(([full, short]) => (
            <span key={short} className="text-[9px] tracking-widest text-[#2a2a2a] uppercase">
              <span className="text-[#3d3d3d]">{short}</span> = {full}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
