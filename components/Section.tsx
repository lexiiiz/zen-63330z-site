import MotionReveal from "@/components/MotionReveal";

export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 sm:py-16 relative">

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <MotionReveal>
          <div className="mb-8">
            <div className="font-[var(--font-pixel)] text-[10px] tracking-wider text-ink/70">
              {eyebrow}
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-3 max-w-2xl text-base text-ink/70">
                {subtitle}
              </p>
            ) : null}
          </div>
        </MotionReveal>
        {children}
      </div>
    </section>
  );
}
