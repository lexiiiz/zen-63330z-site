import Image from "next/image";
import MotionReveal from "@/components/MotionReveal";
import Tag from "@/components/Tag";
import { MEMBERS } from "@/lib/content";

export default function TeamGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {MEMBERS.map((m, idx) => (
        <MotionReveal key={m.name + idx} delay={idx * 0.06}>
          <div className="group relative rounded-[22px] session-card transition-transform hover:-translate-y-1">
            <div className="absolute -inset-2 -z-10 rounded-[26px] bg-baby/20 opacity-0 blur-xl transition group-hover:opacity-100" />

            <div className="p-4">
              <div className="relative overflow-hidden rounded-[18px] border border-slate-300/80 bg-white/78 shadow-pixelSoft">
                <div className="absolute inset-0 bg-pixel-grid opacity-30" />
                <Image
                  src={m.image}
                  alt={m.name}
                  width={560}
                  height={420}
                  className="relative h-44 w-full object-cover"
                />
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-[var(--font-pixel)] text-[12px]">{m.name}</div>
                  <div className="text-xs font-semibold text-ink/70">{m.roles.join(", ")}</div>
                </div>
                <p className="mt-2 text-sm text-ink/75">{m.bio}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <Tag key={t} text={t} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      ))}
    </div>
  );
}
