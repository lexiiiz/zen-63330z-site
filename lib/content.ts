/**
 * Edit this file to update all text and links.
 * Images:
 *  - Team avatars live in /public/team
 *  - Robot photos can live in /public/robots (create this folder and add your images)
 */

export const TEAM = {
  teamNumber: '63330Z',
  teamName: 'ZEN',
  subtitle: 'VEX IQ Robotics Competition',
  season: 'Mix & Match (2025–2026)',
  tagline: 'Stack Smart. Score Big. Stay ZEN.',
  organization: 'FS Education',
  city: 'New York, NY',
};

export const NAV = [
  { id: 'team', label: 'Team' },
  { id: 'competition', label: 'Competition' },
  { id: 'robots', label: 'Robots' },
  { id: 'videos', label: 'Videos' },
  { id: 'awards', label: 'Awards' },
];

export type Member = {
  name: string;
  grade?: string;
  experience?: string;
  roles: string[];
  bio: string;
  image: string;
  tags: string[];
};

export const MEMBERS: Member[] = [
  {
    name: 'Jason Zhou',
    grade: '7th grade',
    experience: '3 years',
    roles: ['Builder', 'Notebook Manager', 'Pit Scout'],
    bio: 'I got into VEX IQ during quarantine when I started taking programming classes. After COVID, I kept learning and worked my way into the competition program. VEX IQ pushed me to learn more and see more.',
    image: '/team/jason_avatar.png',
    tags: ['Notebook', 'Build', 'Pit'],
  },
  {
    name: 'Chen Gao',
    grade: '8th grade',
    experience: '3 years',
    roles: ['Driver', 'Programmer', 'Project Manager', 'Designer'],
    bio: 'I joined VEX IQ in 5th grade. VEX made everyday life more fun and meaningful. I was on 63330B and 63330D, and this year I’m on 63330Z. I hope we can work together and reach our common goals.',
    image: '/team/chen_avatar.png',
    tags: ['Driver', 'Code', 'Design'],
  },
  {
    name: 'Luyca Ni',
    grade: '9th grade',
    experience: '3 years',
    roles: ['Driver', 'Designer', 'Builder', 'Strategist'],
    bio: 'I joined VEX IQ in 6th grade. It’s been an amazing experience—building robots became a fun hobby for me. I’ve been on 63330B, 63330D, and now 63330Z.',
    image: '/team/luyca_avatar.png',
    tags: ['Strategy', 'Driver', 'Iterate'],
  },
  {
    name: 'Bentley Huang',
    grade: '7th grade',
    experience: '3 years',
    roles: ['Builder', 'Loader', 'Notebook Assistant'],
    bio: 'I joined VEX in 4th grade. VEX changed my life by letting me use my creativity to build robots. I hope we succeed together as a team.',
    image: '/team/bentley_avatar.png',
    tags: ['Build', 'Consistency', 'Support'],
  },
  {
    name: 'Jeffrey Zheng',
    grade: '9th grade',
    experience: '3 years',
    roles: ['Notebooker', 'Builder'],
    bio: 'I joined VEX in 7th grade. VEX helped me make friends across the state and world, and it pushed me out of my comfort zone while I learned more about STEM.',
    image: '/team/jeffrey_avatar.png',
    tags: ['Notebook', 'Build', 'STEM'],
  },
];

export const COMPETITION = {
  title: 'Matches, Skills, and Scoring',
  description:
    'A VEX IQ event includes Teamwork Matches (two teams on an alliance) and Skills runs (your robot alone). Our goal is to build a robot that scores reliably, drive smoothly under pressure, and improve every version through testing.',
  scoringNotes:
    'This page includes a **Mix & Match practice scorer** inspired by the VEX VIA style: drag Pins/Beams into goals to see a live score breakdown. (You can still adjust it later if official rules change.)',
};

export type ScoreItem = {
  key: string;
  label: string;
  points: number;
  hint?: string;
};

// NOTE: These are placeholders.
// Update them to match the official scoring for your season.
export const SCORE_ITEMS: {
  auto: ScoreItem[];
  driver: ScoreItem[];
  penalties: ScoreItem[];
} = {
  auto: [
    {
      key: 'auto_score',
      label: 'Autonomous: Score an object',
      points: 2,
      hint: 'TODO: Replace with real auto scoring',
    },
    {
      key: 'auto_bonus',
      label: 'Autonomous Bonus',
      points: 6,
      hint: 'TODO: Replace with real bonus rules',
    },
  ],
  driver: [
    {
      key: 'driver_obj_a',
      label: 'Driver: Objective A',
      points: 1,
      hint: 'TODO',
    },
    {
      key: 'driver_obj_b',
      label: 'Driver: Objective B',
      points: 3,
      hint: 'TODO',
    },
    {
      key: 'endgame',
      label: 'Endgame Action',
      points: 8,
      hint: 'TODO',
    },
  ],
  penalties: [
    {
      key: 'minor',
      label: 'Minor Penalty',
      points: -2,
      hint: 'TODO',
    },
    {
      key: 'major',
      label: 'Major Penalty',
      points: -6,
      hint: 'TODO',
    },
  ],
};

