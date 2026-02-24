import Image from 'next/image';
import type { ReactNode } from 'react';
import MotionReveal from '@/components/MotionReveal';
import { ChevronDown, Wrench, FlaskConical, NotebookPen } from 'lucide-react';

type RobotNotebookItem = {
  version: string;
  timeframe: string;
  title: string;
  image: string; // ✅ 直接在本文件绑定图片
  summary: string;
  designBrief: {
    problem: string;
    statement: string;
    constraints: string[];
    process: string[];
  };
  testing: string;
  takeaways: string[];
  highlights: string[];
};

const ROBOT_NOTEBOOKS: RobotNotebookItem[] = [
  {
    version: 'Robot 1',
    timeframe: 'Jun 2025',
    title: 'Zygote',
    image: '/robot/robot1.png',
    summary:
      'Our first major prototype for pin/beam scoring. This robot helped us test early ideas and learn what was too heavy or unnecessary for the season meta.',
    designBrief: {
      problem:
        'Have the ability to effectively stack/score the pins. Figure out how to stack beams onto pins and how to score in the different types of goals.',
      statement:
        'Design, prototype, and build a robot that can stack pins and beams. The robot must also be able to evolve to complete future game tasks.',
      constraints: [
        '15"x11"x20" starting limits (infinite height expansion after match starts)',
        '6 motors',
        'Limited build time',
        '60-second timer to complete tasks',
      ],
      process: [
        'Brainstorm',
        'Research',
        'CAD/Prototype',
        'Build',
        'Program',
        'Test',
        'Practice/Drive',
      ],
    },
    testing:
      'Because the meta was changing and signature event deadlines were getting close, we did not have enough time to fully perfect this robot. Even though it was not finished at the level we wanted, we learned a lot from building, programming, and driving it.',
    takeaways: [
      'DR4B was unnecessary and very heavy, which made the robot less reliable on the field.',
      'Scoring beams was clearly important for winning this season.',
      'Claws can still be useful in smaller versions, but they should not take up too much space.',
    ],
    highlights: [
      'First full scoring concept',
      'Important early build experience',
      'Helped define what to remove next',
    ],
  },
  {
    version: 'Robot 2',
    timeframe: 'Jul 2025',
    title: 'Zephyr',
    image: '/robot/robot2.png',
    summary:
      'A refined follow-up robot that gave us more competition experience and clearer understanding of what hurts score efficiency, especially weight and single-pin scoring.',
    designBrief: {
      problem:
        'Continue improving pin/beam scoring while becoming more competitive and efficient in real match scoring.',
      statement:
        'Design a stronger version that can score pins and beams while adapting better to the current game meta and scoring needs.',
      constraints: [
        '15"x11"x20" starting limits (infinite height expansion after match starts)',
        '6 motors',
        'Need better scoring efficiency in 60 seconds',
        'Must avoid adding too much weight in one area',
      ],
      process: [
        'Brainstorm',
        'Research',
        'CAD/Prototype',
        'Build',
        'Program',
        'Test',
        'Practice/Drive',
      ],
    },
    testing:
      'This robot gave us more experience and also showed us what was holding back our scores. It helped us understand the meta better and identify what kinds of mechanisms were not worth the extra weight.',
    takeaways: [
      'Scoring mechanisms or grouped sub-assemblies that add too much focused weight are usually bad unless they provide strong value.',
      'Individual pin grabbing is not optimal for high scores.',
      'A mechanism that can grab 2 or more pins at once would be better for score potential.',
    ],
    highlights: [
      'Better understanding of meta',
      'Weight distribution lesson',
      'Confirmed need for multi-pin scoring',
    ],
  },
  {
    version: 'Robot 3',
    timeframe: 'Aug–Sep 2025',
    title: 'Zelos',
    image: '/robot/robot3.png',
    summary:
      'A bigger step forward in ideas. This version gave us strong learning about what worked, what was inconsistent, and what should be replaced in later versions.',
    designBrief: {
      problem:
        'Improve scoring consistency and overall performance while keeping the robot effective in pin and beam scoring tasks.',
      statement:
        'Build a more advanced robot that can improve score potential and help us explore stronger mechanism directions for future versions.',
      constraints: [
        '15"x11"x20" starting limits (infinite height expansion after match starts)',
        '6 motors',
        'Need more consistent repeated scoring cycles',
        'Must fit 60-second match task timing',
      ],
      process: [
        'Brainstorm',
        'Research',
        'CAD/Prototype',
        'Build',
        'Program',
        'Test',
        'Practice/Drive',
      ],
    },
    testing:
      'This robot gave us a significant advance in ideas. After building and finishing it, we learned much more about the current meta. It also gave us a lot of useful information on what to prioritize in future robots.',
    takeaways: [
      'The cascade worked, but not as well as we wanted and could be more efficient.',
      'We would rather start implementing a four-bar and angling system for easier standoff goals.',
      'The conveyor was inconsistent and harder to use efficiently.',
    ],
    highlights: [
      'Major idea upgrade',
      'Confirmed four-bar direction',
      'Conveyor inconsistency identified',
    ],
  },
  {
    version: 'Robot 4',
    timeframe: 'Oct 2025',
    title: 'Robot 4',
    image: '/robot/robot4.png',
    summary:
      'A more complete and refined version that applied many of the lessons from earlier robots. This version got closer to the performance level we wanted.',
    designBrief: {
      problem:
        'Build a stronger and more refined robot that can score pins and beams efficiently while improving reliability and cycle speed.',
      statement:
        'Prototype and build a more complete version using improved claw / beam clamp ideas and apply previous testing results to a better overall design.',
      constraints: [
        '15"x11"x20" starting limits (infinite height expansion after match starts)',
        '6 motors',
        'Need reliability + speed in a 60-second run',
        'Must keep improving without adding unnecessary delay',
      ],
      process: [
        'Brainstorm',
        'Research',
        'CAD/Prototype',
        'Build',
        'Program',
        'Test',
        'Practice/Drive',
      ],
    },
    testing:
      'We were able to complete this robot and get much closer to a polished version. There were still problems we could not fully perfect before moving on because of the meta shift, but this robot gave us strong improvements and useful data for the next version.',
    takeaways: [
      'There are many changes we could make to improve the claw and beam clamp. The current claw and two-bar setup were not our preferred final design.',
      'Using one 1x beam across the claw was not necessary. Two separate beams on each side would give better vertical layering support.',
      'The triangle corner connector on the tip was not preferred because it created delay.',
      'Many small tweaks can still improve the robot and help us keep leveling up.',
    ],
    highlights: [
      'Most refined version so far',
      'Better claw/clamp lessons',
      'Strong base for next iteration',
    ],
  },
];

