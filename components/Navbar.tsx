"use client";

import { useEffect, useState } from "react";
import { NAV, TEAM } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import PixelButton from "@/components/PixelButton";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-ink/10 backdrop-blur",
        scrolled ? "bg-cloud/85" : "bg-cloud/60"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="grid h-10 w-10 place-items-center rounded-pixel session-card group-hover:shadow-glowBlue transition-shadow">
              <span className="font-[var(--font-pixel)] text-[10px]">{TEAM.teamNumber}</span>
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight">{TEAM.teamName}</div>
              <div className="text-xs text-ink/60">{TEAM.subtitle}</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="px-3 py-2 text-sm font-semibold text-ink/70 hover:text-ink rounded-pixel hover:bg-cloud-2"
              >
                {n.label}
              </a>
            ))}
            <PixelButton
              href="#videos"
              variant="mint"
              className="ml-2"
            >
              Watch
            </PixelButton>
          </nav>

          <button
            className="md:hidden rounded-pixel border border-slate-300/80 bg-white/80 px-3 py-2 shadow-pixel"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {open ? (
          <div className="md:hidden pb-4">
            <div className="grid gap-2">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-pixel border border-slate-300/70 bg-white/72 px-4 py-3 text-sm font-semibold shadow-pixelSoft hover:shadow-glowBlue"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
