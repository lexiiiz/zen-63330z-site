import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "blue" | "mint" | "ink" | "ghost";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-pixel border border-slate-300/80 bg-white/80 px-4 py-2 text-sm font-semibold shadow-pixel transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:pixel-focus";

const variants: Record<NonNullable<Props["variant"]>, string> = {
  blue: "bg-cloud text-ink hover:shadow-glowBlue",
  mint: "bg-cloud text-ink hover:shadow-glowMint",
  ink: "bg-ink text-cloud border-ink hover:shadow-[0_0_0_2px_rgba(255,255,255,0.35),0_0_22px_rgba(90,175,255,0.25)]",
  ghost: "bg-transparent text-ink hover:bg-cloud-2",
};

export default function PixelButton({
  href,
  onClick,
  children,
  variant = "blue",
  className,
}: Props) {
  const cls = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
