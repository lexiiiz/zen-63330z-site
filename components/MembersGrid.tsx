import { MEMBERS } from "@/lib/content";
import MotionReveal from "@/components/MotionReveal";
import PlaceholderImage from "@/components/PlaceholderImage";
import Tag from "@/components/Tag";

export default function MembersGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
      {MEMBERS.map((m, idx) => (
        <MotionReveal key={m.name + idx} delay={0.03 * idx}>
          <div className="group h-full overflow-hidden rounded-[20px] session-card flex flex-col">
            <div className="p-4 flex h-full flex-col">
              <PlaceholderImage
                src={m.image}
                alt={m.name}
                ratio="1/1"
                label="Replace avatar"
                className="mb-4 transition-shadow group-hover:shadow-glowBlue"
              />

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-base font-extrabold tracking-tight">
                    {m.name}
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink/70">
                    {m.grade && (
                      <span className="rounded-full border border-ink/20 bg-white/60 px-2 py-0.5">
                        {m.grade}
                      </span>
                    )}
                    {m.experience && (
                      <span className="rounded-full border border-ink/20 bg-white/60 px-2 py-0.5">
                        Experience: {m.experience}
                      </span>
                    )}
                  </div>

                  <div className="mt-2 text-sm text-ink/70">
                    <span className="font-semibold text-ink">Roles:</span>{" "}
                    {m.roles.join(", ")}
                  </div>
                </div>

                <div className="shrink-0 font-[var(--font-pixel)] text-[10px] text-ink/60">
                  63330Z
                </div>
              </div>

              <p className="mt-3 text-sm text-ink/70" style={{ display: "-webkit-box", WebkitLineClamp: 8, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{m.bio}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {m.tags.map((t) => (
                  <Tag key={t} text={t} />
                ))}
              </div>
            </div>

            <div className="mt-auto h-2 bg-gradient-to-r from-baby/40 via-white to-mint/40" />
          </div>
        </MotionReveal>
      ))}
    </div>
  );
}
