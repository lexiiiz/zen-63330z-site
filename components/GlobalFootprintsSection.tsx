'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { ExternalLink, MapPin, Sparkles, Users } from 'lucide-react';

type TeamFootprint = {
  id: string;
  teamNumber: string;
  teamName: string;
  city: string;
  state: string;
  country: string;
  lat: number;
  lng: number;
  note?: string;
};

const MapInner = dynamic(() => import('./GlobalFootprintsMapInner'), {
  ssr: false,
  loading: () => (
    <div className='h-[420px] rounded-[20px] border border-slate-300/80 bg-white/70 backdrop-blur-md shadow-[0_8px_22px_rgba(11,18,32,0.05)] grid place-items-center'>
      <div className='text-center'>
        <div className='mx-auto mb-3 h-10 w-10 rounded-full border border-slate-300 bg-white/80 animate-pulse' />
        <p className='text-sm text-ink/60'>Loading world map...</p>
      </div>
    </div>
  ),
});

export default function GlobalFootprintsSection() {
  // 先手动维护数据（你们以后收到 Discord 信息就往这里加）
  const teams: TeamFootprint[] = useMemo(
    () => [
      {
        id: '63330',
        teamNumber: '63330',
        teamName: '',
        city: 'Flushing',
        state: 'NY',
        country: 'USA',
        // 3626 Main St, Flushing, NY（先用近似坐标，后续你可替换成更精确）
        lat: 40.7606,
        lng: -73.8306,
        note: 'Home base · New York',
      },
      {
        id: '994',
        teamNumber: '994',
        teamName: '',
        city: 'Syosset (Long Island)',
        state: 'NY',
        country: 'USA',
        // Syosset, Long Island, NY (approx)
        lat: 40.8262,
        lng: -73.5021,
      },
      {
        id: '87660',
        teamNumber: '87660',
        teamName: '',
        city: 'Brooklyn (8th Ave)',
        state: 'NY',
        country: 'USA',
        // Brooklyn 8th Ave, NY (approx Sunset Park area)
        lat: 40.6407,
        lng: -74.0059,
      },
    ],
    [],
  );

  return (
    <section id='global-footprints' className='relative mt-10 sm:mt-14'>
      <div className='absolute inset-0 pointer-events-none opacity-40 bg-pixel-grid' />
      <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(191,227,255,0.22),transparent_48%),radial-gradient(circle_at_85%_85%,rgba(167,243,208,0.18),transparent_56%)]' />

      <div className='relative rounded-[22px] border border-slate-300/80 bg-white/70 backdrop-blur-md shadow-[0_8px_22px_rgba(11,18,32,0.05)] p-4 md:p-5'>
        {/* Header */}
        <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
          <div>
            <div className='inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-3 py-1.5 shadow-sm'>
              <Sparkles size={14} className='text-baby-3' />
              <span className='text-[11px] font-semibold tracking-wide text-ink/70'>
                COMMUNITY MAP
              </span>
            </div>

            <h3 className='mt-3 text-lg sm:text-xl font-black tracking-tight text-ink'>
              Global Team Footprints
            </h3>
            <p className='mt-1 text-sm text-ink/60 max-w-2xl'>
              Teams can join our Discord and send us their team info. We’ll add
              them to this map manually so everyone can leave a footprint ✨
            </p>
          </div>

          <a
            href='https://discord.gg/92Y34Zpc'
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/85 px-4 py-2.5 text-sm font-semibold text-ink shadow-sm hover:bg-white transition'
          >
            <Users size={16} />
            Join Our Discord
            <ExternalLink size={14} className='opacity-70' />
          </a>
        </div>

        {/* Quick cards */}
        <div className='mt-4 grid gap-3 sm:grid-cols-3'>
          <div className='rounded-xl border border-slate-300/70 bg-white/78 p-3 shadow-sm'>
            <div className='text-[11px] tracking-[0.16em] uppercase text-ink/45'>
              Teams on Map
            </div>
            <div className='mt-1 text-2xl font-black leading-none'>
              {teams.length}
            </div>
          </div>

          <div className='rounded-xl border border-slate-300/70 bg-white/78 p-3 shadow-sm'>
            <div className='text-[11px] tracking-[0.16em] uppercase text-ink/45'>
              Latest Pin
            </div>
            <div className='mt-1 text-sm font-semibold text-ink/85'>
              {teams[0]?.teamNumber} {teams[0]?.teamName}
            </div>
            <div className='text-xs text-ink/55'>
              {teams[0]?.city}, {teams[0]?.state}
            </div>
          </div>

          <div className='rounded-xl border border-slate-300/70 bg-white/78 p-3 shadow-sm'>
            <div className='text-[11px] tracking-[0.16em] uppercase text-ink/45'>
              How to Join
            </div>
            <div className='mt-1 text-xs text-ink/60 leading-relaxed'>
              Join Discord → Send team number/name + state/country → We add your
              pin to the map.
            </div>
          </div>
        </div>

        {/* Map */}
        <div className='mt-4'>
          <MapInner teams={teams} />
        </div>

        {/* Manual list (optional but nice) */}
        <div className='mt-4 rounded-[16px] border border-slate-300/70 bg-white/75 p-3'>
          <div className='mb-2 text-xs font-semibold text-ink/55'>
            Current Footprints
          </div>
          <div className='grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
            {teams.map((t) => (
              <div
                key={t.id}
                className='rounded-xl border border-slate-300/70 bg-white/85 px-3 py-2 shadow-sm'
              >
                <div className='flex items-center gap-2'>
                  <MapPin size={14} className='text-baby-3' />
                  <div className='text-sm font-bold text-ink'>
                    {t.teamNumber} {t.teamName}
                  </div>
                </div>
                <div className='mt-1 text-xs text-ink/60'>
                  {t.city}, {t.state}, {t.country}
                </div>
                {t.note ? (
                  <div className='mt-1 text-[11px] text-ink/45'>{t.note}</div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
