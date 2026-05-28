import SectionAnchor from "./SectionAnchor";
import { jugadores, partidos } from "@/lib/data";

/* ── helpers ─────────────────────────────────────────────────────────────── */

function calcLiga() {
  const liga = partidos.filter((p) => p.competicion === "Liga Empresas");
  const PG = liga.filter((p) => p.golesA > p.golesC).length;
  const PE = liga.filter((p) => p.golesA === p.golesC).length;
  const PP = liga.filter((p) => p.golesA < p.golesC).length;
  const GF = liga.reduce((s, p) => s + p.golesA, 0);
  const GC = liga.reduce((s, p) => s + p.golesC, 0);
  return { PJ: liga.length, PG, PE, PP, GF, GC, DG: GF - GC, Pts: PG * 3 + PE };
}

function calcChampions() {
  const ch = partidos.filter((p) => p.competicion === "Champions Regional");
  const PG = ch.filter((p) => p.golesA > p.golesC).length;
  const PE = ch.filter((p) => p.golesA === p.golesC).length;
  const PP = ch.filter((p) => p.golesA < p.golesC).length;
  const GF = ch.reduce((s, p) => s + p.golesA, 0);
  const GC = ch.reduce((s, p) => s + p.golesC, 0);
  return { PJ: ch.length, PG, PE, PP, GF, GC, DG: GF - GC, Pts: PG * 3 + PE };
}

function getGoleadores() {
  const conteo: Record<number, number> = {};
  partidos.forEach((p) =>
    p.goleadores.forEach((g) => {
      conteo[g.jugadorId] = (conteo[g.jugadorId] ?? 0) + 1;
    })
  );
  return jugadores
    .map((j) => ({ ...j, golesContados: conteo[j.id] ?? 0 }))
    .filter((j) => j.golesContados > 0)
    .sort((a, b) => b.golesContados - a.golesContados);
}

function getRacha(): number {
  const ordenados = [...partidos].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );
  let r = 0;
  for (const p of ordenados) {
    if (p.golesA > p.golesC) r++;
    else break;
  }
  return r;
}

function getUltimos5() {
  return [...partidos]
    .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
    .slice(0, 5);
}

function resultadoTag(p: { golesA: number; golesC: number }) {
  if (p.golesA > p.golesC) return { label: "V", color: "text-[#00ff87] border-[#00ff87]/30 bg-[#00ff87]/5" };
  if (p.golesA === p.golesC) return { label: "E", color: "text-[#ccff00] border-[#ccff00]/30 bg-[#ccff00]/5" };
  return { label: "D", color: "text-[#ff4d4d] border-[#ff4d4d]/30 bg-[#ff4d4d]/5" };
}

/* ── sub-components ──────────────────────────────────────────────────────── */

function StatBox({ label, value, accent = false }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className="bg-[#111] border border-[#1a1a1a] px-5 py-4 text-center">
      <p
        className={`text-3xl font-black leading-none ${accent ? "text-[#00ff87]" : "text-[#e8e8e8]"}`}
        style={accent ? { textShadow: "0 0 20px rgba(0,255,135,0.3)" } : undefined}
      >
        {value}
      </p>
      <p className="text-[9px] tracking-widest uppercase text-[#2a2a2a] mt-1.5">{label}</p>
    </div>
  );
}

