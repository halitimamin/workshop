import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  Clock,
  CreditCard,
  Wallet,
  Server,
  Code2,
  Package,
  UploadCloud,
  Globe,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Wrench,
  Monitor,
  Database,
  ArrowLeftRight,
} from 'lucide-react';
import { CustomSlideKind } from '../../../data/programSlidesData';

interface ChallengesStepSlidesProps {
  kind: Extract<
    CustomSlideKind,
    | 'challenges-intro'
    | 'challenges-problem-24h'
    | 'challenges-dev-steps'
    | 'challenges-tools-bridge'
  >;
  revealStep: number;
}

const popSpring = {
  type: 'spring' as const,
  stiffness: 350,
  damping: 26,
};

const fastExit = {
  opacity: 0,
  scale: 0.96,
  transition: { duration: 0.15 },
};

/* Custom Illustrated Beginner with Empty Wallet SVG (Problem #1) */
const EmptyWalletBeginnerSvg: React.FC = () => (
  <svg
    viewBox="0 0 180 165"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-28 h-28 sm:w-32 sm:h-32 select-none flex-shrink-0 drop-shadow-xs"
    aria-hidden="true"
  >
    <circle cx="90" cy="86" r="68" fill="#FEF2F2" stroke="#093316" strokeWidth="3.5" />
    <circle cx="90" cy="86" r="54" fill="#EA4335" fillOpacity="0.12" />

    {/* Floating Empty Wallet / 0$ Pill */}
    <motion.g
      animate={{ y: [0, -5, 0], rotate: [-4, 3, -4] }}
      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="112" y="18" width="52" height="26" rx="10" fill="#EA4335" stroke="#093316" strokeWidth="2.5" />
      <text
        x="138"
        y="35"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="900"
        fontSize="12"
      >
        $0
      </text>
    </motion.g>

    {/* Crossed Credit Card Badge */}
    <motion.g
      animate={{ y: [0, 4, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
    >
      <rect x="16" y="24" width="44" height="28" rx="7" fill="#FFFFFF" stroke="#093316" strokeWidth="2.5" />
      <rect x="16" y="31" width="44" height="6" fill="#093316" />
      <line x1="20" y1="22" x2="56" y2="54" stroke="#EA4335" strokeWidth="4" strokeLinecap="round" />
    </motion.g>

    {/* Student Torso */}
    <path
      d="M 48 150 C 48 118, 62 104, 90 104 C 118 104, 132 118, 132 150 Z"
      fill="#76F512"
      stroke="#093316"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <rect x="70" y="124" width="40" height="16" rx="6" fill="#093316" />
    <text
      x="90"
      y="135.5"
      textAnchor="middle"
      fill="#76F512"
      fontFamily="JetBrains Mono, monospace"
      fontWeight="900"
      fontSize="9"
    >
      STUDENT
    </text>

    {/* Neck & Head */}
    <rect x="82" y="90" width="16" height="16" rx="6" fill="#FDE6C9" stroke="#093316" strokeWidth="3.5" />
    <circle cx="90" cy="68" r="26" fill="#FDE6C9" stroke="#093316" strokeWidth="4" />
    <path
      d="M 64 66 C 64 43, 82 36, 102 40 C 115 43, 119 54, 116 66 C 110 55, 98 52, 84 54 C 73 55, 68 60, 64 66 Z"
      fill="#093316"
    />

    {/* Worried Eyes & Glasses */}
    <rect x="72" y="63" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#093316" strokeWidth="2.5" />
    <rect x="94" y="63" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#093316" strokeWidth="2.5" />
    <line x1="86" y1="68" x2="94" y2="68" stroke="#093316" strokeWidth="2.5" />
    <circle cx="79" cy="68.5" r="2.2" fill="#093316" />
    <circle cx="101" cy="68.5" r="2.2" fill="#093316" />

    {/* Worried Mouth */}
    <path d="M 83 83 Q 90 79 97 83" stroke="#093316" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

/* ============================================================================
 * SLIDE 1: TO BUILD THIS SYSTEM, WE WILL FACE REAL CHALLENGES!
 * ============================================================================ */
const Slide1ChallengesIntro: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center py-2">
      {/* Mini System Recap Pill Row (Reveal 1) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={popSpring}
        className="flex flex-col items-center"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 border-2 border-gdgc-yellow text-amber-800 text-xs font-black uppercase tracking-wider mb-4 shadow-xs">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Reality Check · Step 03</span>
        </span>

        {/* Recap of the system from Step 02 */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-forest-surface border-2 border-forest shadow-brutal-sm mb-6">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-forest/25 text-xs font-black text-forest-darkest">
            <Monitor className="w-3.5 h-3.5 text-forest" /> UI Screen
          </span>
          <ArrowLeftRight className="w-4 h-4 text-forest" />
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-neon border border-forest text-xs font-black text-forest-darkest">
            API
          </span>
          <ArrowLeftRight className="w-4 h-4 text-forest" />
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-forest text-neon border border-forest text-xs font-black">
            <Server className="w-3.5 h-3.5" /> 24h Server
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-forest/25 text-xs font-black text-forest-darkest">
            <Database className="w-3.5 h-3.5 text-gdgc-green" /> Database
          </span>
        </div>

        <h3 className="font-sans font-black text-2xl sm:text-4xl lg:text-5xl text-forest-darkest tracking-tight leading-[1.15] max-w-3xl mb-4">
          To Build This System in Real Life...
        </h3>
      </motion.div>

      {/* Dramatic Reveal 2: We Will Face Real Problems! */}
      <div className="min-h-[155px] flex items-center justify-center w-full mt-1">
        <AnimatePresence mode="wait">
          {revealStep >= 2 ? (
            <motion.div
              key="challenges-reveal-2"
              initial={{ opacity: 0, scale: 0.86, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={fastExit}
              transition={popSpring}
              className="w-full max-w-2xl rounded-3xl bg-forest text-white border-[3px] border-neon p-5 sm:p-7 shadow-brutal-lg relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gdgc-blue via-gdgc-red via-gdgc-yellow to-gdgc-green" />
              <div className="flex flex-col items-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gdgc-red text-white border-2 border-white text-xs font-black uppercase tracking-wider mb-3 shadow-xs">
                  <AlertTriangle className="w-4 h-4" />
                  <span>We Will Face Real Challenges!</span>
                </div>
                <p className="font-sans font-bold text-sm sm:text-lg text-forest-surface/95 leading-relaxed mb-4">
                  Knowing the system design is one thing — actually launching it as a beginner in Algeria brings real obstacles.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {['24/7 Hosting Costs', 'No International Card', 'Getting Off Localhost'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-xl bg-white/10 border border-neon/40 text-neon text-xs font-black"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="challenges-wait-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="px-6 py-4 rounded-2xl border-2 border-dashed border-forest/25 bg-forest-surface/50 text-xs font-black text-muted"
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
 * SLIDE 2: PROBLEM #1 — HOW DO I KEEP MY SYSTEM WORKING 24H AS A BEGINNER WITH NO MONEY?
 * ============================================================================ */
const Slide2Problem24h: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col justify-center py-1">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-4 sm:mb-6"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gdgc-red text-white border-2 border-forest text-xs font-black uppercase tracking-wider mb-2 shadow-brutal-sm">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Problem #01</span>
        </span>
        <h3 className="font-sans font-black text-xl sm:text-3xl text-forest-darkest tracking-tight">
          How Do I Make My System Work{' '}
          <span className="relative inline-block">
            <span className="relative z-10">24 Hours</span>
            <span className="absolute -bottom-0.5 left-0 right-0 h-2.5 bg-neon -z-0 -rotate-1 rounded-sm" />
          </span>{' '}
          With No Money?
        </h3>
      </motion.div>

      {/* Two Cards: (1) What the 24h System Demands vs (2) Beginner Reality */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* Card (1): 24h Cloud Server Demand */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={popSpring}
          className="rounded-3xl border-[3px] border-forest bg-forest-surface p-4 sm:p-5 shadow-brutal-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-forest text-neon font-mono font-black text-xs border border-forest">
                <Clock className="w-3.5 h-3.5" />
                <span>24/7 ONLINE SERVER</span>
              </span>
              <span className="text-[11px] font-black text-muted uppercase">What Production Needs</span>
            </div>

            <div className="rounded-2xl bg-white border-2 border-forest/25 p-4 mb-3 space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-forest text-neon flex items-center justify-center flex-shrink-0">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-sans font-black text-sm sm:text-base text-forest-darkest">
                    Always-On Server + Database
                  </div>
                  <div className="text-xs font-semibold text-muted">
                    Your personal laptop turns off — real apps need a cloud server running 24h.
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 border border-gdgc-red/35 text-gdgc-red text-xs font-black">
                  <CreditCard className="w-3.5 h-3.5" /> Visa / Mastercard
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 border border-gdgc-red/35 text-gdgc-red text-xs font-black">
                  $$$ Monthly Cloud Bills
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs font-bold text-forest-darkest/80">
            Most traditional hosting &amp; VPS providers ask for a credit card before you even test your first app.
          </p>
        </motion.div>

        {/* Card (2): Beginner Reality (No Money / No Card) */}
        <AnimatePresence mode="wait">
          {revealStep >= 2 ? (
            <motion.div
              key="problem1-beginner-card"
              initial={{ opacity: 0, x: 22, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={fastExit}
              transition={popSpring}
              className="rounded-3xl border-[3px] border-gdgc-red bg-red-50/75 p-4 sm:p-5 shadow-brutal-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-gdgc-red text-white font-mono font-black text-xs border-2 border-forest">
                    <Wallet className="w-3.5 h-3.5" />
                    <span>BEGINNER REALITY</span>
                  </span>
                  <span className="text-[11px] font-black text-gdgc-red uppercase">In Algeria</span>
                </div>

                <div className="rounded-2xl bg-white border-2 border-gdgc-red/40 p-3.5 mb-3 flex items-center gap-3">
                  <EmptyWalletBeginnerSvg />
                  <div className="space-y-1.5">
                    <div className="px-3 py-2 rounded-2xl rounded-tl-sm bg-gdgc-red text-white text-xs sm:text-sm font-black border-2 border-forest leading-snug">
                      &ldquo;I&apos;m just a beginner — I don&apos;t have money or a paid card to run a 24h server!&rdquo;
                    </div>
                    <p className="text-[11px] font-bold text-muted">
                      Students want to learn, build &amp; test ideas without paying monthly fees.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-black text-gdgc-red">
                <XCircle className="w-4 h-4 flex-shrink-0" />
                <span>Result: Most student projects never get deployed online.</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="problem1-wait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="rounded-3xl border-[3px] border-dashed border-forest/25 bg-forest-surface/50 p-6 flex flex-col items-center justify-center text-center min-h-[210px]"
            >
              <Wallet className="w-7 h-7 text-forest/50 mb-2" />
              <span className="font-sans font-black text-sm text-forest-darkest mb-1">
                Beginner&apos;s Constraint
              </span>
              <span className="text-xs font-bold text-muted">
                Press Next or click slide to reveal →
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ============================================================================
 * SLIDE 3: HORIZONTAL 4 PROGRAMMER STEPS (Development -> Build -> Deploy -> Production)
 *          REVEAL 1: ALL IN WEBSITE FOREST/NEON COLORS
 *          REVEAL 2: LAST TWO STEPS (Deploy & Production) TURN BOLD RED!
 * ============================================================================ */
const DEV_PIPELINE_STEPS = [
  {
    num: '01',
    title: 'Development',
    desc: 'Write code & test the app locally on your laptop',
    icon: <Code2 className="w-5 h-5" />,
    isBlocked: false,
  },
  {
    num: '02',
    title: 'Build',
    desc: 'Package & prepare the app bundle for launch',
    icon: <Package className="w-5 h-5" />,
    isBlocked: false,
  },
  {
    num: '03',
    title: 'Deploy',
    desc: 'Upload your app to a 24/7 Server or Hosting',
    icon: <UploadCloud className="w-5 h-5" />,
    isBlocked: true,
  },
  {
    num: '04',
    title: 'Production',
    desc: 'Real users anywhere open & use your live app',
    icon: <Globe className="w-5 h-5" />,
    isBlocked: true,
  },
];

const Slide3DevStepsHorizontal: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  const showRedAlert = revealStep >= 2;

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col justify-center py-1">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-5 sm:mb-7"
      >
        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 text-xs font-black uppercase tracking-wider mb-2 transition-colors duration-300 ${
            showRedAlert
              ? 'bg-red-50 border-gdgc-red text-gdgc-red'
              : 'bg-forest-surface border-forest text-forest-darkest'
          }`}
        >
          {showRedAlert ? <AlertTriangle className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
          <span>{showRedAlert ? 'Where Beginners Get Blocked' : 'Developer Launch Pipeline'}</span>
        </span>
        <h3 className="font-sans font-black text-xl sm:text-3xl text-forest-darkest tracking-tight">
          The 4 Steps Every Programmer Takes to Launch
        </h3>
      </motion.div>

      {/* HORIZONTAL PIPELINE (في العرض ليس الطول!) */}
      <div className="w-full flex flex-col md:flex-row items-stretch justify-center gap-3 md:gap-2">
        {DEV_PIPELINE_STEPS.map((st, idx) => {
          const turnRed = showRedAlert && st.isBlocked;
          const isEasyLocal = showRedAlert && !st.isBlocked;

          return (
            <React.Fragment key={st.title}>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: turnRed ? 1.03 : 1,
                }}
                transition={{
                  opacity: { delay: idx * 0.08, duration: 0.3 },
                  y: { delay: idx * 0.08, type: 'spring', stiffness: 320, damping: 24 },
                  scale: { type: 'spring', stiffness: 350, damping: 22 },
                }}
                className={`relative flex-1 rounded-3xl border-[3px] p-4 sm:p-5 flex flex-col justify-between text-center transition-colors duration-400 ${
                  turnRed
                    ? 'bg-gdgc-red text-white border-forest shadow-[0_8px_0_#061A0C,0_0_24px_rgba(234,67,53,0.45)]'
                    : idx >= 2
                    ? 'bg-forest text-white border-neon shadow-brutal-sm'
                    : 'bg-forest-surface text-forest-darkest border-forest shadow-brutal-sm'
                }`}
              >
                {/* Top Status Pill */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono font-black text-xs px-2 py-0.5 rounded-lg border ${
                      turnRed
                        ? 'bg-white text-gdgc-red border-white'
                        : idx >= 2
                        ? 'bg-neon text-forest-darkest border-white'
                        : 'bg-forest text-neon border-forest'
                    }`}
                  >
                    {st.num}
                  </span>

                  {turnRed ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={popSpring}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-forest-darkest/30 border border-white/40 text-[10px] font-black uppercase text-white"
                    >
                      <XCircle className="w-3 h-3" /> Hard / Paid
                    </motion.span>
                  ) : isEasyLocal ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={popSpring}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neon/40 border border-forest/30 text-[10px] font-black uppercase text-forest-darkest"
                    >
                      <CheckCircle2 className="w-3 h-3 text-forest" /> Local
                    </motion.span>
                  ) : null}
                </div>

                {/* Center Icon + Title + Description */}
                <div className="flex flex-col items-center my-1">
                  <div
                    className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center mb-3 transition-colors duration-300 ${
                      turnRed
                        ? 'bg-white text-gdgc-red border-forest shadow-xs'
                        : idx >= 2
                        ? 'bg-neon text-forest-darkest border-forest'
                        : 'bg-white text-forest border-forest'
                    }`}
                  >
                    {st.icon}
                  </div>

                  <h4
                    className={`font-sans font-black text-lg sm:text-xl leading-tight mb-1.5 ${
                      turnRed || idx >= 2 ? 'text-white' : 'text-forest-darkest'
                    }`}
                  >
                    {st.title}
                  </h4>

                  <p
                    className={`text-xs font-semibold leading-snug ${
                      turnRed
                        ? 'text-white/95'
                        : idx >= 2
                        ? 'text-forest-surface/85'
                        : 'text-muted'
                    }`}
                  >
                    {st.desc}
                  </p>
                </div>
              </motion.div>

              {/* Horizontal Arrow Connector between cards */}
              {idx < DEV_PIPELINE_STEPS.length - 1 && (
                <div className="flex items-center justify-center flex-shrink-0 py-0.5 md:py-0">
                  <ArrowRight
                    className={`w-5 h-5 sm:w-6 sm:h-6 rotate-90 md:rotate-0 transition-colors duration-300 ${
                      showRedAlert && idx >= 1 ? 'text-gdgc-red' : 'text-forest'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom Dynamic Callout: Appears when Last 2 Steps Turn Red! */}
      <div className="min-h-[68px] mt-5 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {showRedAlert ? (
            <motion.div
              key="red-steps-callout"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={fastExit}
              transition={popSpring}
              className="w-full rounded-2xl bg-red-50 border-2 border-gdgc-red px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gdgc-red text-white flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-forest-darkest">
                  <strong className="text-gdgc-red">Deploy &amp; Production are the bottleneck!</strong>{' '}
                  Beginners know how to code locally, but get stopped right before going live.
                </p>
              </div>
              <span className="font-mono text-[11px] font-black px-2.5 py-1 rounded-lg bg-gdgc-red text-white flex-shrink-0">
                STEPS 03 &amp; 04
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="green-steps-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="px-4 py-2 rounded-xl border-2 border-dashed border-forest/25 bg-forest-surface/50 text-xs font-black text-muted"
            >
              Press Next or click slide to highlight where beginners get stuck →
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ============================================================================
 * SLIDE 4: THAT'S WHY AS BEGINNERS WHO WANT TO TEST, WE USE THESE TOOLS!
 * ============================================================================ */
const PREVIEW_TOOLS = [
  { name: 'OpenCode', role: 'AI Agent', icon: '/assets/stickers/opencode.svg' },
  { name: 'VS Code', role: 'IDE + Live Server', icon: '/assets/stickers/vscode.svg' },
  { name: 'Git', role: 'Version Control', icon: '/assets/stickers/git.svg' },
  { name: 'GitHub', role: 'Free Code Repo', icon: '/assets/stickers/github.svg' },
  { name: 'Supabase', role: 'Free 24h Backend/DB', icon: '/assets/stickers/supabase.svg' },
  { name: 'Netlify', role: 'Free Live Deploy', icon: '/assets/stickers/netlify.svg' },
];

const Slide4ToolsBridge: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center py-1">
      {/* Reveal 1: Core Solution Statement */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={popSpring}
        className="flex flex-col items-center mb-5 sm:mb-6"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neon text-forest-darkest border-2 border-forest text-xs font-black uppercase tracking-wider mb-3 shadow-brutal-sm">
          <Wrench className="w-3.5 h-3.5" />
          <span>The Beginner-Friendly Solution</span>
        </span>

        <h3 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-forest-darkest tracking-tight leading-[1.18] max-w-3xl mb-2.5">
          That&apos;s Why as Beginners Who Want to Test,{' '}
          <span className="relative inline-block">
            <span className="relative z-10">We Use These Tools</span>
            <span className="absolute -bottom-0.5 left-0 right-0 h-3 bg-neon -z-0 -rotate-1 rounded-sm" />
          </span>
        </h3>

        <p className="text-xs sm:text-sm md:text-base font-semibold text-muted max-w-2xl">
          100% free developer tiers with <strong className="text-forest-darkest">zero credit card required</strong> — so you can build, deploy, and test real 24/7 apps today.
        </p>
      </motion.div>

      {/* Reveal 2: Animated Tool Cards Teaser Grid */}
      <div className="w-full min-h-[168px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {revealStep >= 2 ? (
            <motion.div
              key="tools-teaser-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="w-full"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 sm:gap-3 mb-5">
                {PREVIEW_TOOLS.map((tool, i) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, y: 16, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ ...popSpring, delay: i * 0.055 }}
                    className="rounded-2xl bg-forest-surface border-2 border-forest p-3 shadow-brutal-sm flex flex-col items-center text-center"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-forest/20 p-1.5 flex items-center justify-center mb-2">
                      <img src={tool.icon} alt={tool.name} className="w-full h-full object-contain" />
                    </div>
                    <span className="font-sans font-black text-xs text-forest-darkest leading-tight">
                      {tool.name}
                    </span>
                    <span className="text-[10px] font-bold text-muted mt-0.5 leading-tight">
                      {tool.role}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Next Step Teaser Pill */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-forest text-neon border-2 border-neon font-sans font-black text-xs sm:text-sm shadow-brutal-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Next in Step 04: I&apos;ll show you every tool and how they work together!</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="tools-teaser-wait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="px-6 py-4 rounded-2xl border-2 border-dashed border-forest/25 bg-forest-surface/50 text-xs font-black text-muted"
            >
              Press Next or click slide to preview the tools I&apos;m about to show you →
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
export const ChallengesStepSlides: React.FC<ChallengesStepSlidesProps> = ({ kind, revealStep }) => {
  switch (kind) {
    case 'challenges-intro':
      return <Slide1ChallengesIntro revealStep={revealStep} />;
    case 'challenges-problem-24h':
      return <Slide2Problem24h revealStep={revealStep} />;
    case 'challenges-dev-steps':
      return <Slide3DevStepsHorizontal revealStep={revealStep} />;
    case 'challenges-tools-bridge':
      return <Slide4ToolsBridge revealStep={revealStep} />;
    default:
      return null;
  }
};
