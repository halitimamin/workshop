import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layers,
  Laptop,
  GitBranch,
  Globe,
  Database,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Download,
} from 'lucide-react';
import { CustomSlideKind } from '../../../data/programSlidesData';

export type WorkflowSlideKind = Extract<
  CustomSlideKind,
  'workflow-tools-map' | 'workflow-ready-checkpoint'
>;

interface WorkflowStepSlidesProps {
  kind: WorkflowSlideKind;
  revealStep: number;
  onJumpToRequirements?: () => void;
}

/* ============================================================================
 * ISOMETRIC 3D HELPERS FOR RIGHT-SIDE LIVE SYSTEM (fits cleanly beside Programmer)
 * ============================================================================ */
const ORIGIN_X = 656;
const ORIGIN_Y = 236;
const SCALE = 14.2;

const iso = (u: number, v: number, z = 0): [number, number] => [
  ORIGIN_X + (u + v) * SCALE,
  ORIGIN_Y + (v - u) * (SCALE / 2) - z * SCALE,
];

const poly = (pts: [number, number][]): string =>
  pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

const dropSpring = {
  type: 'spring' as const,
  stiffness: 330,
  damping: 26,
};

const fastExit = {
  opacity: 0,
  scale: 0.96,
  transition: { duration: 0.15 },
};

interface IsoBoxProps {
  u1: number;
  u2: number;
  v1: number;
  v2: number;
  z1: number;
  z2: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke?: string;
  strokeWidth?: number;
  shadow?: boolean;
}

