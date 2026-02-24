import MotionReveal from '@/components/MotionReveal';
import PixelButton from '@/components/PixelButton';
import { VIDEOS } from '@/lib/content';
import { ExternalLink, PlayCircle } from 'lucide-react';

export default function VideoGallery() {
  const [a, b] = VIDEOS.featuredVideoIds;
  return (
    <div className='grid gap-4'>
      <MotionReveal>
        <div className='rounded-pixel session-card p-5'>
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <div>
              <div className='text-base font-extrabold'>{VIDEOS.title}</div>
              <p className='mt-1 text-sm text-ink/70'>{VIDEOS.description}</p>
            </div>
            <PixelButton
              href={VIDEOS.channelUrl}
              variant='mint'
              className='whitespace-nowrap'
            >
              <ExternalLink size={18} /> Channel
            </PixelButton>
          </div>
        </div>
      </MotionReveal>

      <div className='grid gap-4 lg:grid-cols-2'>
        <VideoCard title='280pts driver route' videoId={a} />
        <VideoCard title='Robot reveal' videoId={b} />
      </div>
    </div>
  );
}

function VideoCard({ title, videoId }: { title: string; videoId: string }) {
  return (
    <MotionReveal>
      <div className='rounded-pixel session-card overflow-hidden'>
        <div className='p-4'>
          <div className='font-[var(--font-pixel)] text-[10px] tracking-wider text-ink/70'>
            {title}
          </div>
          <div
            className='mt-3 relative overflow-hidden rounded-pixel border border-slate-300/80 bg-white/80 shadow-[0_8px_22px_rgba(11,18,32,0.05)]'
            style={{ aspectRatio: '16/9' }}
          >
            <iframe
              className='absolute inset-0 h-full w-full'
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              title={title}
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              allowFullScreen
            />
          </div>
          <div className='mt-3 text-xs text-ink/55'>
            YouTube · <span className='font-mono'>@BiggyTippy</span>
          </div>
        </div>
        <div className='h-2 bg-gradient-to-r from-baby/60 via-cloud to-mint/60' />
      </div>
    </MotionReveal>
  );
}
