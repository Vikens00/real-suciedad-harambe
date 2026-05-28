import Image from "next/image";
import SectionAnchor from "./SectionAnchor";

const historia = [
  {
    icon: "🦍",
    titulo: "El origen",
    texto:
      "Esto empezó con siete amigos, un grupo de WhatsApp y la necesidad urgente de hacer algo los domingos que no implicara sofá. Nadie sabía jugar bien. Eso nunca fue un obstáculo.",
  },
  {
    icon: "⚡",
    titulo: "El nombre",
    texto:
      "Real Suciedad Harambe no se eligió. Se impuso. Como esas cosas que suenan ridículas hasta que las llevas en el pecho en un partido de liga y ganas 5-0.",
  },
  {
    icon: "🎬",
    titulo: "El documental",
    texto:
      "Esta temporada lo grabamos todo. No porque seamos importantes, sino porque lo que pasa en este equipo merece quedar registrado. O por lo menos hacernos reír dentro de diez años.",
  },
  {
    icon: "🏆",
    titulo: "La Champions",
    texto:
      "Campeones de liga en la primera temporada. Ahora jugamos una Champions Regional. No sabemos cómo llegamos hasta aquí, pero aquí estamos.",
  },
];

export default function HomeSection() {
  return (
    <section className="relative overflow-hidden">
      <SectionAnchor id="home" />

      {/* Hero */}
      <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-24">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#00ff87 1px, transparent 1px), linear-gradient(90deg, #00ff87 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00ff87]/[0.04] blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center gap-8 max-w-3xl">
          {/* Logo */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-[#00ff87]/10 blur-2xl scale-110 group-hover:bg-[#00ff87]/20 transition-all duration-500" />
            <div className="relative w-36 h-36 rounded-full overflow-hidden ring-2 ring-[#555] group-hover:ring-[#00ff87] transition-all duration-500 bg-white">
              <Image
                src="/logo.jpeg"
                alt="Real Suciedad Harambe"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-[#00ff87] font-medium mb-3">
              Fútbol 7 Amateur · Est. 2024
            </p>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-none">
              REAL{" "}
              <span className="text-[#00ff87]" style={{ textShadow: "0 0 30px rgba(0,255,135,0.4)" }}>
                SUCIEDAD
              </span>
              <br />
              HARAMBE
            </h1>
            <p className="mt-5 text-[#bbb] text-lg font-light max-w-xl mx-auto leading-relaxed">
              No somos los mejores. Somos los más nuestros.
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            <a
              href="#plantilla"
              className="px-6 py-2.5 bg-[#00ff87] text-black text-sm font-bold tracking-widest uppercase hover:bg-[#00cc6a] transition-colors duration-200"
            >
              La plantilla
            </a>
            <a
              href="#documental"
              className="px-6 py-2.5 border border-[#555] text-sm font-medium tracking-widest uppercase text-[#bbb] hover:border-[#00ff87] hover:text-[#00ff87] transition-all duration-200"
            >
              El documental
            </a>
          </div>

          {/* Sponsor line */}
          <p className="text-[11px] tracking-widest uppercase text-[#555] mt-2">
            Patrocinado por{" "}
            <a
              href="https://zzenlabs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#888] hover:text-[#00ff87] transition-colors font-semibold"
            >
              Zzen Labs
            </a>
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#444]">
          <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#444] to-transparent" />
        </div>
      </div>

      {/* Historia */}
      <div className="max-w-6xl mx-auto px-4 pb-24">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#00ff87] font-medium">Historia</span>
          <div className="h-px flex-1 bg-[#333]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {historia.map((item) => (
            <div
              key={item.titulo}
              className="group p-6 border border-[#333] hover:border-[#00ff87]/50 bg-[#111] transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5 shrink-0">{item.icon}</span>
                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-2 group-hover:text-[#00ff87] transition-colors">
                    {item.titulo}
                  </h3>
                  <p className="text-sm text-[#999] leading-relaxed">{item.texto}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick stats strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-[#333]">
          {[
            { label: "Temporadas", value: "2" },
            { label: "Títulos", value: "1" },
            { label: "Jugadores", value: "7" },
            { label: "En rodaje", value: "Sí" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#0a0a0a] px-6 py-5 text-center">
              <p
                className="text-3xl font-black text-[#00ff87]"
                style={{ textShadow: "0 0 20px rgba(0,255,135,0.3)" }}
              >
                {stat.value}
              </p>
              <p className="text-[10px] tracking-widest uppercase text-[#777] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Zzen Labs sponsor block */}
        <div className="mt-12 border border-[#333] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#555] mb-1">Patrocinador oficial</p>
            <p className="text-xl font-bold text-white">Zzen Labs</p>
            <p className="text-sm text-[#888] mt-1 max-w-xs">
              Nootrópicos para el rendimiento mental. Porque el cerebro también necesita entrenar.
            </p>
          </div>
          <a
            href="https://zzenlabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2 border border-[#444] text-[11px] tracking-widest uppercase text-[#aaa] hover:border-[#00ff87] hover:text-[#00ff87] transition-all duration-200"
          >
            zzenlabs.com →
          </a>
        </div>
      </div>
    </section>
  );
}
