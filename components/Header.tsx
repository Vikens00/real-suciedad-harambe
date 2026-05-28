"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#plantilla", label: "Plantilla" },
  { href: "#estadisticas", label: "Stats" },
  { href: "#documental", label: "Documental" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">

        {/* Logo + name */}
        <Link href="#home" className="flex items-center gap-3 group shrink-0" onClick={() => setOpen(false)}>
          <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-[#2a2a2a] group-hover:ring-[#00ff87] transition-all duration-300">
            <Image
              src="/logo.svg"
              alt="Real Suciedad Harambe"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="font-bold text-sm tracking-widest uppercase text-[#e8e8e8] group-hover:text-[#00ff87] transition-colors duration-300">
            RSH
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-medium tracking-widest uppercase text-[#6b6b6b] hover:text-[#00ff87] transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Sponsor — right side */}
        <a
          href="https://zzenlabs.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 text-[10px] tracking-widest uppercase text-[#3d3d3d] hover:text-[#6b6b6b] transition-colors duration-200 shrink-0"
          title="Patrocinador oficial"
        >
          <span className="text-[#2a2a2a]">by</span>
          <span className="font-bold text-[#6b6b6b] hover:text-[#00ff87] transition-colors">Zzen Labs</span>
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-[#e8e8e8] transition-all duration-200 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#e8e8e8] transition-all duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#e8e8e8] transition-all duration-200 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#1a1a1a] bg-[#0a0a0a] px-4 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium tracking-widest uppercase text-[#6b6b6b] hover:text-[#00ff87] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <span className="text-[10px] uppercase tracking-widest text-[#2a2a2a] pt-2 border-t border-[#1a1a1a]">
            Patrocinado por <span className="text-[#3d3d3d]">Zzen Labs</span>
          </span>
        </div>
      )}
    </header>
  );
}
