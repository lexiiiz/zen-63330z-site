'use client';

import { useMemo } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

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

function createGlowPinIcon(teamNumber: string) {
  return L.divIcon({
    className: 'zen-footprint-pin-wrapper',
    html: `
      <div class="zen-footprint-pin" aria-label="${teamNumber}">
        <div class="zen-footprint-glow"></div>
        <div class="zen-footprint-pulse"></div>
        <div class="zen-footprint-core">
          <span>${teamNumber}</span>
        </div>
        <div class="zen-footprint-stem"></div>
      </div>
    `,
    iconSize: [120, 70],
    iconAnchor: [60, 58],
    popupAnchor: [0, -54],
  });
}

export default function GlobalFootprintsMapInner({
  teams,
}: {
  teams: TeamFootprint[];
}) {
  const center = useMemo<[number, number]>(() => {
    if (!teams.length) return [20, 0];
    return [teams[0].lat, teams[0].lng];
  }, [teams]);

  return (
    <div className='relative overflow-hidden rounded-[20px] border border-slate-300/80 bg-white/70 shadow-[0_8px_22px_rgba(11,18,32,0.05)]'>
      {/* 顶部淡淡发光层 */}
      <div className='pointer-events-none absolute inset-0 z-[300] bg-[radial-gradient(circle_at_20%_15%,rgba(191,227,255,0.16),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(167,243,208,0.14),transparent_45%)]' />

      <MapContainer
        center={center}
        zoom={2}
        minZoom={2}
        maxZoom={8}
        scrollWheelZoom={true}
        className='h-[420px] w-full z-10'
        worldCopyJump
      >
        {/* 用浅色底图更贴合你网站风格 */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors &copy; CARTO'
          url='https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
        />

        {teams.map((team) => (
          <Marker
            key={team.id}
            position={[team.lat, team.lng]}
            icon={createGlowPinIcon(team.teamNumber)}
          >
            <Popup className='zen-popup'>
              <div className='min-w-[190px]'>
                <div className='text-xs tracking-[0.16em] uppercase text-slate-500'>
                  Team Pin
                </div>
                <div className='mt-1 text-sm font-extrabold text-slate-900'>
                  {team.teamNumber} {team.teamName}
                </div>
                <div className='mt-1 text-xs text-slate-600'>
                  {team.city}, {team.state}, {team.country}
                </div>
                {team.note ? (
                  <div className='mt-2 text-[11px] text-slate-500'>
                    {team.note}
                  </div>
                ) : null}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* 自定义 pin / popup 样式 */}
      <style jsx global>{`
        .zen-footprint-pin-wrapper {
          background: transparent;
          border: none;
        }

        .zen-footprint-pin {
          position: relative;
          width: 120px;
          height: 70px;
          pointer-events: none;
        }

        .zen-footprint-glow {
          position: absolute;
          left: 50%;
          top: 44px;
          transform: translateX(-50%);
          width: 58px;
          height: 58px;
          border-radius: 999px;
          background: radial-gradient(
            circle,
            rgba(101, 185, 255, 0.32) 0%,
            rgba(101, 185, 255, 0.16) 35%,
            rgba(101, 185, 255, 0) 75%
          );
          filter: blur(1px);
          animation: zenGlow 2.6s ease-in-out infinite;
        }

        .zen-footprint-pulse {
          position: absolute;
          left: 50%;
          top: 46px;
          transform: translateX(-50%);
          width: 16px;
          height: 16px;
          border-radius: 999px;
          border: 2px solid rgba(101, 185, 255, 0.65);
          background: rgba(255, 255, 255, 0.55);
          animation: zenPulse 2.2s ease-out infinite;
        }

        .zen-footprint-core {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          min-width: 82px;
          height: 34px;
          padding: 0 10px;
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.55);
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.95),
            rgba(239, 246, 255, 0.92)
          );
          box-shadow:
            0 8px 18px rgba(11, 18, 32, 0.08),
            0 0 0 1px rgba(255, 255, 255, 0.55) inset;
          display: grid;
          place-items: center;
          pointer-events: auto;
        }

        .zen-footprint-core span {
          font-size: 11px;
          font-weight: 800;
          line-height: 1;
          color: #0f172a;
          letter-spacing: 0.02em;
        }

        .zen-footprint-stem {
          position: absolute;
          left: 50%;
          top: 30px;
          transform: translateX(-50%);
          width: 2px;
          height: 22px;
          background: linear-gradient(
            to bottom,
            rgba(101, 185, 255, 0.95),
            rgba(167, 243, 208, 0.9)
          );
          border-radius: 999px;
          box-shadow: 0 0 12px rgba(101, 185, 255, 0.35);
        }

        @keyframes zenPulse {
          0% {
            transform: translateX(-50%) scale(0.8);
            opacity: 0.9;
          }
          70% {
            transform: translateX(-50%) scale(2.5);
            opacity: 0;
          }
          100% {
            transform: translateX(-50%) scale(2.5);
            opacity: 0;
          }
        }

        @keyframes zenGlow {
          0%,
          100% {
            opacity: 0.7;
            transform: translateX(-50%) scale(1);
          }
          50% {
            opacity: 1;
            transform: translateX(-50%) scale(1.08);
          }
        }

        .zen-popup .leaflet-popup-content-wrapper {
          border-radius: 14px;
          border: 1px solid rgba(203, 213, 225, 0.9);
          box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(6px);
        }

        .zen-popup .leaflet-popup-content {
          margin: 12px 14px;
        }

        .zen-popup .leaflet-popup-tip {
          background: rgba(255, 255, 255, 0.96);
        }

        /* 地图控件也做浅一点，贴合你的网站 */
        .leaflet-control-zoom a {
          border-color: rgba(203, 213, 225, 0.8) !important;
          color: #0f172a !important;
          background: rgba(255, 255, 255, 0.9) !important;
        }

        .leaflet-control-zoom a:hover {
          background: rgba(255, 255, 255, 1) !important;
        }

        .leaflet-container {
          background: #f8fbff;
          font-family: inherit;
        }
      `}</style>
    </div>
  );
}
