import { AWARDS } from '@/lib/content';
import MotionReveal from '@/components/MotionReveal';
import { Trophy, BadgeCheck } from 'lucide-react';

export default function AwardsGrid() {
  return (
    <div className='grid gap-4 sm:grid-cols-2 auto-rows-fr'>
      {AWARDS.map((a, idx) => (
        <MotionReveal key={`${a.code ?? 'award'}-${idx}`} delay={0.03 * idx}>
          <div className='h-full rounded-[20px] session-card p-5 flex flex-col'>
            <div className='flex items-start gap-3'>
              <div className='grid h-10 w-10 place-items-center rounded-xl session-card-soft'>
                <Trophy size={18} />
              </div>

              <div className='min-w-0'>
                <div className='text-sm font-extrabold tracking-tight'>
                  {a.award}
                </div>

                <div className='mt-1 text-xs text-ink/60'>
                  {a.season} · {a.event}
                  {a.code ? (
                    <>
                      {' '}
                      · <span className='font-mono'>{a.code}</span>
                    </>
                  ) : null}
                </div>

                {a.qualifiesFor ? (
                  <div className='mt-2 inline-flex items-center gap-2 rounded-xl session-card-soft px-2 py-1 text-xs'>
                    <BadgeCheck size={14} />
                    <span className='text-ink/80'>
                      Qualifies for:{' '}
                      <span className='font-semibold'>{a.qualifiesFor}</span>
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </MotionReveal>
      ))}
    </div>
  );
}
