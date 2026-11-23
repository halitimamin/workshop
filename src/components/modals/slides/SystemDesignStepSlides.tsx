import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Monitor, ArrowLeftRight, Server, Database, Clock } from 'lucide-react';

interface SystemDesignStepSlidesProps {
  revealStep: number;
}

/* ============================================================================
 * ISOMETRIC 3D PROJECTION HELPERS (2:1 Clean Isometric Ratio — designedtoscale style)
 *   u -> up-right   (+S, -S/2) : main flow axis (Clients -> UI -> API -> Server)
 *   v -> down-right (+S, +S/2) : width / depth axis
 *   z -> straight up (0, -S)   : vertical 3D height
 * ============================================================================ */
const ORIGIN_X = 450;
const ORIGIN_Y = 236;
const SCALE = 17.5;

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
  y: -12,
  transition: { duration: 0.15 },
};

/* Helper to render a crisp 3D isometric slab / block with 3 shaded faces */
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
  strokeWidth = 2.4,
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
    iso(u1 - 0.15, v1 + 0.18, 0),
    iso(u2 - 0.15, v1 + 0.18, 0),
    iso(u2 + 0.24, v2 + 0.26, 0),
    iso(u1 + 0.24, v2 + 0.26, 0),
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

/* Cute minimalist designedtoscale.app-style 3D user pawn figure */
const IsoUserPawn: React.FC<{ u: number; v: number; z: number; color: string; delay?: number }> = ({
  u,
  v,
  z,
  color,
  delay = 0,
}) => {
  const [cx, cy] = iso(u, v, z);
  return (
    <motion.g
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...dropSpring, delay }}
    >
      <ellipse cx={cx} cy={cy + 1} rx="7.2" ry="3.4" fill="#093316" fillOpacity="0.16" />
      <path
        d={`M ${cx - 6.2} ${cy} C ${cx - 6.2} ${cy - 10.5}, ${cx - 4.2} ${cy - 15.5}, ${cx} ${cy - 15.5} C ${cx + 4.2} ${cy - 15.5}, ${cx + 6.2} ${cy - 10.5}, ${cx + 6.2} ${cy} C ${cx + 3} ${cy + 2.4}, ${cx - 3} ${cy + 2.4}, ${cx - 6.2} ${cy} Z`}
        fill={color}
        stroke="#093316"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy - 20.5} r="5.1" fill="#FFFFFF" stroke="#093316" strokeWidth="2" />
    </motion.g>
  );
};