export default function RobotTimeline() {
  return (
    <div className='grid gap-5 lg:grid-cols-2'>
      {ROBOT_NOTEBOOKS.map((r, idx) => (
        <MotionReveal key={`${r.version}-${idx}`} delay={0.03 * idx}>
          <article className='rounded-pixel session-card overflow-hidden h-full flex flex-col'>
            {/* 图片区域（完整展示，不裁切） */}
            <div className='p-4 pb-0'>
              <div className='relative overflow-hidden rounded-pixel border border-slate-300/80 bg-white/80 shadow-pixelSoft'>
                <div className='absolute inset-0 bg-pixel-grid opacity-25' />
                <div className='absolute inset-0 bg-gradient-to-br from-baby/10 via-transparent to-mint/10' />
                <div className='relative aspect-[16/10] p-3 sm:p-4'>
                  <Image
                    src={r.image}
                    alt={`${r.version} robot image`}
                    fill
                    sizes='(max-width: 1024px) 100vw, 50vw'
                    className='object-contain'
                    priority={idx < 2}
                  />
                </div>
              </div>
            </div>

            {/* 内容区 */}
            <div className='p-4 sm:p-5 flex-1 flex flex-col'>
              <div className='flex flex-wrap items-center gap-2'>
                <div className='font-[var(--font-pixel)] text-[10px] tracking-wider text-ink/70'>
                  {r.version} · {r.timeframe}
                </div>
                <div className='h-1.5 w-1.5 rounded-sm bg-baby-2 shadow-pixelSoft' />
                <div className='text-sm font-bold'>{r.title}</div>
              </div>

              <p className='mt-3 text-sm text-ink/70 leading-relaxed'>
                {r.summary}
              </p>

              <div className='mt-4 grid gap-3'>
                <NotebookFold
                  title='Design'
                  icon={<Wrench size={15} />}
                  defaultOpen
                >
                  <div className='grid gap-3'>
                    <NotebookPanel title='Problem stated in the game'>
                      <p>{r.designBrief.problem}</p>
                    </NotebookPanel>

                    <NotebookPanel title='Design statement'>
                      <p>{r.designBrief.statement}</p>
                    </NotebookPanel>

                    <NotebookPanel title='Constraints'>
                      <ul className='space-y-1'>
                        {r.designBrief.constraints.map((c) => (
                          <li key={c}>• {c}</li>
                        ))}
                      </ul>
                    </NotebookPanel>

                    <NotebookPanel title='Robot process'>
                      <div className='flex flex-wrap gap-2'>
                        {r.designBrief.process.map((step, i) => (
                          <span
                            key={`${step}-${i}`}
                            className='rounded-pixel border border-slate-300/70 bg-white/80 px-2.5 py-1 text-xs text-ink/75 shadow-pixelSoft'
                          >
                            {i + 1}. {step}
                          </span>
                        ))}
                      </div>
                    </NotebookPanel>
                  </div>
                </NotebookFold>

                <NotebookFold title='Testing' icon={<FlaskConical size={15} />}>
                  <NotebookPanel title='Testing summary / results'>
                    <p>{r.testing}</p>
                  </NotebookPanel>
                </NotebookFold>

                <NotebookFold
                  title='Takeaways'
                  icon={<NotebookPen size={15} />}
                >
                  <div className='grid gap-2'>
                    {r.takeaways.map((t, i) => (
                      <div
                        key={`${r.version}-takeaway-${i}`}
                        className='rounded-pixel border border-slate-300/70 bg-white/75 px-4 py-3 shadow-pixelSoft text-sm text-ink/75'
                      >
                        <span className='mr-2 font-semibold text-ink/80'>
                          •
                        </span>
                        {t}
                      </div>
                    ))}
                  </div>
                </NotebookFold>
              </div>

              <div className='mt-4'>
                <div className='text-xs font-semibold tracking-wide text-ink/60 uppercase'>
                  Key highlights
                </div>
                <ul className='mt-2 grid gap-2 text-sm'>
                  {r.highlights.map((h) => (
                    <li
                      key={h}
                      className='rounded-pixel border border-slate-300/70 bg-white/70 px-4 py-2 shadow-pixelSoft text-ink/75'
                    >
                      • {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='mt-auto h-2 bg-gradient-to-r from-mint/60 via-cloud to-baby/60' />
          </article>
        </MotionReveal>
      ))}
    </div>
  );
}

function NotebookFold({
  title,
  icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className='group rounded-pixel border border-slate-300/70 bg-white/60 overflow-hidden'
    >
      <summary className='list-none cursor-pointer px-4 py-3 flex items-center justify-between gap-3'>
        <div className='flex items-center gap-2 min-w-0'>
          <span className='inline-flex h-7 w-7 items-center justify-center rounded-pixel border border-slate-300/70 bg-white/80 text-ink/70 shrink-0'>
            {icon}
          </span>
          <span className='text-sm font-semibold text-ink/85'>{title}</span>
        </div>

        <ChevronDown className='h-4 w-4 text-ink/55 transition-transform group-open:rotate-180 shrink-0' />
      </summary>

      <div className='px-4 pb-4'>{children}</div>
    </details>
  );
}

function NotebookPanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className='rounded-pixel border border-slate-300/70 bg-white/75 px-4 py-3 shadow-pixelSoft'>
      <div className='text-xs font-semibold tracking-wide text-ink/60 uppercase'>
        {title}
      </div>
      <div className='mt-2 text-sm text-ink/75 leading-relaxed'>{children}</div>
    </div>
  );
}