const IsoBox: React.FC<IsoBoxProps> = ({
  u1,
  u2,
  v1,
  v2,
  z1,
  z2,
  topFill,
  leftFill,
  rightFill,
  stroke = '#093316',
  strokeWidth = 2.1,
  shadow = true,
}) => {
  const b00 = iso(u1, v1, z1);
  const b10 = iso(u2, v1, z1);
  const b11 = iso(u2, v2, z1);
  const b01 = iso(u1, v2, z1);

  const t00 = iso(u1, v1, z2);
  const t10 = iso(u2, v1, z2);
  const t11 = iso(u2, v2, z2);
  const t01 = iso(u1, v2, z2);

  const shPts = [
    iso(u1 - 0.14, v1 + 0.16, 0),
    iso(u2 - 0.14, v1 + 0.16, 0),
    iso(u2 + 0.22, v2 + 0.24, 0),
    iso(u1 + 0.22, v2 + 0.24, 0),
  ];

  return (
    <g>
      {shadow && <polygon points={poly(shPts)} fill="#093316" fillOpacity="0.11" />}
      <polygon
        points={poly([b00, b01, t01, t00])}
        fill={leftFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <polygon
        points={poly([b01, b11, t11, t01])}
        fill={rightFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <polygon
        points={poly([t00, t10, t11, t01])}
        fill={topFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </g>
  );
};

const MiniUserPawn: React.FC<{ u: number; v: number; z: number; color: string }> = ({
  u,
  v,
  z,
  color,
}) => {
  const [cx, cy] = iso(u, v, z);
  return (
    <g>
      <ellipse cx={cx} cy={cy + 0.8} rx="5.8" ry="2.7" fill="#093316" fillOpacity="0.15" />
      <path
        d={`M ${cx - 5} ${cy} C ${cx - 5} ${cy - 8.5}, ${cx - 3.4} ${cy - 12.5}, ${cx} ${cy - 12.5} C ${cx + 3.4} ${cy - 12.5}, ${cx + 5} ${cy - 8.5}, ${cx + 5} ${cy} C ${cx + 2.4} ${cy + 1.8}, ${cx - 2.4} ${cy + 1.8}, ${cx - 5} ${cy} Z`}
        fill={color}
        stroke="#093316"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy - 16.5} r="4.1" fill="#FFFFFF" stroke="#093316" strokeWidth="1.7" />
    </g>
  );
};

/* ============================================================================
 * SLIDE 1: FULL 3D SYSTEM + PROGRAMMER (VS CODE & OPENCODE) + CIRCLED SYSTEM
 *          + GIT/GITHUB BRIDGE + NETLIFY ON UI + SUPABASE ON SERVER
 * ============================================================================ */
const MAP_DESCRIPTIONS = [
  {
    step: 1,
    label: '1. Full Web System Design',
    desc: 'Here is our complete 3D web system (Clients → UI ⇄ API ⇄ 24h Server & Database).',
    icon: <Layers className="w-4 h-4" />,
  },
  {
    step: 2,
    label: '2. Programmer + VS Code & OpenCode',
    desc: 'You build, prompt, and test code locally using VS Code and OpenCode (or any AI coding agent).',
    icon: <Laptop className="w-4 h-4" />,
  },
  {
    step: 3,
    label: '3. Live System Circle + Git & GitHub Pipeline',
    desc: 'Git & GitHub sit right on the bridge connecting the Programmer to the circled Live System.',
    icon: <GitBranch className="w-4 h-4" />,
  },
  {
    step: 4,
    label: '4. Netlify Powers the UI Interface',
    desc: 'Netlify takes your frontend from GitHub and hosts the live UI Screen over HTTPS.',
    icon: <Globe className="w-4 h-4" />,
  },
  {
    step: 5,
    label: '5. Supabase Powers the 24h Server & Database',
    desc: 'Supabase runs your always-on 24h backend logic, auth, APIs, and PostgreSQL DB.',
    icon: <Database className="w-4 h-4" />,
  },
];

const Slide1ToolsOnSystemMap: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  // Subtle isometric floor grid under the Live System
  const gridLines: React.ReactNode[] = [];
  for (let u = -16; u <= 14; u += 2) {
    const [x1, y1] = iso(u, -8, 0);
    const [x2, y2] = iso(u, 8, 0);
    gridLines.push(
      <line key={`gu-${u}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#093316" strokeOpacity="0.05" strokeWidth="1" />
    );
  }
  for (let v = -8; v <= 8; v += 2) {
    const [x1, y1] = iso(-16, v, 0);
    const [x2, y2] = iso(14, v, 0);
    gridLines.push(
      <line key={`gv-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#093316" strokeOpacity="0.05" strokeWidth="1" />
    );
  }

  const clients = [
    { u: -10.8, v: -1.5, color: '#C4B5FD' },
    { u: -10.8, v: 0.0, color: '#93C5FD' },
    { u: -12.3, v: -1.5, color: '#FDE68A' },
    { u: -10.8, v: 1.5, color: '#86EFAC' },
    { u: -12.3, v: 0.0, color: '#FCA5A5' },
    { u: -13.8, v: -1.5, color: '#93C5FD' },
    { u: -12.3, v: 1.5, color: '#C4B5FD' },
    { u: -13.8, v: 0.0, color: '#76F512' },
    { u: -13.8, v: 1.5, color: '#FDBA74' },
  ];

  // Big UI Screen coordinates
  const scrBL = iso(-8.0, -3.0, 0.8);
  const scrBR = iso(-8.0, 3.0, 0.8);
  const scrTL = iso(-8.0, -3.0, 6.2);
  const scrTR = iso(-8.0, 3.0, 6.2);
  const scrBackTL = iso(-7.45, -3.0, 6.2);
  const scrBackTR = iso(-7.45, 3.0, 6.2);
  const scrBackBR = iso(-7.45, 3.0, 0.8);

  const uiBL = iso(-8.0, -2.7, 1.1);
  const uiBR = iso(-8.0, 2.7, 1.1);
  const uiTL = iso(-8.0, -2.7, 5.4);
  const uiTR = iso(-8.0, 2.7, 5.4);

  const apiReqStart = iso(-7.1, -0.6, 0.5);
  const apiReqEnd = iso(4.1, -0.6, 0.5);
  const apiResStart = iso(4.1, 0.6, 0.5);
  const apiResEnd = iso(-7.1, 0.6, 0.5);
  const apiBadgePos = iso(-0.8, 0, 1.9);

  const logicCenterTop = iso(7.7, -2.5, 3.05);
  const logicPillPos = iso(5.4, -2.5, 0.45);
  const sqlStart = iso(7.7, -0.6, 1.4);
  const sqlEnd = iso(7.7, 1.35, 1.4);
  const [dbCx, dbCyBottom] = iso(7.7, 2.75, 0.55);
  const dbRx = 29;
  const dbRy = 14.5;
  const dbH = 38;
  const dbCyTop = dbCyBottom - dbH;

  const clientsPillPos = iso(-14.5, 2.5, -0.4);

  const currentDesc = MAP_DESCRIPTIONS[Math.min(revealStep, 5) - 1] ?? MAP_DESCRIPTIONS[0];

  return (
    <div className="w-full h-full min-h-0 flex flex-col justify-between gap-2">
      {/* Compact Single-Row Header */}
      <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 px-1 flex-shrink-0">
        <div className="min-w-0">
          <h3 className="font-sans font-black text-base sm:text-lg text-forest-darkest tracking-tight leading-tight">
            Where Every Tool Lives in Our System Design
          </h3>
          <p className="text-[11px] font-bold text-muted truncate">
            Programmer (VS Code + OpenCode) ─▶ Git &amp; GitHub ─▶ Live System (Netlify + Supabase)
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-1 flex-shrink-0">
          {['System', 'Programmer', 'Git/GitHub', 'Netlify UI', 'Supabase'].map((name, idx) => {
            const active = idx + 1 <= revealStep;
            const current = idx + 1 === revealStep;
            return (
              <span
                key={name}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-black border whitespace-nowrap transition-all ${
                  current
                    ? 'bg-neon text-forest-darkest border-forest shadow-xs'
                    : active
                    ? 'bg-forest text-neon border-forest'
                    : 'bg-forest-surface text-muted border-forest/15'
                }`}
              >
                {idx + 1}. {name}
              </span>
            );
          })}
        </div>
      </div>

      {/* Main Architecture Mapping SVG Stage */}
      <div className="relative flex-1 min-h-0 w-full rounded-2xl border-2 border-forest/20 bg-[#FCFDF9] overflow-hidden flex items-center justify-center">
        <svg
          viewBox="12 6 948 426"
          className="w-full h-full select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="step5ScreenGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1FBF0" />
            </linearGradient>
            <linearGradient id="step5ServerGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F2FFF0" />
              <stop offset="100%" stopColor="#DCFCE7" />
            </linearGradient>
          </defs>

          {/* Subtle Isometric Grid under System */}
          <g>{gridLines}</g>

          {/* ============================================================== */}
          {/* REVEAL 3: DASHED CIRCLE / OVAL ENCLOSING THE LIVE SYSTEM       */}
          {/* ============================================================== */}
          <AnimatePresence>
            {revealStep >= 3 && (
              <motion.g
                key="live-system-circle"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={fastExit}
                transition={dropSpring}
                style={{ transformOrigin: '662px 224px' }}
              >
                {/* Soft Glowing Backdrop Circle */}
                <ellipse
                  cx="664"
                  cy="224"
                  rx="288"
                  ry="202"
                  fill="#76F512"
                  fillOpacity="0.045"
                  stroke="#093316"
                  strokeWidth="2.8"
                  strokeDasharray="10 7"
                />
                {/* Top Label on the System Circle */}
                <g transform="translate(598, 10)">
                  <rect
                    x="0"
                    y="0"
                    width="132"
                    height="24"
                    rx="12"
                    fill="#093316"
                    stroke="#76F512"
                    strokeWidth="2"
                  />
                  <text
                    x="66"
                    y="15.5"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="900"
                    fontSize="10.5"
                    fill="#76F512"
                  >
                    LIVE SYSTEM
                  </text>
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* ============================================================== */}
          {/* REVEAL 3: LINE BETWEEN PROGRAMMER & CIRCLED SYSTEM (GIT + GITHUB) */}
          {/* ============================================================== */}
          <AnimatePresence>
            {revealStep >= 3 && (
              <motion.g
                key="git-github-bridge"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={fastExit}
                transition={{ duration: 0.3 }}
              >
                {/* Connecting Pipeline Line */}
                <motion.line
                  x1="218"
                  y1="224"
                  x2="374"
                  y2="224"
                  stroke="#093316"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4 }}
                />
                {/* Arrowhead entering the System Circle */}
                <polygon
                  points="378,224 364,216 364,232"
                  fill="#76F512"
                  stroke="#093316"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Animated Commit Packet gliding from Programmer -> Live System */}
                <motion.circle
                  cy="224"
                  r="5.5"
                  fill="#76F512"
                  stroke="#093316"
                  strokeWidth="2"
                  animate={{ cx: [226, 366] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: 'linear' }}
                />

                {/* Tool Badge 1 ON the Line: GIT */}
                <g transform="translate(226, 166)">
                  <motion.g
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ ...dropSpring, delay: 0.1 }}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="76"
                      height="36"
                      rx="12"
                      fill="#FFFFFF"
                      stroke="#093316"
                      strokeWidth="2.4"
                    />
                    <image href="/assets/stickers/git.svg" x="9" y="7" width="22" height="22" />
                    <text
                      x="52"
                      y="22.5"
                      textAnchor="middle"
                      fontFamily="Inter, sans-serif"
                      fontWeight="900"
                      fontSize="12"
                      fill="#061A0C"
                    >
                      Git
                    </text>
                  </motion.g>
                </g>

                {/* Tool Badge 2 ON the Line: GITHUB */}
                <g transform="translate(264, 242)">
                  <motion.g
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ ...dropSpring, delay: 0.2 }}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="98"
                      height="36"
                      rx="12"
                      fill="#093316"
                      stroke="#76F512"
                      strokeWidth="2.4"
                    />
                    <rect x="8" y="6" width="24" height="24" rx="7" fill="#FFFFFF" />
                    <image href="/assets/stickers/github.svg" x="11" y="9" width="18" height="18" />
                    <text
                      x="64"
                      y="22.5"
                      textAnchor="middle"
                      fontFamily="Inter, sans-serif"
                      fontWeight="900"
                      fontSize="11.5"
                      fill="#76F512"
                    >
                      GitHub
                    </text>
                  </motion.g>
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* ============================================================== */}
          {/* REVEAL 2: PROGRAMMER WORKSTATION WITH VS CODE & OPENCODE       */}
          {/* ============================================================== */}
          <AnimatePresence>
            {revealStep >= 2 && (
              <motion.g
                key="programmer-workstation"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={fastExit}
                transition={dropSpring}
              >
                {/* Workstation Shadow + Neo-Brutalist Card */}
                <rect x="26" y="74" width="192" height="304" rx="24" fill="#061A0C" />
                <rect
                  x="22"
                  y="68"
                  width="192"
                  height="304"
                  rx="24"
                  fill="#F6FBF4"
                  stroke="#093316"
                  strokeWidth="3"
                />

                {/* Top Badge: PROGRAMMER */}
                <rect x="52" y="54" width="132" height="26" rx="13" fill="#093316" stroke="#76F512" strokeWidth="2.2" />
                <text
                  x="118"
                  y="71"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="900"
                  fontSize="11"
                  fill="#76F512"
                >
                  PROGRAMMER
                </text>

                {/* Cute Illustrated Programmer Character */}
                <g transform="translate(58, 92)">
                  <circle cx="60" cy="56" r="46" fill="#FFFFFF" stroke="#093316" strokeWidth="2.8" />
                  <circle cx="60" cy="56" r="37" fill="#76F512" fillOpacity="0.2" />
                  {/* Hoodie Torso */}
                  <path
                    d="M 32 96 C 32 74, 42 66, 60 66 C 78 66, 88 74, 88 96 Z"
                    fill="#76F512"
                    stroke="#093316"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <rect x="47" y="79" width="26" height="12" rx="4" fill="#093316" />
                  <text
                    x="60"
                    y="88"
                    textAnchor="middle"
                    fill="#76F512"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="900"
                    fontSize="7.5"
                  >
                    DEV
                  </text>
                  {/* Neck & Head */}
                  <rect x="55" y="57" width="10" height="10" rx="4" fill="#FDE6C9" stroke="#093316" strokeWidth="2.4" />
                  <circle cx="60" cy="43" r="17" fill="#FDE6C9" stroke="#093316" strokeWidth="2.8" />
                  <path
                    d="M 43 42 C 43 26, 55 21, 68 24 C 76 26, 79 33, 77 42 C 73 34, 65 32, 56 33 C 49 34, 46 38, 43 42 Z"
                    fill="#093316"
                  />
                  {/* Glasses */}
                  <rect x="48" y="39" width="9.5" height="7.5" rx="2.5" fill="#FFFFFF" stroke="#093316" strokeWidth="2" />
                  <rect x="62.5" y="39" width="9.5" height="7.5" rx="2.5" fill="#FFFFFF" stroke="#093316" strokeWidth="2" />
                  <line x1="57.5" y1="42.5" x2="62.5" y2="42.5" stroke="#093316" strokeWidth="2" />
                  <circle cx="52.7" cy="42.7" r="1.5" fill="#093316" />
                  <circle cx="67.2" cy="42.7" r="1.5" fill="#093316" />
                  {/* Smile */}
                  <path d="M 55 51 Q 60 55 65 51" stroke="#093316" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                </g>

                {/* Tool Pill 1: VS Code */}
                <g transform="translate(36, 212)">
                  <rect
                    x="0"
                    y="0"
                    width="164"
                    height="48"
                    rx="14"
                    fill="#FFFFFF"
                    stroke="#093316"
                    strokeWidth="2.4"
                  />
                  <rect x="8" y="8" width="32" height="32" rx="9" fill="#F6FBF4" stroke="#093316" strokeWidth="1.5" />
                  <image href="/assets/stickers/vscode.svg" x="13" y="13" width="22" height="22" />
                  <text x="50" y="22" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="12.5" fill="#061A0C">
                    VS Code
                  </text>
                  <text x="50" y="37" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9.5" fill="#4A5D50">
                    IDE + Live Server
                  </text>
                </g>

                {/* Tool Pill 2: OpenCode */}
                <g transform="translate(36, 272)">
                  <rect
                    x="0"
                    y="0"
                    width="164"
                    height="52"
                    rx="14"
                    fill="#093316"
                    stroke="#76F512"
                    strokeWidth="2.4"
                  />
                  <rect x="8" y="10" width="32" height="32" rx="9" fill="#FFFFFF" />
                  <image href="/assets/stickers/opencode.svg" x="13" y="15" width="22" height="22" />
                  <text x="50" y="24" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="12.5" fill="#76F512">
                    OpenCode
                  </text>
                  <text x="50" y="39" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9.2" fill="#DCFCE7">
                    or Any AI Coding Agent
                  </text>
                </g>

                <text
                  x="118"
                  y="350"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="900"
                  fontSize="9.5"
                  fill="#4A5D50"
                >
                  LOCAL LAPTOP SETUP
                </text>
              </motion.g>
            )}
          </AnimatePresence>

          {/* ============================================================== */}
          {/* REVEAL 1 (ALWAYS VISIBLE): FULL 3D ISOMETRIC SYSTEM DESIGN     */}
          {/* ============================================================== */}
          <motion.g
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={dropSpring}
          >
            {/* 1. SERVER 24H PLATFORM + CODE LOGIC + DATABASE */}
            <g>
              <IsoBox
                u1={4.1}
                u2={11.4}
                v1={-5.0}
                v2={5.1}
                z1={0}
                z2={0.42}
                topFill="url(#step5ServerGrad)"
                leftFill="#BBF7D0"
                rightFill="#86EFAC"
                stroke={revealStep >= 5 ? '#34A853' : '#093316'}
                strokeWidth={revealStep >= 5 ? 3 : 2.2}
              />

              {/* Subtle Highlight Halo around Server Platform when Supabase appears (Reveal 5) */}
              {revealStep >= 5 && (
                <polygon
                  points={poly([
                    iso(4.1, -5.0, 0.44),
                    iso(11.4, -5.0, 0.44),
                    iso(11.4, 5.1, 0.44),
                    iso(4.1, 5.1, 0.44),
                  ])}
                  fill="#76F512"
                  fillOpacity="0.16"
                  stroke="#76F512"
                  strokeWidth="2.5"
                />
              )}

              {/* Code Logic Server Cube */}
              <IsoBox
                u1={5.8}
                u2={9.6}
                v1={-4.2}
                v2={-0.6}
                z1={0.44}
                z2={3.05}
                topFill="#DBEAFE"
                leftFill="#BFDBFE"
                rightFill="#93C5FD"
                strokeWidth={2.2}
              />
              {/* Server Rack Mini Icon */}
              <g transform={`translate(${logicCenterTop[0]}, ${logicCenterTop[1] - 1})`}>
                <rect x="-14" y="-8" width="28" height="7.5" rx="2.5" fill="#FFFFFF" stroke="#093316" strokeWidth="1.7" />
                <circle cx="-8.5" cy="-4.2" r="1.4" fill="#093316" />
                <line x1="-4" y1="-4.2" x2="9" y2="-4.2" stroke="#093316" strokeWidth="1.7" strokeLinecap="round" />
                <rect x="-14" y="2" width="28" height="7.5" rx="2.5" fill="#FFFFFF" stroke="#093316" strokeWidth="1.7" />
                <circle cx="-8.5" cy="5.8" r="1.4" fill="#76F512" stroke="#093316" strokeWidth="0.9" />
                <line x1="-4" y1="5.8" x2="9" y2="5.8" stroke="#093316" strokeWidth="1.7" strokeLinecap="round" />
              </g>
              {/* Code Logic Pill */}
              <g transform={`translate(${logicPillPos[0] - 42}, ${logicPillPos[1] + 5})`}>
                <rect x="0" y="0" width="84" height="20" rx="10" fill="#FFFFFF" stroke="#093316" strokeWidth="1.8" />
                <text x="42" y="13.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="9.5" fill="#061A0C">
                  &lt;/&gt; Code Logic
                </text>
              </g>

              {/* SQL Link */}
              <line
                x1={sqlStart[0]}
                y1={sqlStart[1]}
                x2={sqlEnd[0]}
                y2={sqlEnd[1]}
                stroke="#093316"
                strokeWidth="2.4"
                strokeDasharray="4 3"
              />
              <motion.circle
                r="3.5"
                fill="#76F512"
                stroke="#093316"
                strokeWidth="1.4"
                animate={{
                  cx: [sqlStart[0], sqlEnd[0], sqlStart[0]],
                  cy: [sqlStart[1], sqlEnd[1], sqlStart[1]],
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* 3D Database Cylinder */}
              <g>
                <ellipse cx={dbCx + 2} cy={dbCyBottom + 3} rx={dbRx + 3} ry={dbRy + 2} fill="#093316" fillOpacity="0.14" />
                <path
                  d={`M ${dbCx - dbRx} ${dbCyTop} L ${dbCx - dbRx} ${dbCyBottom} A ${dbRx} ${dbRy} 0 0 0 ${dbCx + dbRx} ${dbCyBottom} L ${dbCx + dbRx} ${dbCyTop} Z`}
                  fill="#B9F5A8"
                  stroke="#093316"
                  strokeWidth="2.2"
                />
                <path
                  d={`M ${dbCx - dbRx} ${dbCyTop + 13} A ${dbRx} ${dbRy} 0 0 0 ${dbCx + dbRx} ${dbCyTop + 13}`}
                  fill="none"
                  stroke="#093316"
                  strokeWidth="1.8"
                />
                <path
                  d={`M ${dbCx - dbRx} ${dbCyTop + 25} A ${dbRx} ${dbRy} 0 0 0 ${dbCx + dbRx} ${dbCyTop + 25}`}
                  fill="none"
                  stroke="#093316"
                  strokeWidth="1.8"
                />
                <ellipse cx={dbCx} cy={dbCyTop} rx={dbRx} ry={dbRy} fill="#E9FFE0" stroke="#093316" strokeWidth="2.2" />
                <ellipse cx={dbCx} cy={dbCyTop} rx={dbRx - 9} ry={dbRy - 4.5} fill="#76F512" fillOpacity="0.45" stroke="#093316" strokeWidth="1.5" />

                <g transform={`translate(${dbCx - 38}, ${dbCyBottom + 11})`}>
                  <rect x="0" y="0" width="76" height="20" rx="10" fill="#FFFFFF" stroke="#093316" strokeWidth="1.8" />
                  <text x="38" y="13.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="9.8" fill="#061A0C">
                    Database
                  </text>
                </g>
              </g>

              {/* REVEAL 5: SUPABASE BADGE ABOVE 24H SERVER (Clear of Server Rack & Inside Ellipse) */}
              <g transform="translate(650, 48)">
                {revealStep >= 5 ? (
                  <motion.g
                    key="supabase-server-badge"
                    initial={{ scale: 0.7, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={dropSpring}
                  >
                    {/* Tiny connector stem pointing to 24h Server */}
                    <line
                      x1="84"
                      y1="38"
                      x2="84"
                      y2="46"
                      stroke="#093316"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <rect
                      x="0"
                      y="0"
                      width="176"
                      height="38"
                      rx="14"
                      fill="#093316"
                      stroke="#76F512"
                      strokeWidth="2.8"
                    />
                    <rect x="7" y="6" width="26" height="26" rx="8" fill="#FFFFFF" />
                    <image href="/assets/stickers/supabase.svg" x="11" y="10" width="18" height="18" />
                    <text
                      x="41"
                      y="17.5"
                      fontFamily="Inter, sans-serif"
                      fontWeight="900"
                      fontSize="11.5"
                      fill="#76F512"
                    >
                      Supabase
                    </text>
                    <text
                      x="41"
                      y="30"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="800"
                      fontSize="8.6"
                      fill="#DCFCE7"
                    >
                      24h Server · Auth · DB
                    </text>
                  </motion.g>
                ) : (
                  <g transform="translate(14, 10)">
                    <rect x="0" y="0" width="144" height="24" rx="12" fill="#093316" stroke="#76F512" strokeWidth="2" />
                    <circle cx="14" cy="12" r="3.6" fill="#76F512" />
                    <text x="24" y="15.5" fontFamily="JetBrains Mono, monospace" fontWeight="900" fontSize="9.5" fill="#FFFFFF">
                      SERVER · 24H
                    </text>
                  </g>
                )}
              </g>
            </g>

            {/* 2. API BIDIRECTIONAL BRIDGE */}
            <g>
              <line x1={apiReqStart[0]} y1={apiReqStart[1]} x2={apiReqEnd[0]} y2={apiReqEnd[1]} stroke="#093316" strokeWidth="2.6" strokeLinecap="round" />
              <line x1={apiResStart[0]} y1={apiResStart[1]} x2={apiResEnd[0]} y2={apiResEnd[1]} stroke="#4285F4" strokeWidth="2.6" strokeDasharray="5 3.5" strokeLinecap="round" />
              <motion.circle
                r="4.6"
                fill="#76F512"
                stroke="#093316"
                strokeWidth="1.8"
                animate={{
                  cx: [apiReqStart[0] + 32, apiReqEnd[0] - 8],
                  cy: [apiReqStart[1] - 16, apiReqEnd[1] + 4],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                r="4.4"
                fill="#4285F4"
                stroke="#093316"
                strokeWidth="1.6"
                animate={{
                  cx: [apiResStart[0] - 6, apiResEnd[0] + 44],
                  cy: [apiResStart[1] + 3, apiResEnd[1] - 22],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 1 }}
              />
              <g transform={`translate(${apiBadgePos[0] - 42}, ${apiBadgePos[1] - 12})`}>
                <rect x="0" y="0" width="84" height="23" rx="11.5" fill="#76F512" stroke="#093316" strokeWidth="2" />
                <text x="42" y="15" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="900" fontSize="9.5" fill="#061A0C">
                  ⇄ API
                </text>
              </g>
            </g>

            {/* 3. BIG 3D UI INTERFACE SCREEN */}
            <g>
              <IsoBox
                u1={-8.2}
                u2={-7.2}
                v1={-1.4}
                v2={1.4}
                z1={0.05}
                z2={0.42}
                topFill="#DCFCE7"
                leftFill="#093316"
                rightFill="#144F24"
                shadow={false}
              />
              <IsoBox
                u1={-7.9}
                u2={-7.5}
                v1={-0.32}
                v2={0.32}
                z1={0.42}
                z2={0.85}
                topFill="#093316"
                leftFill="#093316"
                rightFill="#061A0C"
                shadow={false}
              />
              <polygon points={poly([scrTL, scrBackTL, scrBackTR, scrTR])} fill="#144F24" stroke="#093316" strokeWidth="2.1" strokeLinejoin="round" />
              <polygon points={poly([scrTR, scrBackTR, scrBackBR, scrBR])} fill="#061A0C" stroke="#093316" strokeWidth="2.1" strokeLinejoin="round" />
              <polygon
                points={poly([scrTL, scrTR, scrBR, scrBL])}
                fill="#093316"
                stroke={revealStep >= 4 ? '#76F512' : '#093316'}
                strokeWidth={revealStep >= 4 ? 3.5 : 2.5}
                strokeLinejoin="round"
              />
              <polygon points={poly([uiTL, uiTR, uiBR, uiBL])} fill="url(#step5ScreenGrad)" stroke="#093316" strokeWidth="1.5" />
              {/* Mini UI Elements inside Screen */}
              <polygon
                points={poly([
                  iso(-8.0, -2.4, 1.45),
                  iso(-8.0, -0.8, 1.45),
                  iso(-8.0, -0.8, 5.0),
                  iso(-8.0, -2.4, 5.0),
                ])}
                fill="#DCFCE7"
                stroke="#093316"
                strokeWidth="1.2"
              />
              <polygon
                points={poly([
                  iso(-8.0, -0.4, 3.4),
                  iso(-8.0, 2.35, 3.4),
                  iso(-8.0, 2.35, 5.0),
                  iso(-8.0, -0.4, 5.0),
                ])}
                fill="#FFFFFF"
                stroke="#093316"
                strokeWidth="1.2"
              />
              <polygon
                points={poly([
                  iso(-8.0, -0.4, 1.55),
                  iso(-8.0, 1.5, 1.55),
                  iso(-8.0, 1.5, 2.65),
                  iso(-8.0, -0.4, 2.65),
                ])}
                fill="#76F512"
                stroke="#093316"
                strokeWidth="1.3"
              />

              {/* REVEAL 4: NETLIFY BADGE CLEARLY ABOVE THE UI SCREEN (Zero Overlap with API!) */}
              <g transform="translate(442, 134)">
                {revealStep >= 4 ? (
                  <motion.g
                    key="netlify-ui-badge"
                    initial={{ scale: 0.7, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={dropSpring}
                  >
                    {/* Tiny connector stem pointing straight onto the UI Screen top edge */}
                    <line
                      x1="88"
                      y1="38"
                      x2="96"
                      y2="58"
                      stroke="#093316"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <circle cx="96" cy="58" r="3.2" fill="#76F512" stroke="#093316" strokeWidth="1.5" />
                    <rect
                      x="0"
                      y="0"
                      width="156"
                      height="38"
                      rx="14"
                      fill="#76F512"
                      stroke="#093316"
                      strokeWidth="2.8"
                    />
                    <rect x="7" y="6" width="26" height="26" rx="8" fill="#FFFFFF" stroke="#093316" strokeWidth="1.4" />
                    <image href="/assets/stickers/netlify.svg" x="11" y="10" width="18" height="18" />
                    <text x="41" y="17.5" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="11.5" fill="#061A0C">
                      Netlify
                    </text>
                    <text x="41" y="30" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8.8" fill="#093316">
                      Hosts UI · HTTPS
                    </text>
                  </motion.g>
                ) : (
                  <g transform="translate(18, 18)">
                    <rect x="0" y="0" width="122" height="24" rx="12" fill="#FFFFFF" stroke="#093316" strokeWidth="2" />
                    <circle cx="14" cy="12" r="3.6" fill="#76F512" stroke="#093316" strokeWidth="1.2" />
                    <text x="68" y="15.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="10" fill="#061A0C">
                      UI Interface
                    </text>
                  </g>
                )}
              </g>
            </g>

            {/* 4. CLIENTS PLATFORM */}
            <g>
              <IsoBox
                u1={-15.0}
                u2={-9.8}
                v1={-2.7}
                v2={2.7}
                z1={0}
                z2={0.4}
                topFill="#FFFFFF"
                leftFill="#E2ECE4"
                rightFill="#CBDCD0"
                strokeWidth={2.1}
              />
              {clients.map((p) => (
                <MiniUserPawn key={`${p.u}-${p.v}`} u={p.u} v={p.v} z={0.42} color={p.color} />
              ))}
              <g transform={`translate(${clientsPillPos[0] - 54}, ${clientsPillPos[1] - 2})`}>
                <rect x="0" y="0" width="108" height="23" rx="11.5" fill="#FFFFFF" stroke="#093316" strokeWidth="2" />
                <circle cx="14" cy="11.5" r="3.5" fill="#4285F4" stroke="#093316" strokeWidth="1.2" />
                <text x="61" y="15" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="10.2" fill="#061A0C">
                  Clients
                </text>
              </g>
            </g>
          </motion.g>
        </svg>
      </div>

      {/* Dynamic Bottom Explanation Bar */}
      <motion.div
        key={currentDesc.step}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full rounded-2xl bg-forest-surface border-2 border-forest px-3.5 py-2 flex items-center gap-2.5 flex-shrink-0"
      >
        <div className="w-8 h-8 rounded-xl bg-neon text-forest-darkest border-2 border-forest flex items-center justify-center flex-shrink-0">
          {currentDesc.icon}
        </div>
        <div className="min-w-0">
          <span className="font-sans font-black text-xs sm:text-sm text-forest-darkest mr-2">
            {currentDesc.label}
          </span>
          <span className="text-[11px] sm:text-xs font-semibold text-muted">
            {currentDesc.desc}
          </span>
        </div>
      </motion.div>
    </div>
  );
};

/* ============================================================================
 * SLIDE 2: CHECKPOINT 5.1 — "I WILL CONTINUE ASSUMING YOU ALL DOWNLOADED THIS ALREADY"
 * ============================================================================ */
const READY_TOOLS = [
  { name: 'VS Code + Live Server', detail: 'Editor & local preview', icon: '/assets/stickers/vscode.svg' },
  { name: 'Git', detail: 'Installed & configured', icon: '/assets/stickers/git.svg' },
  { name: 'Node.js (LTS)', detail: 'node -v & npm -v ready', icon: '/assets/stickers/nodejs.svg' },
  { name: 'OpenCode + /connect', detail: 'Or any AI coding agent', icon: '/assets/stickers/opencode.svg' },
  { name: 'GitHub Account', detail: 'Signed in & verified', icon: '/assets/stickers/github.svg' },
  {
    name: 'Supabase & Netlify',
    detail: 'Free accounts via GitHub',
    icon: '/assets/stickers/supabase.svg',
    icon2: '/assets/stickers/netlify.svg',
  },
];

const Slide2ReadyCheckpoint: React.FC<{
  revealStep: number;
  onJumpToRequirements?: () => void;
}> = ({ revealStep, onJumpToRequirements }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center py-1">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={dropSpring}
        className="mb-4 sm:mb-5"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neon text-forest-darkest border-2 border-forest text-xs font-black uppercase tracking-wider mb-2.5 shadow-brutal-sm">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Checkpoint 5.1 · Pre-Build Check</span>
        </span>
        <h3 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-forest-darkest tracking-tight leading-tight mb-1.5">
          I Will Continue Assuming You{' '}
          <span className="relative inline-block">
            <span className="relative z-10">Already Downloaded</span>
            <span className="absolute -bottom-0.5 left-0 right-0 h-2.5 sm:h-3 bg-neon -z-0 -rotate-1 rounded-sm" />
          </span>{' '}
          All Tools!
        </h3>
        <p className="text-xs sm:text-sm font-semibold text-muted max-w-2xl mx-auto">
          From Step 06 onward we jump straight into building our real project live — confirm these 6 items are ready on your laptop:
        </p>
      </motion.div>

      {/* 6-Item Readiness Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 mb-4">
        {READY_TOOLS.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...dropSpring, delay: idx * 0.05 }}
            className="rounded-2xl bg-forest-surface border-2 border-forest p-3 shadow-brutal-sm flex items-center justify-between gap-2 text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white border border-forest/25 p-1.5 flex items-center justify-center flex-shrink-0 relative">
                {item.icon2 ? (
                  <div className="flex items-center -space-x-1">
                    <img src={item.icon} alt="Supabase" className="w-4 h-4 object-contain" />
                    <img src={item.icon2} alt="Netlify" className="w-4 h-4 object-contain" />
                  </div>
                ) : (
                  <img src={item.icon} alt={item.name} className="w-full h-full object-contain" />
                )}
              </div>
              <div className="min-w-0">
                <div className="font-sans font-black text-[12.5px] sm:text-[13px] text-forest-darkest leading-tight">
                  {item.name}
                </div>
                <div className="text-[10.5px] font-semibold text-muted leading-tight mt-0.5">
                  {item.detail}
                </div>
              </div>
            </div>
            <span
              title="Ready"
              className="w-6 h-6 rounded-full bg-neon border-[1.5px] border-forest text-forest-darkest flex items-center justify-center flex-shrink-0"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          </motion.div>
        ))}
      </div>

      {/* Reveal 2: Helpful Shortcut Banner to Requirements Guide */}
      <div className="w-full min-h-[72px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {revealStep >= 2 ? (
            <motion.div
              key="req-shortcut-banner"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={fastExit}
              transition={dropSpring}
              className="w-full rounded-2xl bg-forest text-white border-[3px] border-neon p-3.5 sm:p-4 shadow-brutal-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-neon text-forest-darkest flex items-center justify-center flex-shrink-0">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-sans font-black text-xs sm:text-sm text-white">
                    Missing a tool? Every 1-by-1 download guide is right below!
                  </div>
                  <div className="text-[11px] font-semibold text-forest-surface/85">
                    Check the <strong className="text-neon">Requirements to Start</strong> section for links &amp; copyable setup commands.
                  </div>
                </div>
              </div>

              {onJumpToRequirements && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onJumpToRequirements();
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-neon text-forest-darkest font-black text-xs border-2 border-white hover:bg-neon-light transition-colors flex-shrink-0 cursor-pointer"
                >
                  <span>Open Requirements</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="req-shortcut-wait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="px-5 py-2.5 rounded-xl border-2 border-dashed border-forest/25 bg-forest-surface/50 text-xs font-black text-muted"
            >
              Press Next or click slide to continue →
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ============================================================================
 * MAIN EXPORT ROUTER
 * ============================================================================ */
export const WorkflowStepSlides: React.FC<WorkflowStepSlidesProps> = ({
  kind,
  revealStep,
  onJumpToRequirements,
}) => {
  switch (kind) {
    case 'workflow-tools-map':
      return <Slide1ToolsOnSystemMap revealStep={revealStep} />;
    case 'workflow-ready-checkpoint':
      return (
        <Slide2ReadyCheckpoint
          revealStep={revealStep}
          onJumpToRequirements={onJumpToRequirements}
        />
      );
    default:
      return null;
  }
};
