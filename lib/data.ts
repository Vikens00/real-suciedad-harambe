import jugadoresRaw from "@/data/jugadores.json";
import partidosRaw from "@/data/partidos.json";
import momentosRaw from "@/data/momentos.json";

export interface Jugador {
  id: number;
  nombre: string;
  mote: string;
  posicion: string;
  numero: number;
  foto: string;
  stats: {
    ritmo: number;
    tiro: number;
    pase: number;
    regate: number;
    defensa: number;
    fisico: number;
  };
  goles: number;
  asistencias: number;
  partidos: number;
}

export interface Goleador {
  jugadorId: number;
  minuto: number;
}

export interface Partido {
  id: number;
  fecha: string;
  rival: string;
  golesA: number;
  golesC: number;
  competicion: string;
  jornada?: number;
  fase?: string;
  goleadores: Goleador[];
  nota?: string;
}

export interface Momento {
  id: number;
  temporada: string;
  fecha: string;
  titulo: string;
  descripcion: string;
  tipo: string;
  imagen: string;
  etiquetas: string[];
}

export const jugadores = jugadoresRaw as Jugador[];
export const partidos = partidosRaw as Partido[];
export const momentos = momentosRaw as Momento[];

export function getEstadisticasJugador(jugadorId: number) {
  const goles = partidos
    .flatMap((p) => p.goleadores)
    .filter((g) => g.jugadorId === jugadorId).length;
  return { goles };
}

export function getClasificacion() {
  const ligaPartidos = partidos.filter((p) => p.competicion === "Liga Empresas");
  let stats = {
    PJ: ligaPartidos.length,
    PG: ligaPartidos.filter((p) => p.golesA > p.golesC).length,
    PE: ligaPartidos.filter((p) => p.golesA === p.golesC).length,
    PP: ligaPartidos.filter((p) => p.golesA < p.golesC).length,
    GF: ligaPartidos.reduce((acc, p) => acc + p.golesA, 0),
    GC: ligaPartidos.reduce((acc, p) => acc + p.golesC, 0),
    Pts: 0,
  };
  stats.Pts = stats.PG * 3 + stats.PE;
  return stats;
}

export function getMaximoGoleador(): Jugador & { golesContados: number } {
  const conteo = jugadores.map((j) => ({
    ...j,
    golesContados: partidos
      .flatMap((p) => p.goleadores)
      .filter((g) => g.jugadorId === j.id).length,
  }));
  return conteo.sort((a, b) => b.golesContados - a.golesContados)[0];
}

export function getRacha() {
  const ordenados = [...partidos].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );
  let racha = 0;
  for (const p of ordenados) {
    if (p.golesA > p.golesC) racha++;
    else break;
  }
  return racha;
}
