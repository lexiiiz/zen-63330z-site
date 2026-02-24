'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import MotionReveal from '@/components/MotionReveal';
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Trophy,
  Download,
  Save,
  ChevronDown,
  Volume2,
} from 'lucide-react';

type ScoreInputs = {
  connectedPins: number;
  connectedBeams: number;
  twoColorStacks: number;
  threeColorStacks: number;
  bonusStacks: number;
  standoffStacks: number;
  clearedStartingPins: number;
  robotsTouching: number;
};

type Mode = 'Teamwork' | 'Skills' | 'Driver';
type RankingFilter = 'All' | Mode;

type RankingEntry = {
  id: number;
  score: number;
  timeLeft: number;
  createdAt: number;
  mode?: Mode;
};

const LS_RANKING = 'zen63330z_ranking_v1';
const LS_INPUTS = 'zen63330z_score_inputs_v1';

const initialInputs: ScoreInputs = {
  connectedPins: 0,
  connectedBeams: 0,
  twoColorStacks: 0,
  threeColorStacks: 0,
  bonusStacks: 0,
  standoffStacks: 0,
  clearedStartingPins: 0,
  robotsTouching: 0,
};

function clamp(n: number, min = 0, max = 999) {
  return Math.max(min, Math.min(max, n));
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function scoreOf(v: ScoreInputs) {
  const ptsPins = v.connectedPins * 1;
  const ptsBeams = v.connectedBeams * 10;
  const pts2 = v.twoColorStacks * 5;
  const pts3 = v.threeColorStacks * 15;
  const ptsBonus = v.bonusStacks * 10;
  const ptsStandoff = v.standoffStacks * 10;
  const ptsCleared = v.clearedStartingPins * 2;
  const ptsRobot = v.robotsTouching * 2;
  const total =
    ptsPins +
    ptsBeams +
    pts2 +
    pts3 +
    ptsBonus +
    ptsStandoff +
    ptsCleared +
    ptsRobot;
  return {
    total,
    ptsPins,
    ptsBeams,
    pts2,
    pts3,
    ptsBonus,
    ptsStandoff,
    ptsCleared,
    ptsRobot,
  };
}

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(' ');
}

function CountPill({
  label,
  value,
  setValue,
  unit,
  accent,
  max,
}: {
  label: string;
  value: number;
  setValue: (n: number) => void;
  unit: string;
  accent: string;
  max?: number;
}) {
  return (
    <div className='rounded-xl border border-slate-300/70 bg-white/72 backdrop-blur px-3 py-2 shadow-sm'>
      <div className='flex items-center justify-between gap-2'>
        <div className='min-w-0'>
          <div className='text-[11px] font-semibold text-ink/55 leading-tight'>
            {label}
          </div>
          <div className='text-base font-bold tracking-tight text-ink leading-tight mt-0.5'>
            {value}
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <button
            onClick={() => setValue(clamp(value - 1, 0, max ?? 999))}
            className='grid h-8 w-8 place-items-center rounded-lg border border-slate-300/70 bg-white hover:bg-cloud-2'
            aria-label={`Decrease ${label}`}
          >
            <Minus size={14} />
          </button>
          <button
            onClick={() => setValue(clamp(value + 1, 0, max ?? 999))}
            className={`grid h-8 w-8 place-items-center rounded-lg border border-slate-300/70 ${accent} text-white shadow-sm`}
            aria-label={`Increase ${label}`}
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
      <div className='mt-1 text-[10px] text-ink/40'>{unit}</div>
    </div>
  );
}