function TablaComp({ titulo, stats }: { titulo: string; stats: ReturnType<typeof calcLiga> }) {
  const cols = ["PJ", "PG", "PE", "PP", "GF", "GC", "DG", "Pts"] as const;
  return (
    <div>
      <p className="text-[9px] tracking-[0.4em] uppercase text-[#3d3d3d] mb-3">{titulo}</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#1a1a1a]">
              <th className="text-left py-2 pr-4 text-[9px] tracking-widest uppercase text-[#3d3d3d] font-medium whitespace-nowrap">
                Equipo
              </th>
              {cols.map((c) => (
                <th
                  key={c}
                  className={`text-center py-2 px-2 text-[9px] tracking-widest uppercase font-medium whitespace-nowrap ${
                    c === "Pts" ? "text-[#00ff87]" : "text-[#3d3d3d]"
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#1a1a1a]/50">
              <td className="py-3 pr-4 text-xs font-bold text-[#e8e8e8] whitespace-nowrap">
                Real Suciedad Harambe
              </td>
              {cols.map((c) => (
                <td
                  key={c}
                  className={`text-center py-3 px-2 text-sm font-bold whitespace-nowrap ${
                    c === "Pts"
                      ? "text-[#00ff87]"
                      : c === "DG"
                      ? stats[c] >= 0
                        ? "text-[#e8e8e8]"
                        : "text-[#ff4d4d]"
                      : "text-[#a8a8a8]"
                  }`}
                >
                  {c === "DG" && stats[c] > 0 ? `+${stats[c]}` : stats[c]}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── main component ──────────────────────────────────────────────────────── */

export default function EstadisticasSection() {
  const liga = calcLiga();
  const champions = calcChampions();
  const goleadores = getGoleadores();
  const racha = getRacha();
  const ultimos5 = getUltimos5();
  const totalGoles = partidos.reduce((s, p) => s + p.golesA, 0);
  const prom = (totalGoles / partidos.length).toFixed(1);

  return (
    <section className="border-t border-[#1a1a1a] py-24">
      <SectionAnchor id="estadisticas" />
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#00ff87] font-medium">Estadísticas</span>
          <div className="h-px flex-1 bg-[#1a1a1a]" />
        </div>
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#f9f9f9]">Los números.</h2>
          <p className="text-[#6b6b6b] text-sm mt-2">
            Calculado en tiempo real desde{" "}
            <code className="text-[#3d3d3d] text-xs">partidos.json</code>. Edita el JSON y esto se actualiza solo.
          </p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1a1a1a] mb-12">
          <StatBox label="Goles marcados" value={totalGoles} accent />
          <StatBox label="Goles por partido" value={prom} accent />
          <StatBox label="Partidos jugados" value={partidos.length} />
          <StatBox label={racha > 0 ? `Racha actual (V)` : "Racha actual"} value={racha > 0 ? `${racha}V` : "—"} accent={racha > 0} />
        </div>

        {/* Tablas */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-[#111] border border-[#1a1a1a] p-6">
            <TablaComp titulo="Liga Empresas" stats={liga} />
          </div>
          <div className="bg-[#111] border border-[#1a1a1a] p-6">
            <TablaComp titulo="Champions Regional" stats={champions} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Máximos goleadores */}
          <div className="bg-[#111] border border-[#1a1a1a] p-6">
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#3d3d3d] mb-5">Tabla de goleadores</p>
            <div className="space-y-1">
              {goleadores.map((j, i) => (
                <div key={j.id} className="flex items-center gap-4 py-2 border-b border-[#1a1a1a]/50 last:border-0">
                  <span
                    className={`text-xs font-bold w-5 text-center shrink-0 ${
                      i === 0 ? "text-[#00ff87]" : "text-[#2a2a2a]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#e8e8e8] truncate">{j.nombre}</p>
                    <p className="text-[9px] text-[#3d3d3d] tracking-wider">{j.mote} · {j.posicion}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <p
                        className={`text-lg font-black leading-none ${
                          i === 0 ? "text-[#00ff87]" : "text-[#a8a8a8]"
                        }`}
                        style={i === 0 ? { textShadow: "0 0 12px rgba(0,255,135,0.4)" } : undefined}
                      >
                        {j.golesContados}
                      </p>
                      <p className="text-[8px] tracking-widest text-[#2a2a2a] uppercase">goles</p>
                    </div>
                    {/* Mini bar */}
                    <div className="w-16 h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#00ff87] rounded-full"
                        style={{ width: `${(j.golesContados / goleadores[0].golesContados) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Últimos resultados */}
          <div className="bg-[#111] border border-[#1a1a1a] p-6">
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#3d3d3d] mb-5">Últimos 5 partidos</p>
            <div className="space-y-2">
              {ultimos5.map((p) => {
                const tag = resultadoTag(p);
                return (
                  <div key={p.id} className="flex items-center gap-3 py-2 border-b border-[#1a1a1a]/50 last:border-0">
                    <span
                      className={`text-[10px] font-black w-6 h-6 flex items-center justify-center border shrink-0 ${tag.color}`}
                    >
                      {tag.label}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#e8e8e8] truncate">vs {p.rival}</p>
                      <p className="text-[9px] text-[#3d3d3d]">
                        {new Date(p.fecha).toLocaleDateString("es-ES", { day: "2-digit", month: "short" })} ·{" "}
                        {p.competicion === "Champions Regional" ? "Champions" : "Liga"}
                      </p>
                    </div>
                    <span className="text-sm font-black text-[#e8e8e8] shrink-0">
                      {p.golesA}–{p.golesC}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