/* Iconic 3D Isometric Database Cylinder (Stacked Postgres Disks) */
const IsoDatabaseCylinder: React.FC<{ u: number; v: number; zBase: number }> = ({
  u,
  v,
  zBase,
}) => {
  const [cx, cyBottom] = iso(u, v, zBase);
  const rx = 36;
  const ry = 18;
  const h = 46;
  const cyTop = cyBottom - h;

  return (
    <g>
      {/* Ground shadow */}
      <ellipse cx={cx + 3} cy={cyBottom + 4} rx={rx + 4} ry={ry + 2} fill="#093316" fillOpacity="0.15" />

      {/* Main Cylinder Body */}
      <path
        d={`M ${cx - rx} ${cyTop} L ${cx - rx} ${cyBottom} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyBottom} L ${cx + rx} ${cyTop} Z`}
        fill="#B9F5A8"
        stroke="#093316"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Right-side subtle 3D depth shading */}
      <path
        d={`M ${cx} ${cyTop + ry} L ${cx} ${cyBottom + ry} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyBottom} L ${cx + rx} ${cyTop} A ${rx} ${ry} 0 0 1 ${cx} ${cyTop + ry} Z`}
        fill="#093316"
        fillOpacity="0.08"
      />

      {/* Middle Disk Rings */}
      <path
        d={`M ${cx - rx} ${cyTop + 15} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyTop + 15}`}
        fill="none"
        stroke="#093316"
        strokeWidth="2.1"
      />
      <path
        d={`M ${cx - rx} ${cyTop + 30} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyTop + 30}`}
        fill="none"
        stroke="#093316"
        strokeWidth="2.1"
      />

      {/* Pulsing Live Neon Data LEDs */}
      <motion.circle
        cx={cx - 17}
        cy={cyTop + 20}
        r="2.7"
        fill="#76F512"
        stroke="#093316"
        strokeWidth="1.2"
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />
      <motion.circle
        cx={cx - 17}
        cy={cyTop + 35}
        r="2.7"
        fill="#4285F4"
        stroke="#093316"
        strokeWidth="1.2"
        animate={{ opacity: [1, 0.45, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      {/* Top Disk Face */}
      <ellipse
        cx={cx}
        cy={cyTop}
        rx={rx}
        ry={ry}
        fill="#E9FFE0"
        stroke="#093316"
        strokeWidth="2.5"
      />
      <ellipse
        cx={cx}
        cy={cyTop}
        rx={rx - 11}
        ry={ry - 5.5}
        fill="#76F512"
        fillOpacity="0.45"
        stroke="#093316"
        strokeWidth="1.8"
      />

      {/* Crisp White Pill Badge for Database (zero border overlap!) */}
      <g transform={`translate(${cx - 46}, ${cyBottom + 14})`}>
        <rect
          x="0"
          y="0"
          width="92"
          height="24"
          rx="12"
          fill="#FFFFFF"
          stroke="#093316"
          strokeWidth="2.2"
        />
        <circle cx="14" cy="12" r="3.8" fill="#76F512" stroke="#093316" strokeWidth="1.3" />
        <text
          x="53"
          y="15.8"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontWeight="900"
          fontSize="11.5"
          fill="#061A0C"
        >
          Database
        </text>
      </g>
    </g>
  );
};

/* Reveal Step Legend / Caption Data */
const STEP_DESCRIPTIONS: {
  step: number;
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    step: 1,
    label: '1. Clients (Users)',
    desc: 'People on phones & laptops visiting your web app from anywhere in the world.',
    icon: <Users className="w-4 h-4" />,
  },
  {
    step: 2,
    label: '2. UI Interface (Big Screen)',
    desc: 'The visual Frontend screen right in front of clients where they read, click, and interact.',
    icon: <Monitor className="w-4 h-4" />,
  },
  {
    step: 3,
    label: '3. Server · Code Logic (Works 24h)',
    desc: 'Always-on 24/7 cloud computer that checks auth, enforces security rules, and runs backend logic.',
    icon: <Server className="w-4 h-4" />,
  },
  {
    step: 4,
    label: '4. Database (Inside 24h Server)',
    desc: 'Permanent cloud storage (PostgreSQL / Supabase) saving all accounts & data 24 hours a day.',
    icon: <Database className="w-4 h-4" />,
  },
  {
    step: 5,
    label: '5. <-- API --> Bridge',
    desc: 'Connects the UI Screen to the 24h Server — carrying JSON requests and bringing live responses back.',
    icon: <ArrowLeftRight className="w-4 h-4" />,
  },
];

export const SystemDesignStepSlides: React.FC<SystemDesignStepSlidesProps> = ({ revealStep }) => {
  // Isometric floor grid lines
  const gridLines: React.ReactNode[] = [];
  for (let u = -18; u <= 16; u += 2) {
    const [x1, y1] = iso(u, -10, 0);
    const [x2, y2] = iso(u, 10, 0);
    gridLines.push(
      <line key={`gu-${u}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#093316" strokeOpacity="0.065" strokeWidth="1" />
    );
  }
  for (let v = -10; v <= 10; v += 2) {
    const [x1, y1] = iso(-18, v, 0);
    const [x2, y2] = iso(16, v, 0);
    gridLines.push(
      <line key={`gv-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#093316" strokeOpacity="0.065" strokeWidth="1" />
    );
  }

  // 9 Clients positioned neatly in painter's order (back to front)
  const clientsData = [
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

  // Key isometric points for Big UI Screen (standing at u = -8.0 facing the clients)
  const scrBL = iso(-8.0, -3.1, 0.85);
  const scrBR = iso(-8.0, 3.1, 0.85);
  const scrTL = iso(-8.0, -3.1, 6.45);
  const scrTR = iso(-8.0, 3.1, 6.45);
  const scrBackTL = iso(-7.45, -3.1, 6.45);
  const scrBackTR = iso(-7.45, 3.1, 6.45);
  const scrBackBR = iso(-7.45, 3.1, 0.85);

  // Inner viewport of the Big UI Screen
  const uiBL = iso(-8.0, -2.8, 1.15);
  const uiBR = iso(-8.0, 2.8, 1.15);
  const uiTL = iso(-8.0, -2.8, 5.55);
  const uiTR = iso(-8.0, 2.8, 5.55);

  // Top browser chrome strip
  const barBL = iso(-8.0, -2.8, 5.55);
  const barBR = iso(-8.0, 2.8, 5.55);
  const barTL = iso(-8.0, -2.8, 6.18);
  const barTR = iso(-8.0, 2.8, 6.18);

  // Sidebar inside Screen
  const sideBL = iso(-8.0, -2.55, 1.45);
  const sideBR = iso(-8.0, -0.9, 1.45);
  const sideTL = iso(-8.0, -2.55, 5.25);
  const sideTR = iso(-8.0, -0.9, 5.25);

  // Main Panel Card + CTA Button inside Screen
  const card1BL = iso(-8.0, -0.5, 3.5);
  const card1BR = iso(-8.0, 2.5, 3.5);
  const card1TL = iso(-8.0, -0.5, 5.25);
  const card1TR = iso(-8.0, 2.5, 5.25);

  const btnBL = iso(-8.0, -0.5, 1.55);
  const btnBR = iso(-8.0, 1.45, 1.55);
  const btnTL = iso(-8.0, -0.5, 2.7);
  const btnTR = iso(-8.0, 1.45, 2.7);

  // API Bridge endpoints (from back of UI screen to front of Server platform)
  const apiReqStart = iso(-7.2, -0.65, 0.5);
  const apiReqEnd = iso(4.1, -0.65, 0.5);
  const apiResStart = iso(4.1, 0.65, 0.5);
  const apiResEnd = iso(-7.2, 0.65, 0.5);
  const apiBadgePos = iso(-0.8, -0.1, 2.0);

  // Server Platform Pill positions (zero overlap!)
  const serverBannerPos = iso(10.6, 0.8, 5.2);
  const uptimePillPos = iso(7.7, -3.2, 5.45);
  const logicCenterTop = iso(7.7, -2.5, 3.1);
  const logicPillPos = iso(5.4, -2.5, 0.5);
  const sqlStart = iso(7.7, -0.6, 1.45);
  const sqlEnd = iso(7.7, 1.35, 1.45);

  // Floating pill coordinates for Clients & UI Screen
  const clientsPillPos = iso(-14.6, 2.5, -0.45);
  const uiPillPos = iso(-8.0, -0.2, 7.2);

  const currentDesc = STEP_DESCRIPTIONS[Math.min(revealStep, 5) - 1] ?? STEP_DESCRIPTIONS[0];

  return (
    <div className="w-full h-full min-h-0 flex flex-col justify-between gap-2">
      {/* Compact Header */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-wrap items-center justify-between gap-2 px-1 flex-shrink-0"
      >
        <div>
          <h3 className="font-sans font-black text-lg sm:text-xl text-forest-darkest tracking-tight leading-tight">
            How a Web Application Works
          </h3>
          <p className="text-[11px] font-bold text-muted">
            Clients → UI Screen ⇄ API ⇄ Always-On 24h Server (Code Logic + Database)
          </p>
        </div>

        {/* Mini step tracker pills */}
        <div className="hidden sm:flex items-center gap-1.5">
          {['Clients', 'UI Screen', 'Server 24h', 'Database', 'API'].map((name, idx) => {
            const active = idx + 1 <= revealStep;
            const current = idx + 1 === revealStep;
            return (
              <span
                key={name}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-black border transition-all ${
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
      </motion.div>

      {/* ================================================================== */}
      {/* 3D ISOMETRIC SVG CANVAS (designedtoscale.app visual style)          */}
      {/* ================================================================== */}
      <div className="relative flex-1 min-h-0 w-full rounded-2xl border-2 border-forest/20 bg-[#FCFDF9] overflow-hidden flex items-center justify-center">
        <svg
          viewBox="60 12 780 416"
          className="w-full h-full select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="isoFloorFade" cx="50%" cy="52%" r="54%">
              <stop offset="0%" stopColor="#FCFDF9" stopOpacity="0" />
              <stop offset="80%" stopColor="#FCFDF9" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FCFDF9" stopOpacity="1" />
            </radialGradient>
            <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1FBF0" />
            </linearGradient>
            <linearGradient id="serverPadGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F2FFF0" />
              <stop offset="100%" stopColor="#DCFCE7" />
            </linearGradient>
          </defs>

          {/* 1. Isometric Floor Grid */}
          <g>{gridLines}</g>
          <rect x="60" y="12" width="780" height="416" fill="url(#isoFloorFade)" pointerEvents="none" />

          {/* ============================================================== */}
          {/* LAYER A (REVEAL 3 & 4): 24H SERVER PLATFORM ENCLOSURE          */}
          {/* ============================================================== */}
          <AnimatePresence>
            {revealStep >= 3 && (
              <motion.g
                key="iso-server-zone"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={fastExit}
                transition={dropSpring}
              >
                {/* Raised 3D Cloud Server Base Platform */}
                <IsoBox
                  u1={4.1}
                  u2={11.5}
                  v1={-5.0}
                  v2={5.1}
                  z1={0}
                  z2={0.42}
                  topFill="url(#serverPadGrad)"
                  leftFill="#BBF7D0"
                  rightFill="#86EFAC"
                  stroke="#093316"
                  strokeWidth={2.4}
                />

                {/* Dashed Cloud Boundary Inner Rim */}
                <polygon
                  points={poly([
                    iso(4.45, -4.6, 0.44),
                    iso(11.15, -4.6, 0.44),
                    iso(11.15, 4.7, 0.44),
                    iso(4.45, 4.7, 0.44),
                  ])}
                  fill="none"
                  stroke="#093316"
                  strokeOpacity="0.28"
                  strokeWidth="1.6"
                  strokeDasharray="6 5"
                />

                {/* Floating [● SERVER · WORKS 24H] Pill Badge (cleanly right-aligned) */}
                <g transform={`translate(${serverBannerPos[0] - 62}, ${serverBannerPos[1] - 10})`}>
                  <rect
                    x="0"
                    y="0"
                    width="180"
                    height="30"
                    rx="15"
                    fill="#093316"
                    stroke="#76F512"
                    strokeWidth="2.4"
                  />
                  <motion.circle
                    cx="17"
                    cy="15"
                    r="4.8"
                    fill="#76F512"
                    animate={{ opacity: [1, 0.35, 1], scale: [1, 1.25, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <text
                    x="29"
                    y="19.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="900"
                    fontSize="11.2"
                    fill="#FFFFFF"
                  >
                    SERVER · WORKS 24H
                  </text>
                </g>

                {/* ====================================================== */}
                {/* ELEMENT 4: 3D ISOMETRIC "CODE LOGIC" SERVER CUBE       */}
                {/* ====================================================== */}
                <g>
                  <IsoBox
                    u1={5.8}
                    u2={9.6}
                    v1={-4.2}
                    v2={-0.6}
                    z1={0.44}
                    z2={3.1}
                    topFill="#DBEAFE"
                    leftFill="#BFDBFE"
                    rightFill="#93C5FD"
                    stroke="#093316"
                    strokeWidth={2.5}
                  />

                  {/* Server Rack Mini Icon on Top Face (designedtoscale style) */}
                  <g transform={`translate(${logicCenterTop[0]}, ${logicCenterTop[1] - 2})`}>
                    <rect
                      x="-17"
                      y="-10"
                      width="34"
                      height="9.5"
                      rx="3"
                      fill="#FFFFFF"
                      stroke="#093316"
                      strokeWidth="2"
                    />
                    <circle cx="-10.5" cy="-5.2" r="1.7" fill="#093316" />
                    <line x1="-5" y1="-5.2" x2="11" y2="-5.2" stroke="#093316" strokeWidth="2" strokeLinecap="round" />

                    <rect
                      x="-17"
                      y="2.5"
                      width="34"
                      height="9.5"
                      rx="3"
                      fill="#FFFFFF"
                      stroke="#093316"
                      strokeWidth="2"
                    />
                    <circle cx="-10.5" cy="7.2" r="1.7" fill="#76F512" stroke="#093316" strokeWidth="1" />
                    <line x1="-5" y1="7.2" x2="11" y2="7.2" stroke="#093316" strokeWidth="2" strokeLinecap="round" />
                  </g>

                  {/* Live Status Uptime Pill cleanly positioned above-left of Code Logic Cube */}
                  <g transform={`translate(${uptimePillPos[0] - 88}, ${uptimePillPos[1] - 12})`}>
                    <rect
                      x="0"
                      y="0"
                      width="102"
                      height="22"
                      rx="11"
                      fill="#FFFFFF"
                      stroke="#093316"
                      strokeWidth="2"
                    />
                    <circle cx="12" cy="11" r="4" fill="#34A853" />
                    <rect x="21" y="8" width="44" height="6" rx="3" fill="#DCFCE7" />
                    <motion.rect
                      x="21"
                      y="8"
                      width="34"
                      height="6"
                      rx="3"
                      fill="#76F512"
                      animate={{ width: [24, 42, 30, 40, 24] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <text
                      x="71"
                      y="14.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="900"
                      fontSize="9.5"
                      fill="#061A0C"
                    >
                      24/7
                    </text>
                  </g>

                  {/* Crisp "</> Code Logic" Pill floating cleanly at base of Cube */}
                  <g transform={`translate(${logicPillPos[0] - 48}, ${logicPillPos[1] + 6})`}>
                    <rect
                      x="0"
                      y="0"
                      width="98"
                      height="24"
                      rx="12"
                      fill="#FFFFFF"
                      stroke="#093316"
                      strokeWidth="2.2"
                    />
                    <text
                      x="49"
                      y="15.8"
                      textAnchor="middle"
                      fontFamily="Inter, sans-serif"
                      fontWeight="900"
                      fontSize="11.2"
                      fill="#061A0C"
                    >
                      &lt;/&gt; Code Logic
                    </text>
                  </g>
                </g>

                {/* ====================================================== */}
                {/* ELEMENT 4: INTERNAL SQL LINK + 3D DATABASE CYLINDER    */}
                {/* ====================================================== */}
                <AnimatePresence>
                  {revealStep >= 4 && (
                    <motion.g
                      key="iso-database"
                      initial={{ opacity: 0, y: -22 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={fastExit}
                      transition={dropSpring}
                    >
                      {/* Animated SQL Query Line between Code Logic and Database */}
                      <line
                        x1={sqlStart[0]}
                        y1={sqlStart[1]}
                        x2={sqlEnd[0]}
                        y2={sqlEnd[1]}
                        stroke="#093316"
                        strokeWidth="3"
                        strokeDasharray="5 4"
                        strokeLinecap="round"
                      />
                      <motion.circle
                        r="4.4"
                        fill="#76F512"
                        stroke="#093316"
                        strokeWidth="1.8"
                        animate={{
                          cx: [sqlStart[0], sqlEnd[0], sqlStart[0]],
                          cy: [sqlStart[1], sqlEnd[1], sqlStart[1]],
                        }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      />

                      {/* 3D Isometric Stacked Database Cylinder */}
                      <IsoDatabaseCylinder u={7.7} v={2.75} zBase={0.55} />
                    </motion.g>
                  )}
                </AnimatePresence>
              </motion.g>
            )}
          </AnimatePresence>

          {/* ============================================================== */}
          {/* LAYER B (REVEAL 5): <-- API --> BIDIRECTIONAL 3D BRIDGE        */}
          {/* ============================================================== */}
          <AnimatePresence>
            {revealStep >= 5 && (
              <motion.g
                key="iso-api-bridge"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={fastExit}
                transition={{ duration: 0.3 }}
              >
                {/* Raised subtle 3D road deck under API lanes */}
                <polygon
                  points={poly([
                    iso(-7.2, -1.25, 0.1),
                    iso(4.1, -1.25, 0.1),
                    iso(4.1, 1.25, 0.1),
                    iso(-7.2, 1.25, 0.1),
                  ])}
                  fill="#F6FBF4"
                  stroke="#093316"
                  strokeOpacity="0.22"
                  strokeWidth="1.8"
                />

                {/* Request Track: UI ---> Server */}
                <motion.line
                  x1={apiReqStart[0]}
                  y1={apiReqStart[1]}
                  x2={apiReqEnd[0]}
                  y2={apiReqEnd[1]}
                  stroke="#093316"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4 }}
                />
                <polygon
                  points={`${apiReqEnd[0]},${apiReqEnd[1]} ${apiReqEnd[0] - 12},${apiReqEnd[1] + 1} ${apiReqEnd[0] - 6},${apiReqEnd[1] + 9}`}
                  fill="#76F512"
                  stroke="#093316"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />

                {/* Response Track: Server ---> UI */}
                <motion.line
                  x1={apiResStart[0]}
                  y1={apiResStart[1]}
                  x2={apiResEnd[0]}
                  y2={apiResEnd[1]}
                  stroke="#4285F4"
                  strokeWidth="3.2"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                />
                <polygon
                  points={`${apiResEnd[0] + 54},${apiResEnd[1] - 27} ${apiResEnd[0] + 66},${apiResEnd[1] - 28} ${apiResEnd[0] + 60},${apiResEnd[1] - 36}`}
                  fill="#4285F4"
                  stroke="#093316"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />

                {/* Animated Glowing JSON Request Packet (UI -> Server) */}
                <motion.circle
                  r="6.2"
                  fill="#76F512"
                  stroke="#093316"
                  strokeWidth="2.2"
                  animate={{
                    cx: [apiReqStart[0] + 44, apiReqEnd[0] - 10],
                    cy: [apiReqStart[1] - 22, apiReqEnd[1] + 5],
                  }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
                />

                {/* Animated Glowing JSON Response Packet (Server -> UI) */}
                <motion.circle
                  r="5.8"
                  fill="#4285F4"
                  stroke="#093316"
                  strokeWidth="2"
                  animate={{
                    cx: [apiResStart[0] - 8, apiResEnd[0] + 56],
                    cy: [apiResStart[1] + 4, apiResEnd[1] - 28],
                  }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 1.05 }}
                />

                {/* Center Floating Pill Badge positioned properly INSIDE static <g transform> */}
                <g transform={`translate(${apiBadgePos[0] - 58}, ${apiBadgePos[1] - 16})`}>
                  <motion.g
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ ...dropSpring, delay: 0.14 }}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="116"
                      height="30"
                      rx="15"
                      fill="#76F512"
                      stroke="#093316"
                      strokeWidth="2.5"
                    />
                    <text
                      x="58"
                      y="19.5"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="900"
                      fontSize="11.5"
                      fill="#061A0C"
                    >
                      ⇄ API · JSON
                    </text>
                  </motion.g>
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* ============================================================== */}
          {/* LAYER C (REVEAL 2): BIG 3D UI INTERFACE SCREEN FRONT OF CLIENTS */}
          {/* ============================================================== */}
          <AnimatePresence>
            {revealStep >= 2 && (
              <motion.g
                key="iso-ui-screen"
                initial={{ opacity: 0, y: -22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={fastExit}
                transition={dropSpring}
              >
                {/* Ground Shadow under Screen Pedestal */}
                <polygon
                  points={poly([
                    iso(-8.5, -2.4, 0),
                    iso(-6.9, -2.4, 0),
                    iso(-6.9, 2.4, 0),
                    iso(-8.5, 2.4, 0),
                  ])}
                  fill="#093316"
                  fillOpacity="0.14"
                />

                {/* 3D Display Pedestal Base */}
                <IsoBox
                  u1={-8.2}
                  u2={-7.2}
                  v1={-1.45}
                  v2={1.45}
                  z1={0.05}
                  z2={0.45}
                  topFill="#DCFCE7"
                  leftFill="#093316"
                  rightFill="#144F24"
                  shadow={false}
                />
                {/* Screen Neck Pillar */}
                <IsoBox
                  u1={-7.9}
                  u2={-7.5}
                  v1={-0.35}
                  v2={0.35}
                  z1={0.45}
                  z2={0.9}
                  topFill="#093316"
                  leftFill="#093316"
                  rightFill="#061A0C"
                  shadow={false}
                />

                {/* 3D Extruded Top & Right Bezel */}
                <polygon
                  points={poly([scrTL, scrBackTL, scrBackTR, scrTR])}
                  fill="#144F24"
                  stroke="#093316"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points={poly([scrTR, scrBackTR, scrBackBR, scrBR])}
                  fill="#061A0C"
                  stroke="#093316"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />

                {/* Main Big Screen Front Bezel Frame (Facing Clients!) */}
                <polygon
                  points={poly([scrTL, scrTR, scrBR, scrBL])}
                  fill="#093316"
                  stroke="#093316"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                {/* Inner White Glowing Browser Display */}
                <polygon
                  points={poly([uiTL, uiTR, uiBR, uiBL])}
                  fill="url(#screenGrad)"
                  stroke="#093316"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />

                {/* Top Browser Chrome Strip */}
                <polygon
                  points={poly([barTL, barTR, barBR, barBL])}
                  fill="#E8FCE2"
                  stroke="#093316"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />

                {/* Browser Window Dots (GDGC Red, Yellow, Green) */}
                {[-2.35, -1.85, -1.35].map((dv, idx) => {
                  const [dx, dy] = iso(-8.0, dv, 5.88);
                  const dotColors = ['#EA4335', '#FBBC04', '#34A853'];
                  return (
                    <circle
                      key={dv}
                      cx={dx}
                      cy={dy}
                      r="3.1"
                      fill={dotColors[idx]}
                      stroke="#093316"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* UI Sidebar Pane */}
                <polygon
                  points={poly([sideTL, sideTR, sideBR, sideBL])}
                  fill="#DCFCE7"
                  stroke="#093316"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />

                {/* UI Main Hero Card */}
                <polygon
                  points={poly([card1TL, card1TR, card1BR, card1BL])}
                  fill="#FFFFFF"
                  stroke="#093316"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                {/* Mini Neon Bar inside Screen Card */}
                <polygon
                  points={poly([
                    iso(-8.0, -0.2, 4.35),
                    iso(-8.0, 2.1, 4.35),
                    iso(-8.0, 2.1, 4.88),
                    iso(-8.0, -0.2, 4.88),
                  ])}
                  fill="#76F512"
                  stroke="#093316"
                  strokeWidth="1.2"
                />

                {/* Bright Interactive CTA Button on the Screen */}
                <motion.polygon
                  points={poly([btnTL, btnTR, btnBR, btnBL])}
                  fill="#76F512"
                  stroke="#093316"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  animate={{ fillOpacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Floating Pill Badge Above Big UI Screen */}
                <g transform={`translate(${uiPillPos[0] - 86}, ${uiPillPos[1] - 14})`}>
                  <rect
                    x="0"
                    y="0"
                    width="172"
                    height="28"
                    rx="14"
                    fill="#FFFFFF"
                    stroke="#093316"
                    strokeWidth="2.4"
                  />
                  <circle cx="16" cy="14" r="4.5" fill="#76F512" stroke="#093316" strokeWidth="1.4" />
                  <text
                    x="94"
                    y="18"
                    textAnchor="middle"
                    fontFamily="Inter, sans-serif"
                    fontWeight="900"
                    fontSize="11.5"
                    fill="#061A0C"
                  >
                    UI Interface (Frontend)
                  </text>
                </g>

                {/* Subtle Dashed Sightlines connecting Clients to Big Screen */}
                <line
                  x1={iso(-10.2, -1.2, 1.4)[0]}
                  y1={iso(-10.2, -1.2, 1.4)[1]}
                  x2={iso(-8.15, -1.2, 2.6)[0]}
                  y2={iso(-8.15, -1.2, 2.6)[1]}
                  stroke="#093316"
                  strokeOpacity="0.32"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <line
                  x1={iso(-10.2, 1.2, 1.4)[0]}
                  y1={iso(-10.2, 1.2, 1.4)[1]}
                  x2={iso(-8.15, 1.2, 2.6)[0]}
                  y2={iso(-8.15, 1.2, 2.6)[1]}
                  stroke="#093316"
                  strokeOpacity="0.32"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* ============================================================== */}
          {/* LAYER D (REVEAL 1): CLIENTS PLATFORM + 9 MINIMALIST USERS      */}
          {/* ============================================================== */}
          <motion.g
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={dropSpring}
          >
            {/* Raised Rounded-Look 3D Tile for Clients */}
            <IsoBox
              u1={-15.0}
              u2={-9.8}
              v1={-2.7}
              v2={2.7}
              z1={0}
              z2={0.42}
              topFill="#FFFFFF"
              leftFill="#E2ECE4"
              rightFill="#CBDCD0"
              stroke="#093316"
              strokeWidth={2.4}
            />

            {/* 9 Cute Isometric Users Standing on the Platform */}
            {clientsData.map((person, i) => (
              <IsoUserPawn
                key={`${person.u}-${person.v}`}
                u={person.u}
                v={person.v}
                z={0.45}
                color={person.color}
                delay={0.035 * i}
              />
            ))}

            {/* Floating Pill Label Below Clients (fully visible inside viewBox!) */}
            <g transform={`translate(${clientsPillPos[0] - 68}, ${clientsPillPos[1] - 4})`}>
              <rect
                x="0"
                y="0"
                width="136"
                height="27"
                rx="13.5"
                fill="#FFFFFF"
                stroke="#093316"
                strokeWidth="2.3"
              />
              <circle cx="17" cy="13.5" r="4.3" fill="#4285F4" stroke="#093316" strokeWidth="1.4" />
              <text
                x="76"
                y="17.5"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontWeight="900"
                fontSize="11.8"
                fill="#061A0C"
              >
                Clients (Users)
              </text>
            </g>
          </motion.g>
        </svg>
      </div>

      {/* ================================================================== */}
      {/* DYNAMIC BOTTOM EXPLANATION BAR (ALWAYS VISIBLE, UPDATES 1..5)      */}
      {/* ================================================================== */}
      <motion.div
        key={currentDesc.step}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full rounded-2xl bg-forest-surface border-2 border-forest px-3.5 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 flex-shrink-0"
      >
        <div className="flex items-center gap-2.5 min-w-0">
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
        </div>

        {revealStep >= 3 && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-forest text-neon font-mono font-black text-[10px] border border-forest flex-shrink-0 self-start sm:self-center">
            <Clock className="w-3 h-3" />
            <span>24h / Always On</span>
          </span>
        )}
      </motion.div>
    </div>
  );
};
