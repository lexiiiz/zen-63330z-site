import { cn } from "@/lib/utils";

export default function Tag({ text, className }: { text: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-ink/20 bg-cloud-2 px-3 py-1 text-[11px] font-medium text-ink/80 shadow-[0_0_0_1px_rgba(255,255,255,0.8)_inset]",
        className
      )}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-sm bg-mint-2 shadow-pixelSoft" />
      {text}
    </span>
  );
}
