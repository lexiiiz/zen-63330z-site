import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * By default we use a local placeholder PNG.
 * Replace src with your own image path later.
 */
export default function PlaceholderImage({
  src,
  alt,
  className,
  ratio = '16/9',
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-[18px] session-card',
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className='object-cover'
        priority={false}
      />
    </div>
  );
}
