import { cn } from '@/lib/utils';

export default function PlaceholderBox({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative grid place-items-center overflow-hidden rounded-pixel border border-slate-300/80 bg-white/75 shadow-pixel',
        className,
      )}
    >
      <div className='absolute inset-0 bg-pixel-grid opacity-70' />
      <div className='absolute inset-0 scanlines opacity-20' />
      <div className='absolute inset-0'>
        <div className='scanbar' />
      </div>
      <div className='relative px-3 text-center'>
        <div className='font-[var(--font-pixel)] text-[11px] leading-relaxed'>
          {label}
        </div>
      </div>
    </div>
  );
}