function RingTimer({
  countdown,
  running,
  preCount,
}: {
  countdown: number;
  running: boolean;
  preCount: number | null;
}) {
  const total = 60;
  const progress = countdown / total;
  const r = 72;
  const c = 2 * Math.PI * r;
  const dash = c * progress;
  const stroke = countdown <= 10 && running ? '#f43f5e' : '#65b9ff';

  return (
    <div className='relative w-full max-w-[300px] aspect-square grid place-items-center'>
      <svg
        viewBox='0 0 180 180'
        className='absolute inset-0 h-full w-full -rotate-90'
      >
        <circle
          cx='90'
          cy='90'
          r={r}
          fill='none'
          stroke='rgba(0,0,0,0.07)'
          strokeWidth='8'
        />
        <circle
          cx='90'
          cy='90'
          r={r}
          fill='none'
          stroke={stroke}
          strokeWidth='8'
          strokeLinecap='round'
          strokeDasharray={`${dash} ${c - dash}`}
          className='transition-all duration-500'
        />
      </svg>
      <div className='absolute inset-3 rounded-[24px] border border-slate-300/70 bg-white/68 backdrop-blur-sm shadow-inner' />
      <div className='relative text-center'>
        <div className='text-[10px] tracking-[0.22em] uppercase text-ink/40 mb-1'>
          Match Time
        </div>

        {preCount !== null ? (
          <div className='text-7xl font-black leading-none text-baby-3 animate-pulse'>
            {preCount}
          </div>
        ) : (
          <div
            className={`text-6xl font-black leading-none ${countdown <= 10 && running ? 'text-rose-500' : 'text-ink'}`}
          >
            {fmt(countdown)}
          </div>
        )}
      </div>
    </div>
  );
}

