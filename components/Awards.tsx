import MotionReveal from '@/components/MotionReveal';
import Tag from '@/components/Tag';
import { AWARDS } from '@/lib/content';

export default function Awards() {
  return (
    <div className='grid gap-6 md:grid-cols-2'>
      {AWARDS.map((a, idx) => (
        <MotionReveal key={(a.code ?? a.event) + idx} delay={idx * 0.05}>
          <div className='group relative rounded-[22px] border border-slate-300/80 bg-white/80 p-4 shadow-pixel transition-transform hover:-translate-y-1'>
            <div className='absolute -inset-2 -z-10 rounded-[26px] bg-mint/25 opacity-0 blur-xl transition group-hover:opacity-100' />

            <div className='flex items-start justify-between gap-3'>
              <div className='min-w-0'>
                <div className='font-[var(--font-pixel)] text-[12px] text-ink/70'>
                  {a.season}
                </div>
                <div className='mt-1 text-lg font-extrabold'>{a.award}</div>
                <div className='mt-1 text-sm text-ink/70'>{a.event}</div>
                {a.code ? (
                  <div className='mt-1 text-xs text-ink/50'>
                    Code: <span className='font-mono'>{a.code}</span>
                  </div>
                ) : null}
              </div>

              <Tag text='TROPHY' className='bg-cloud-2 shrink-0' />
            </div>

            {a.qualifiesFor ? (
              <div className='mt-3 rounded-pixel border border-slate-300/80 bg-white/78 p-3 text-xs text-ink/80 shadow-pixelSoft'>
                Qualifies for:{' '}
                <span className='font-semibold'>{a.qualifiesFor}</span>
              </div>
            ) : null}
          </div>
        </MotionReveal>
      ))}
    </div>
  );
}
