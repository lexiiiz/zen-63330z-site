import { TEAM } from '@/lib/content';
import {
  Mail,
  ExternalLink,
  HeartHandshake,
  Cat,
  Rabbit,
  Bird,
} from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const sponsorEmail = 'lexizzy1015@gmail.com';

  return (
    <footer className='relative border-t border-ink/10 bg-cloud/60'>
      {/* 背景纹理 */}
      <div className='pointer-events-none absolute inset-0 bg-pixel-grid opacity-30' />
      <div className='pointer-events-none absolute inset-0 bg-gradient-to-br from-baby/10 via-white/20 to-mint/10' />

      <div className='relative mx-auto max-w-6xl px-4 sm:px-6 py-10'>
        <div className='grid gap-8 lg:grid-cols-[1.05fr_0.95fr] items-start'>
          {/* 左侧：赞助信息（不放框） */}
          <div>
            <div className='flex items-center gap-2 text-ink/80'>
              <HeartHandshake size={16} />
              <div className='font-[var(--font-pixel)] text-[10px] tracking-wider'>
                SPONSOR / SUPPORT
              </div>
            </div>

            <p className='mt-3 text-sm text-ink/70 leading-relaxed max-w-xl'>
              If you are interested in sponsoring our team, please email us at{' '}
              <a
                href={`mailto:${sponsorEmail}`}
                className='font-semibold text-ink hover:underline'
              >
                {sponsorEmail}
              </a>
              . We&apos;d be very glad to add your company information and
              website link here.
            </p>

            <div className='mt-4 flex flex-col sm:flex-row gap-3'>
              <a
                href={`mailto:${sponsorEmail}`}
                className='inline-flex items-center justify-center gap-2 rounded-pixel border border-slate-300/80 bg-white/85 px-4 py-2 text-sm font-semibold text-ink shadow-pixelSoft transition hover:-translate-y-0.5 hover:shadow-glowBlue'
              >
                <Mail size={16} />
                Email Us
              </a>

              <a
                href={`mailto:${sponsorEmail}?subject=Sponsor%20Inquiry%20for%20${encodeURIComponent(
                  TEAM.teamNumber + ' ' + TEAM.teamName,
                )}`}
                className='inline-flex items-center justify-center gap-2 rounded-pixel border border-slate-300/80 bg-white/70 px-4 py-2 text-sm text-ink/80 transition hover:bg-white/90'
              >
                <ExternalLink size={15} />
                Sponsor Inquiry
              </a>
            </div>
          </div>

          {/* 右侧：Sponsor 占位框 */}
          <div className='grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3'>
            <SponsorPlaceholder label='Sponsor 1' icon={<Cat size={18} />} />
            <SponsorPlaceholder label='Sponsor 2' icon={<Rabbit size={18} />} />
            <SponsorPlaceholder label='Sponsor 3' icon={<Bird size={18} />} />
          </div>
        </div>

        {/* 底部版权 */}
        <div className='mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-ink/10 pt-4 text-xs text-ink/50'>
          <div>
            © {year} {TEAM.teamName}. All rights reserved.
          </div>
          <div className='font-[var(--font-pixel)] text-[10px] tracking-wider text-ink/45'>
            BUILT BY TEAM {TEAM.teamNumber}
          </div>
        </div>
      </div>
    </footer>
  );
}

function SponsorPlaceholder({
  label,
  icon,
}: {
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className='group rounded-pixel session-card p-4 min-h-[110px] flex flex-col justify-center items-center text-center'>
      <div className='relative mb-2 h-10 w-10 rounded-pixel border border-slate-300/80 bg-white/80 shadow-pixelSoft flex items-center justify-center text-ink/70 group-hover:text-ink transition'>
        <div className='absolute inset-0 bg-pixel-grid opacity-25 rounded-pixel' />
        <div className='relative'>{icon}</div>
      </div>
      <div className='text-sm font-semibold text-ink/80'>{label}</div>
      <div className='mt-1 text-xs text-ink/50'>Your logo + link here</div>
    </div>
  );
}
