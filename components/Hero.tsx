import { TEAM } from '@/lib/content';
import MotionReveal from '@/components/MotionReveal';
import PixelButton from '@/components/PixelButton';
import Tag from '@/components/Tag';
import { Sparkles, Trophy, Wrench, Youtube } from 'lucide-react';

export default function Hero() {
  return (
    <section className='relative overflow-hidden border-b border-ink/10'>
      <div className='absolute inset-0 bg-pixel-grid opacity-50' />
      <div className='absolute inset-0 scanlines opacity-20' />
      <div className='scanbar' />

      <div className='mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20'>
        <MotionReveal>
          <div className='inline-flex items-center gap-2 rounded-pixel border border-slate-300/80 bg-white/80 px-4 py-2 shadow-pixel'>
            <Sparkles size={16} />
            <span className='font-[var(--font-pixel)] text-[10px] tracking-wider'>
              {TEAM.teamNumber} · {TEAM.teamName}
            </span>
          </div>
        </MotionReveal>

        <div className='mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]'>
          <MotionReveal delay={0.05}>
            <div>
              <h1 className='text-4xl sm:text-5xl font-extrabold tracking-tight'>
                VEX IQ Team: 63330Z{' '}
                <span className='text-ink'>{TEAM.teamName}</span>.
              </h1>
              <div className='mt-5 max-w-xl space-y-3 text-base sm:text-lg text-ink/70'>
                <p>
                  <span className='font-semibold'>{TEAM.tagline}</span>
                </p>

                <p>
                  We are Team 63330Z ZEN from New York. This is our third year
                  in VEX IQ.
                </p>

                <p>
                  In Full Volume and Rapid Relay, we got New York State Teamwork
                  1st and qualified for Worlds both times. In Rapid Relay
                  Worlds, our division average score was Top 5.
                </p>

                <p className='font-medium text-ink/85'>
                  We stay focused, move fast, and go all in.
                </p>
              </div>

              <div className='mt-6 flex flex-wrap gap-2'>
                <Tag text={TEAM.season} />
                <Tag
                  text='New York / FS Education'
                  className='[&>span]:bg-baby-2'
                />
                <Tag
                  text='Main focus (Driver / Skills / Notebook)'
                  className='[&>span]:bg-mint-3'
                />
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className='rounded-pixel session-card p-5 relative overflow-hidden'>
              <div className='absolute inset-0 bg-gradient-to-br from-baby/30 via-transparent to-mint/25' />
              <div className='relative'>
                <div className='font-[var(--font-pixel)] text-[10px] tracking-wider text-ink/70'>
                  TEAM HUD
                </div>
                <div className='mt-3 grid gap-3'>
                  <HudRow
                    label='Team'
                    value={`${TEAM.teamNumber} ${TEAM.teamName}`}
                  />
                  <HudRow label='Season' value={TEAM.season} />
                  <HudRow
                    label='Home'
                    value={`${TEAM.organization} · ${TEAM.city}`}
                  />
                  <HudRow
                    label='Next Goal'
                    value='State / Signature / Worlds'
                  />
                </div>

                <div className='mt-5 rounded-pixel border border-slate-300/80 bg-white/78 p-4 shadow-pixelSoft'>
                  <div className='text-sm font-bold'>Welcome Letter</div>
                  <p className='mt-2 list-decimal pl-5 text-xs text-ink/70 space-y-1'>
                    We’re glad you’re here. Our team is open and welcoming, and
                    we’re always happy to talk, share ideas, and learn from
                    others. On this website, you can explore our team members,
                    robots, competitions, scoring practice tools, videos, and
                    awards. Thanks for visiting, and feel free to connect with
                    us anytime! — Team 63330Z ZEN
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

function HudRow({ label, value }: { label: string; value: string }) {
  return (
    <div className='flex items-start justify-between gap-3 rounded-pixel border border-slate-300/70 bg-white/70 px-4 py-3 shadow-pixelSoft'>
      <div className='text-xs font-semibold text-ink/60'>{label}</div>
      <div className='text-sm font-bold text-right'>{value}</div>
    </div>
  );
}