export type RobotVersion = {
  version: string;
  timeframe: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
};

export const ROBOTS: RobotVersion[] = [
  {
    version: 'V1',
    timeframe: 'TODO: Month / Event',
    title: 'First prototype',
    summary:
      'TODO: Describe what V1 focused on (e.g., basic scoring + stable driving).',
    highlights: [
      'TODO: Key mechanism',
      'TODO: What we tested',
      'TODO: What we learned',
    ],
    image: '/placeholders/robot-1.png',
  },
  {
    version: 'V2',
    timeframe: 'TODO: Month / Event',
    title: 'More consistent scoring',
    summary:
      'TODO: Describe the upgrade and how it improved match consistency.',
    highlights: ['TODO: Upgrade 1', 'TODO: Upgrade 2', 'TODO: Upgrade 3'],
    image: '/placeholders/robot-2.png',
  },
  {
    version: 'V3',
    timeframe: 'TODO: Month / Event',
    title: 'Competition-ready build',
    summary:
      'TODO: Describe the current version (reliability, speed, driver comfort).',
    highlights: ['TODO: Feature 1', 'TODO: Feature 2', 'TODO: Feature 3'],
    image: '/placeholders/robot-3.png',
  },
];

export const VIDEOS = {
  title: 'Featured Videos',
  description: 'Click the button on the right to visit our channel.',
  featuredVideoIds: ['RI9CBFDYAxI', 'ug5EaOn08Qc'],
  channelUrl: 'https://www.youtube.com/@BiggyTippy',
};

export type Award = {
  season: string;
  event: string;
  award: string;
  qualifiesFor?: string;
  code?: string;
};

export const AWARDS: Award[] = [
  {
    season: '2025–2026',
    event:
      'Hyundai Presents SCORE Showdown at Great Wolf Lodge (MS) — Signature Event',
    award: 'Build Award (VIQRC)',
    code: 'RE-VIQRC-25-9910',
  },
  {
    season: '2025–2026',
    event: 'PS/MS 124Q VEX IQ Mix & Match Qualifying Tournament: Blended',
    award: 'Excellence Award — Middle School (VIQRC)',
    qualifiesFor: 'Event Region Championship',
    code: 'RE-VIQRC-25-0488',
  },
  {
    season: '2025–2026',
    event: 'PS/MS 124Q VEX IQ Mix & Match Qualifying Tournament: Blended',
    award: 'Teamwork Champion Award (VIQRC)',
    qualifiesFor: 'Event Region Championship',
    code: 'RE-VIQRC-25-0488',
  },
  {
    season: '2025–2026',
    event: 'Huntington Robotics VEX IQ Mix & Match Tournament',
    award: 'Teamwork 2nd Place Award (VIQRC)',
    qualifiesFor: 'Event Region Championship',
    code: 'RE-VIQRC-26-3510',
  },
  {
    season: '2025–2026',
    event: 'Huntington Robotics VEX IQ Mix & Match Tournament',
    award: 'Robot Skills Champion (VIQRC)',
    qualifiesFor: 'Event Region Championship',
    code: 'RE-VIQRC-26-3510',
  },
  {
    season: '2025–2026',
    event: 'C2C VEX IQ Robotics Mix & Match Tournament',
    award: 'Excellence Award (VIQRC)',
    qualifiesFor: 'Event Region Championship',
    code: 'RE-VIQRC-25-3369',
  },
  {
    season: '2025–2026',
    event: 'PS/MS 124Q VEX IQ Mix & Match Qualifying Tournament INVITATIONAL',
    award: 'Teamwork Champion Award (VIQRC)',
    qualifiesFor: 'Event Region Championship',
    code: 'RE-VIQRC-25-3916',
  },
  {
    season: '2025–2026',
    event: 'PS/MS 124Q VEX IQ Mix & Match Qualifying Tournament INVITATIONAL',
    award: 'Robot Skills 2nd Place (VIQRC)',
    code: 'RE-VIQRC-25-3916',
  },
];

export const FOOTER = {
  note: "If you are interested in sponsoring our team, please email us at lexizzy1015@gmail.com. We'd be very glad to add your company information and website link here.",
};