function RankingFilterDropdown({
  value,
  onChange,
}: {
  value: RankingFilter;
  onChange: (v: RankingFilter) => void;
}) {
  const [open, setOpen] = useState(false);
  const options: RankingFilter[] = ['All', 'Teamwork', 'Skills', 'Driver'];

  return (
    <div className='relative'>
      <button
        type='button'
        onClick={() => setOpen((v) => !v)}
        className='inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white px-2.5 py-1 text-[11px] text-ink/75'
      >
        <span className='text-ink/45'>Session</span>
        <span className='font-semibold text-ink/75'>{value}</span>
        <ChevronDown
          size={13}
          className={cn('transition', open && 'rotate-180')}
        />
      </button>

      {open && (
        <>
          <button
            type='button'
            className='fixed inset-0 z-10'
            aria-label='Close menu'
            onClick={() => setOpen(false)}
          />
          <div className='absolute right-0 top-full z-20 mt-2 w-36 rounded-xl border border-slate-300/70 bg-white/95 p-1 shadow-lg backdrop-blur'>
            {options.map((opt) => (
              <button
                key={opt}
                type='button'
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={cn(
                  'w-full rounded-lg px-2.5 py-2 text-left text-xs transition',
                  value === opt
                    ? 'bg-slate-100 text-ink font-semibold'
                    : 'text-ink/70 hover:bg-slate-50',
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ScoreCalculator() {
  const [inputs, setInputs] = useState<ScoreInputs>(initialInputs);
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [countdown, setCountdown] = useState(60);
  const [running, setRunning] = useState(false);
  const [preCount, setPreCount] = useState<number | null>(null);
  const [mode, setMode] = useState<Mode>('Teamwork');
  const [rankingFilter, setRankingFilter] = useState<RankingFilter>('All');
  const [soundOn, setSoundOn] = useState(true);

  const lastSpokenPreRef = useRef<number | null>(null);
  const announcedRef = useRef<Set<number>>(new Set());
  const beepIntervalRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const score = useMemo(() => scoreOf(inputs), [inputs]);

  const filteredRanking = useMemo(() => {
    const list =
      rankingFilter === 'All'
        ? ranking
        : ranking.filter((r) => (r.mode ?? 'Teamwork') === rankingFilter);

    return [...list].sort(
      (a, b) =>
        b.score - a.score ||
        b.timeLeft - a.timeLeft ||
        a.createdAt - b.createdAt,
    );
  }, [ranking, rankingFilter]);

  // ---------- Audio helpers ----------
  const getAudioCtx = () => {
    if (typeof window === 'undefined') return null;
    const Ctx =
      (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
    return audioCtxRef.current;
  };

  const stopEndBeeps = () => {
    if (beepIntervalRef.current) {
      window.clearInterval(beepIntervalRef.current);
      beepIntervalRef.current = null;
    }
  };

  const beep = (duration = 90, frequency = 900) => {
    if (!soundOn) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = frequency;
      gain.gain.value = 0.0001;

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration / 1000);

      osc.start(now);
      osc.stop(now + duration / 1000 + 0.02);
    } catch {}
  };

  const speak = (text: string) => {
    if (!soundOn) return;
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 0.95;
        utter.pitch = 1;
        utter.volume = 1;
        window.speechSynthesis.speak(utter);
      }
    } catch {}
  };

  // ---------- Load / save ----------
  useEffect(() => {
    try {
      const rawInputs = localStorage.getItem(LS_INPUTS);
      if (rawInputs) {
        const parsed = JSON.parse(rawInputs);
        setInputs({ ...initialInputs, ...parsed });
      }
      const rawRanking = localStorage.getItem(LS_RANKING);
      if (rawRanking) {
        const parsed = JSON.parse(rawRanking);
        if (Array.isArray(parsed)) setRanking(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_INPUTS, JSON.stringify(inputs));
    } catch {}
  }, [inputs]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_RANKING, JSON.stringify(ranking));
    } catch {}
  }, [ranking]);

  // ---------- 3-2-1 countdown ----------
  useEffect(() => {
    if (preCount === null) return;
    if (preCount <= 0) {
      setPreCount(null);
      setRunning(true);
      setCountdown(60);
      announcedRef.current.clear();
      return;
    }
    const t = window.setTimeout(
      () => setPreCount((p) => (p === null ? null : p - 1)),
      1000,
    );
    return () => window.clearTimeout(t);
  }, [preCount]);

  useEffect(() => {
    if (preCount === null) {
      lastSpokenPreRef.current = null;
      return;
    }
    if (lastSpokenPreRef.current === preCount) return;
    lastSpokenPreRef.current = preCount;
    const words: Record<number, string> = { 3: 'three', 2: 'two', 1: 'one' };
    const text = words[preCount];
    if (!text) return;
    speak(text);
  }, [preCount, soundOn]);

  // ---------- Main timer ----------
  useEffect(() => {
    if (!running) return;

    const t = window.setInterval(() => {
      setCountdown((v) => {
        const next = v - 1;

        // Every 10 seconds announcement: 50/40/30/20
        if (
          [50, 40, 30, 20].includes(next) &&
          !announcedRef.current.has(next)
        ) {
          announcedRef.current.add(next);
          speak(String(next));
        }

        // Driver switch reminders
        if (next === 35 && !announcedRef.current.has(35)) {
          announcedRef.current.add(35);
          speak('Switch driver');
        }
        if (next === 25 && !announcedRef.current.has(25)) {
          announcedRef.current.add(25);
          speak('Switch complete');
        }

        // Final 10 seconds spoken countdown
        if (next <= 10 && next >= 1 && !announcedRef.current.has(next)) {
          announcedRef.current.add(next);
          speak(String(next));
        }

        // Start beep loop at 1~0 until timer fully ends
        if (next === 1) {
          stopEndBeeps();
          beep(80, 880);
          if (soundOn) {
            beepIntervalRef.current = window.setInterval(() => {
              beep(70, 920);
            }, 220);
          }
        }

        if (next <= 0) {
          window.clearInterval(t);
          setRunning(false);
          stopEndBeeps();
          beep(180, 1000); // final end beep
          return 0;
        }

        return next;
      });
    }, 1000);

    return () => window.clearInterval(t);
  }, [running, soundOn]);

  useEffect(() => {
    return () => {
      stopEndBeeps();
      try {
        window.speechSynthesis?.cancel();
      } catch {}
      try {
        audioCtxRef.current?.close();
      } catch {}
    };
  }, []);

  const setField = <K extends keyof ScoreInputs>(k: K, v: number) =>
    setInputs((prev) => ({
      ...prev,
      [k]: clamp(v, 0, k === 'robotsTouching' ? 2 : 999),
    }));

  const startRun = () => {
    stopEndBeeps();
    try {
      getAudioCtx(); // initialize on user gesture
    } catch {}
    try {
      window.speechSynthesis?.cancel();
    } catch {}
    setRunning(false);
    setCountdown(60);
    announcedRef.current.clear();
    setPreCount(3);
  };

  const resetTimer = () => {
    stopEndBeeps();
    try {
      window.speechSynthesis?.cancel();
    } catch {}
    setRunning(false);
    setPreCount(null);
    setCountdown(60);
    announcedRef.current.clear();
  };

  const resetScore = () => setInputs(initialInputs);

  const submitScore = () => {
    setRanking((prev) =>
      [
        ...prev,
        {
          id: Date.now(),
          score: score.total,
          timeLeft: countdown,
          createdAt: Date.now(),
          mode,
        },
      ]
        .sort(
          (a, b) =>
            b.score - a.score ||
            b.timeLeft - a.timeLeft ||
            a.createdAt - b.createdAt,
        )
        .slice(0, 50),
    );
  };

  const exportCSV = () => {
    const rows = [
      ['rank', 'score', 'time_left', 'mode', 'submitted_at'],
      ...filteredRanking.map((r, i) => [
        String(i + 1),
        String(r.score),
        fmt(r.timeLeft),
        r.mode ?? '',
        new Date(r.createdAt).toLocaleString(),
      ]),
    ];
    const csv = rows
      .map((row) =>
        row.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(','),
      )
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `63330Z_ZEN_scores_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id='scoring' className='relative'>
      <MotionReveal>
        <div className='rounded-[22px] border border-slate-300/80 bg-white/70 backdrop-blur-md shadow-[0_8px_22px_rgba(11,18,32,0.05)] p-4 md:p-5'>
          <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
            <div>
              <h3 className='text-lg md:text-xl font-black tracking-tight'>
                Practice Scoring Hub
              </h3>
            </div>
            <div className='flex items-center gap-2'>
              <button
                onClick={() => setSoundOn((v) => !v)}
                className='inline-flex items-center gap-2 rounded-lg border border-slate-300/70 bg-white/72 px-3 py-2 text-xs font-semibold hover:bg-cloud-2'
                title='Voice + beeps'
              >
                <Volume2 size={14} /> {soundOn ? 'Sound On' : 'Sound Off'}
              </button>
              <button
                onClick={resetScore}
                className='inline-flex items-center gap-2 rounded-lg border border-slate-300/70 bg-white/72 px-3 py-2 text-xs font-semibold hover:bg-cloud-2'
              >
                <RotateCcw size={14} /> Reset Score
              </button>
              <button
                onClick={exportCSV}
                className='inline-flex items-center gap-2 rounded-lg border border-slate-300/70 bg-white/72 px-3 py-2 text-xs font-semibold hover:bg-cloud-2'
              >
                <Download size={14} /> Export CSV
              </button>
            </div>
          </div>

          <div className='grid gap-4 xl:grid-cols-3 items-stretch'>
            {/* SCORE BUILDER */}
            <div className='relative overflow-hidden rounded-[20px] border border-slate-300/80 bg-white/82 p-4'>
              <div className='absolute inset-0 opacity-70 bg-pixel-grid' />
              <div className='absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(191,227,255,0.28),transparent_45%),radial-gradient(circle_at_80%_90%,rgba(167,243,208,0.18),transparent_55%)]' />
              <div className='relative'>
                <div className='mb-3 flex items-center justify-between'>
                  <div className='text-sm font-bold'>Score Builder</div>
                  <div className='rounded-lg border border-slate-300/70 bg-white/72 px-3 py-1.5 text-right'>
                    <div className='text-[10px] text-ink/50 font-mono'>
                      TOTAL
                    </div>
                    <div className='text-2xl font-black leading-none'>
                      {score.total}
                    </div>
                  </div>
                </div>

                <div className='mb-3 grid grid-cols-3 gap-2'>
                  {(['Teamwork', 'Skills', 'Driver'] as Mode[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${mode === m ? 'border-slate-300/70 bg-gradient-to-r from-baby-3 to-mint-3 text-white' : 'border-slate-300/70 bg-white/72 text-ink/65 hover:bg-cloud-2'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                  <CountPill
                    label='Connected Pins'
                    value={inputs.connectedPins}
                    setValue={(n) => setField('connectedPins', n)}
                    unit='×1'
                    accent='bg-sky-500'
                  />
                  <CountPill
                    label='Connected Beams'
                    value={inputs.connectedBeams}
                    setValue={(n) => setField('connectedBeams', n)}
                    unit='×10'
                    accent='bg-slate-600'
                  />
                  <CountPill
                    label='2-Color Stacks'
                    value={inputs.twoColorStacks}
                    setValue={(n) => setField('twoColorStacks', n)}
                    unit='×5'
                    accent='bg-emerald-500'
                  />
                  <CountPill
                    label='3-Color Stacks'
                    value={inputs.threeColorStacks}
                    setValue={(n) => setField('threeColorStacks', n)}
                    unit='×15'
                    accent='bg-violet-500'
                  />
                  <CountPill
                    label='+10 Bonus Stacks'
                    value={inputs.bonusStacks}
                    setValue={(n) => setField('bonusStacks', n)}
                    unit='goal match / beam'
                    accent='bg-baby-3'
                  />
                  <CountPill
                    label='Standoff Stacks'
                    value={inputs.standoffStacks}
                    setValue={(n) => setField('standoffStacks', n)}
                    unit='×10'
                    accent='bg-mint-3'
                  />
                  <CountPill
                    label='Cleared Starting Pins'
                    value={inputs.clearedStartingPins}
                    setValue={(n) => setField('clearedStartingPins', n)}
                    unit='×2'
                    accent='bg-orange-500'
                  />
                  <CountPill
                    label='Robots Touching'
                    value={inputs.robotsTouching}
                    setValue={(n) => setField('robotsTouching', n)}
                    unit='0–2 ×2'
                    accent='bg-rose-500'
                    max={2}
                  />
                </div>
              </div>
            </div>

            {/* TIMER */}
            <div className='relative overflow-hidden rounded-[20px] border border-slate-300/80 bg-white/82 p-4'>
              <div className='absolute inset-0 opacity-70 bg-pixel-grid' />
              <div className='absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(191,227,255,0.24),transparent_48%),radial-gradient(circle_at_80%_85%,rgba(167,243,208,0.20),transparent_55%)]' />
              <div className='relative h-full flex flex-col'>
                <div className='flex items-center justify-between mb-2'>
                  <div className='text-sm font-bold'>Timer</div>
                  <span className='rounded-full border border-slate-300/70 bg-white/72 px-2 py-1 text-[10px] font-semibold text-ink/55'>
                    {running ? 'Running' : preCount !== null ? 'Ready' : 'Idle'}
                  </span>
                </div>

                <div className='flex-1 grid place-items-center py-1'>
                  <RingTimer
                    countdown={countdown}
                    running={running}
                    preCount={preCount}
                  />
                </div>

                <div className='mb-3 rounded-xl border border-slate-300/70 bg-white/72 p-2.5'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-ink/50'>Current score</span>
                    <span className='font-black text-lg leading-none'>
                      {score.total}
                    </span>
                  </div>
                  <div className='mt-1 flex items-center justify-between text-[11px] text-ink/45'>
                    <span>Mode: {mode}</span>
                    <span>Remaining: {fmt(countdown)}</span>
                  </div>
                  <div className='mt-1 text-[10px] text-ink/40'>
                    Voice cues: 35s “Switch driver”, 25s “Switch complete”
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-2'>
                  <button
                    onClick={startRun}
                    className='inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300/70 bg-gradient-to-r from-baby-3 to-mint-3 text-white px-3 py-2.5 text-sm font-semibold shadow-sm hover:opacity-95'
                  >
                    <Play size={16} /> 3-2-1 Start
                  </button>
                  <button
                    onClick={() => setRunning((r) => !r)}
                    disabled={preCount !== null || countdown === 0}
                    className='inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300/70 bg-white px-3 py-2.5 text-sm font-semibold disabled:opacity-40'
                  >
                    <Pause size={16} /> {running ? 'Pause' : 'Resume'}
                  </button>
                  <button
                    onClick={resetTimer}
                    className='rounded-lg border border-slate-300/70 bg-white px-3 py-2 text-sm font-semibold'
                  >
                    Reset Timer
                  </button>
                  <button
                    onClick={submitScore}
                    className='inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300/70 bg-ink text-white px-3 py-2 text-sm font-semibold hover:bg-ink-2'
                  >
                    <Save size={15} /> Submit Score
                  </button>
                </div>
              </div>
            </div>

            {/* RANKING */}
            <div className='relative overflow-hidden rounded-[20px] border border-slate-300/80 bg-white/82 p-4'>
              <div className='absolute inset-0 opacity-70 bg-pixel-grid' />
              <div className='absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(191,227,255,0.24),transparent_45%),radial-gradient(circle_at_15%_80%,rgba(167,243,208,0.18),transparent_52%)]' />
              <div className='relative h-full flex flex-col'>
                <div className='flex items-center justify-between mb-3'>
                  <div className='text-sm font-bold'>Ranking</div>
                  <div className='flex items-center gap-2'>
                    <span className='text-[10px] text-ink/45'>
                      saved locally
                    </span>

                    <RankingFilterDropdown
                      value={rankingFilter}
                      onChange={setRankingFilter}
                    />

                    <button
                      onClick={() => setRanking([])}
                      className='text-[11px] rounded-full border border-slate-300/70 bg-white px-2 py-1 text-ink/60'
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className='mb-3 rounded-xl border border-slate-300/70 bg-white/75 p-3 flex items-center justify-between'>
                  <div>
                    <div className='text-[10px] tracking-[0.2em] uppercase text-ink/40'>
                      Ranking Summary
                    </div>
                    <div className='text-xs text-ink/55 mt-1'>
                      {rankingFilter === 'All'
                        ? 'Latest submitted practice scores'
                        : `${rankingFilter} practice scores`}
                    </div>
                  </div>
                  <div className='text-right'>
                    <div className='text-[10px] text-ink/40'>Current Total</div>
                    <div className='text-2xl font-black leading-none'>
                      {score.total}
                    </div>
                  </div>
                </div>

                <div className='flex-1 min-h-[320px] rounded-xl border border-slate-300/70 bg-white/72 overflow-hidden'>
                  {filteredRanking.length === 0 ? (
                    <div className='h-full grid place-items-center text-center p-6 text-ink/45 text-sm'>
                      <div>
                        <Trophy className='mx-auto mb-2' size={20} />
                        No records yet. Submit a score after a timed run.
                      </div>
                    </div>
                  ) : (
                    <ol className='divide-y divide-black/5 max-h-[420px] overflow-auto'>
                      {filteredRanking.map((entry, idx) => (
                        <li
                          key={`${entry.id}-${idx}`}
                          className='px-3 py-2.5 flex items-center justify-between gap-3'
                        >
                          <div className='flex items-center gap-2 min-w-0'>
                            <div
                              className={`grid h-7 w-7 place-items-center rounded-lg text-xs font-black border border-slate-300/70 ${
                                idx === 0
                                  ? 'bg-yellow-100'
                                  : idx === 1
                                    ? 'bg-slate-100'
                                    : idx === 2
                                      ? 'bg-orange-100'
                                      : 'bg-white'
                              }`}
                            >
                              {idx + 1}
                            </div>
                            <div className='min-w-0'>
                              <div className='text-sm font-semibold leading-tight'>
                                {entry.score} pts
                              </div>
                              <div className='text-[11px] text-ink/45'>
                                {entry.mode ?? 'Teamwork'} · left{' '}
                                {fmt(entry.timeLeft)}
                              </div>
                            </div>
                          </div>
                          <div className='text-[11px] text-ink/35 font-mono whitespace-nowrap'>
                            {new Date(entry.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
