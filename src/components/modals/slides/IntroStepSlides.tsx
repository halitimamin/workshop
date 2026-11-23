import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Terminal,
  FileCode2,
  Coffee,
  X,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  XCircle,
  Cpu,
  Database,
  Globe,
  Monitor,
  Layers,
  MessageSquareWarning,
  Bot,
  ArrowRight,
  PackageOpen,
} from 'lucide-react';
import { CustomSlideKind } from '../../../data/programSlidesData';

interface IntroStepSlidesProps {
  kind: CustomSlideKind;
  revealStep: number;
}

const popSpring = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 26,
};

const fastExit = {
  opacity: 0,
  scale: 0.96,
  transition: { duration: 0.15 },
};

/* ============================================================================
 * CUSTOM VECTOR ILLUSTRATIONS (Matched to GDGC Batna 2 Forest + Neon Palette)
 * ============================================================================ */

const StudentCharacterSvg: React.FC<{ confused?: boolean; compact?: boolean }> = ({
  confused = false,
  compact = false,
}) => (
  <svg
    viewBox="0 0 180 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={
      compact
        ? 'w-20 h-20 sm:w-24 sm:h-24 select-none drop-shadow-sm flex-shrink-0'
        : 'w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 select-none drop-shadow-sm flex-shrink-0'
    }
    aria-hidden="true"
  >
    {/* Ambient Neon Aura */}
    <circle cx="90" cy="96" r="72" fill="#F6FBF4" stroke="#093316" strokeWidth="3.5" />
    <circle cx="90" cy="96" r="58" fill="#76F512" fillOpacity="0.22" />

    {/* Floating Question Marks when Confused */}
    {confused && (
      <g>
        <motion.text
          x="34"
          y="34"
          fill="#EA4335"
          fontFamily="Inter, sans-serif"
          fontWeight="900"
          fontSize="24"
          animate={{ y: [34, 27, 34], rotate: [-12, -4, -12] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          ?
        </motion.text>
        <motion.text
          x="82"
          y="22"
          fill="#093316"
          fontFamily="Inter, sans-serif"
          fontWeight="900"
          fontSize="28"
          animate={{ y: [22, 14, 22] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
        >
          ?
        </motion.text>
        <motion.text
          x="128"
          y="36"
          fill="#FBBC04"
          stroke="#093316"
          strokeWidth="1"
          fontFamily="Inter, sans-serif"
          fontWeight="900"
          fontSize="25"
          animate={{ y: [36, 29, 36], rotate: [10, 4, 10] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          ?
        </motion.text>
      </g>
    )}

    {/* Backpack straps behind shoulders */}
    <rect x="52" y="100" width="76" height="50" rx="18" fill="#093316" />

    {/* Hoodie Torso */}
    <path
      d="M 48 164 C 48 126, 62 110, 90 110 C 118 110, 132 126, 132 164 Z"
      fill={confused ? '#FFFFFF' : '#76F512'}
      stroke="#093316"
      strokeWidth="4"
      strokeLinejoin="round"
    />

    {/* Hoodie Strings & CS Tag */}
    <path d="M 82 114 L 82 132 M 98 114 L 98 132" stroke="#093316" strokeWidth="3" strokeLinecap="round" />
    <rect x="74" y="138" width="32" height="16" rx="6" fill="#093316" />
    <text
      x="90"
      y="149.5"
      textAnchor="middle"
      fill="#76F512"
      fontFamily="JetBrains Mono, monospace"
      fontWeight="900"
      fontSize="9.5"
    >
      &lt;CS/&gt;
    </text>

    {/* Neck */}
    <rect x="82" y="96" width="16" height="16" rx="6" fill="#FDE6C9" stroke="#093316" strokeWidth="3.5" />

    {/* Head */}
    <circle cx="90" cy="74" r="27" fill="#FDE6C9" stroke="#093316" strokeWidth="4" />

    {/* Stylized Hair */}
    <path
      d="M 63 72 C 63 48, 82 40, 102 44 C 116 47, 120 58, 117 72 C 111 60, 98 56, 84 58 C 72 60, 68 66, 63 72 Z"
      fill="#093316"
    />

    {/* Eyes & Glasses */}
    <rect x="72" y="68" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#093316" strokeWidth="2.6" />
    <rect x="94" y="68" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#093316" strokeWidth="2.6" />
    <line x1="86" y1="73" x2="94" y2="73" stroke="#093316" strokeWidth="2.6" />
    <circle cx="79" cy="73.5" r="2.2" fill="#093316" />
    <circle cx="101" cy="73.5" r="2.2" fill="#093316" />

    {/* Expression: Smiling vs Confused */}
    {confused ? (
      <path d="M 83 88 Q 90 84 97 89" stroke="#093316" strokeWidth="3" strokeLinecap="round" fill="none" />
    ) : (
      <path d="M 82 86 Q 90 93 98 86" stroke="#093316" strokeWidth="3" strokeLinecap="round" fill="none" />
    )}

    {/* Arm scratching head when confused */}
    {confused && (
      <path
        d="M 126 126 C 142 114, 144 88, 121 68"
        stroke="#093316"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    )}

    {/* Sparkles for eager New CS Student */}
    {!confused && (
      <g>
        <path d="M 32 48 L 32 60 M 26 54 L 38 54" stroke="#76F512" strokeWidth="4" strokeLinecap="round" />
        <circle cx="148" cy="52" r="5" fill="#76F512" stroke="#093316" strokeWidth="2.5" />
      </g>
    )}
  </svg>
);

const DeployBoxSvg: React.FC = () => (
  <svg
    viewBox="0 0 130 130"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-16 h-16 sm:w-20 sm:h-20 select-none flex-shrink-0"
    aria-hidden="true"
  >
    {/* Base App / Package Box */}
    <rect
      x="22"
      y="54"
      width="74"
      height="58"
      rx="14"
      fill="#FFFFFF"
      stroke="#093316"
      strokeWidth="4"
    />
    <path d="M 22 72 L 96 72" stroke="#093316" strokeWidth="3.5" />
    <circle cx="36" cy="63" r="3" fill="#EA4335" />
    <circle cx="46" cy="63" r="3" fill="#FBBC04" />
    <circle cx="56" cy="63" r="3" fill="#34A853" />
    <rect x="34" y="82" width="50" height="8" rx="4" fill="#DCFCE7" />
    <rect x="34" y="96" width="32" height="6" rx="3" fill="#E2ECE4" />

    {/* Curved Launch / Ship Arrow Bursting Out */}
    <motion.g
      animate={{ y: [0, -4, 0], x: [0, 3, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M 64 62 C 66 36, 82 22, 108 22"
        stroke="#093316"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 94 12 L 112 22 L 98 37"
        fill="#76F512"
        stroke="#093316"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.g>
  </svg>
);

const VibeCoderCharacterSvg: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-24 h-24 sm:w-[106px] sm:h-[106px] select-none flex-shrink-0 drop-shadow-xs"
    aria-hidden="true"
  >
    {/* Background Circle */}
    <circle cx="90" cy="94" r="70" fill="#FEF2F2" stroke="#093316" strokeWidth="3.5" />
    <circle cx="90" cy="94" r="56" fill="#EA4335" fillOpacity="0.14" />

    {/* Floating Chaos Icons: ? and ! */}
    <motion.g
      animate={{ y: [0, -5, 0], rotate: [-8, 4, -8] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="20" y="20" width="32" height="22" rx="8" fill="#EA4335" stroke="#093316" strokeWidth="2.5" />
      <text
        x="36"
        y="35"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="900"
        fontSize="11"
      >
        ERR!
      </text>
    </motion.g>

    <motion.text
      x="140"
      y="42"
      fill="#EA4335"
      fontFamily="Inter, sans-serif"
      fontWeight="900"
      fontSize="26"
      animate={{ y: [42, 34, 42], rotate: [10, -4, 10] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
    >
      ?
    </motion.text>

    {/* Torso / Casual Red Hoodie */}
    <path
      d="M 48 160 C 48 124, 62 110, 90 110 C 118 110, 132 124, 132 160 Z"
      fill="#EA4335"
      stroke="#093316"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Prompt-only badge on hoodie */}
    <rect x="68" y="132" width="44" height="17" rx="6" fill="#FFFFFF" stroke="#093316" strokeWidth="2.2" />
    <text
      x="90"
      y="144"
      textAnchor="middle"
      fill="#EA4335"
      fontFamily="JetBrains Mono, monospace"
      fontWeight="900"
      fontSize="9"
    >
      Ctrl+V
    </text>

    {/* Neck */}
    <rect x="82" y="96" width="16" height="16" rx="6" fill="#FDE6C9" stroke="#093316" strokeWidth="3.5" />

    {/* Head */}
    <circle cx="90" cy="74" r="27" fill="#FDE6C9" stroke="#093316" strokeWidth="4" />

    {/* Messy Spiky Hair */}
    <path
      d="M 62 72 C 60 50, 74 42, 86 44 L 92 38 L 99 45 C 113 44, 121 56, 118 72 C 110 61, 98 58, 84 60 C 73 61, 67 66, 62 72 Z"
      fill="#093316"
    />

    {/* Sweat Drop */}
    <path
      d="M 118 74 C 122 80, 124 85, 118 87 C 112 85, 114 80, 118 74 Z"
      fill="#4285F4"
      stroke="#093316"
      strokeWidth="2"
    />

    {/* Dizzy / Panicked Eyes (wide uneven eyes) */}
    <circle cx="79" cy="73" r="6" fill="#FFFFFF" stroke="#093316" strokeWidth="2.5" />
    <circle cx="79" cy="73" r="2" fill="#093316" />
    <circle cx="101" cy="73" r="7.5" fill="#FFFFFF" stroke="#093316" strokeWidth="2.5" />
    <circle cx="102" cy="72" r="2.2" fill="#093316" />

    {/* Wavy Panicked Mouth */}
    <path
      d="M 81 89 Q 85.5 85, 90 89 Q 94.5 93, 99 89"
      stroke="#093316"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />

    {/* Hands raised in confusion */}
    <path
      d="M 52 134 C 36 122, 34 102, 46 92"
      stroke="#093316"
      strokeWidth="4.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 128 134 C 144 122, 146 102, 134 92"
      stroke="#093316"
      strokeWidth="4.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const AiProgrammerCharacterSvg: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-20 h-20 sm:w-[92px] sm:h-[92px] select-none flex-shrink-0 drop-shadow-sm"
    aria-hidden="true"
  >
    {/* Dark Forest + Neon Aura Circle */}
    <circle cx="84" cy="96" r="66" fill="#0D421C" stroke="#76F512" strokeWidth="3.5" />
    <circle cx="84" cy="96" r="53" fill="#76F512" fillOpacity="0.16" />

    {/* Floating AI Assistant Mini-Bot Companion */}
    <motion.g
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="128" y="24" width="38" height="30" rx="10" fill="#76F512" stroke="#061A0C" strokeWidth="3" />
      <line x1="147" y1="24" x2="147" y2="16" stroke="#76F512" strokeWidth="3" strokeLinecap="round" />
      <circle cx="147" cy="14" r="3.5" fill="#FFFFFF" stroke="#061A0C" strokeWidth="2" />
      <rect x="135" y="33" width="24" height="12" rx="5" fill="#061A0C" />
      <circle cx="142" cy="39" r="2.3" fill="#76F512" />
      <circle cx="152" cy="39" r="2.3" fill="#76F512" />
    </motion.g>

    {/* Torso / Crisp Neon Architect Hoodie */}
    <path
      d="M 42 158 C 42 124, 56 110, 84 110 C 112 110, 126 124, 126 158 Z"
      fill="#76F512"
      stroke="#061A0C"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Architecture Icon Badge on Hoodie */}
    <rect x="64" y="130" width="40" height="17" rx="6" fill="#061A0C" />
    <text
      x="84"
      y="142"
      textAnchor="middle"
      fill="#76F512"
      fontFamily="JetBrains Mono, monospace"
      fontWeight="900"
      fontSize="9"
    >
      ARCH
    </text>

    {/* Neck */}
    <rect x="76" y="96" width="16" height="16" rx="6" fill="#FDE6C9" stroke="#061A0C" strokeWidth="3.5" />

    {/* Head */}
    <circle cx="84" cy="74" r="26" fill="#FDE6C9" stroke="#061A0C" strokeWidth="4" />

    {/* Clean Stylized Hair + Headset */}
    <path
      d="M 58 72 C 58 48, 76 40, 96 44 C 109 47, 113 58, 110 72 C 104 60, 92 56, 78 58 C 67 60, 62 66, 58 72 Z"
      fill="#061A0C"
    />

    {/* Smart Glasses with Subtle Neon Glint */}
    <rect x="66" y="68" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#061A0C" strokeWidth="2.6" />
    <rect x="88" y="68" width="14" height="11" rx="4" fill="#FFFFFF" stroke="#061A0C" strokeWidth="2.6" />
    <line x1="80" y1="73" x2="88" y2="73" stroke="#061A0C" strokeWidth="2.6" />
    <circle cx="73" cy="73.5" r="2.2" fill="#061A0C" />
    <circle cx="95" cy="73.5" r="2.2" fill="#061A0C" />
    <line x1="69" y1="71" x2="72" y2="71" stroke="#76F512" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="91" y1="71" x2="94" y2="71" stroke="#76F512" strokeWidth="1.6" strokeLinecap="round" />

    {/* Confident Smile */}
    <path d="M 76 86 Q 84 93 92 86" stroke="#061A0C" strokeWidth="3" strokeLinecap="round" fill="none" />

    {/* Sparkle accent */}
    <path d="M 26 52 L 26 64 M 20 58 L 32 58" stroke="#76F512" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
 * SLIDE 1: NEW CS STUDENT (1) ---> [ C Program | HTML File etc | Java Program ] (2)
 * ============================================================================ */
const Slide1StudentBasics: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center py-1 sm:py-2">
      {/* Subtle Slide Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-5 sm:mb-8"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-surface border-2 border-forest text-[11px] font-black uppercase tracking-wider text-forest-darkest mb-2 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-forest" />
          <span>Starting Point</span>
        </span>
        <h3 className="font-sans font-black text-xl sm:text-3xl text-forest-darkest tracking-tight">
          How Every CS Student Starts Coding
        </h3>
      </motion.div>

      {/* Main Sketch Flow: (1) Student  --->  (2) Code Files Stack */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-7 lg:gap-9">
        {/* ELEMENT (1): NEW CS STUDENT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={popSpring}
          className="relative flex flex-col items-center bg-white rounded-3xl border-[3px] border-forest p-5 sm:p-6 shadow-brutal min-w-[215px] sm:min-w-[240px]"
        >
          <span className="absolute -top-3.5 -left-3.5 w-7 h-7 rounded-xl bg-neon border-2 border-forest font-mono font-black text-xs text-forest-darkest flex items-center justify-center shadow-xs">
            1
          </span>

          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <StudentCharacterSvg />
          </motion.div>

          <div className="mt-3 text-center">
            <div className="inline-block px-3.5 py-1 rounded-xl bg-forest text-neon font-sans font-black text-sm sm:text-base border-2 border-forest">
              New CS Student
            </div>
            <p className="text-xs font-bold text-muted mt-1.5">
              Learning university fundamentals
            </p>
          </div>
        </motion.div>

        {/* ELEMENT (2): ANIMATED ARROW + C / HTML / JAVA STACK */}
        <AnimatePresence mode="wait">
          {revealStep >= 2 ? (
            <motion.div
              key="slide1-step2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="flex flex-col md:flex-row items-center gap-4 sm:gap-6"
            >
              {/* Animated Connector Arrow */}
              <div className="flex items-center justify-center">
                <svg
                  viewBox="0 0 110 44"
                  className="w-16 h-8 sm:w-20 sm:h-10 rotate-90 md:rotate-0 overflow-visible"
                  fill="none"
                >
                  <motion.path
                    d="M 6 22 L 92 22"
                    stroke="#093316"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.path
                    d="M 78 10 L 96 22 L 78 34"
                    stroke="#76F512"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.2 }}
                  />
                  <motion.path
                    d="M 78 10 L 96 22 L 78 34"
                    stroke="#093316"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.2 }}
                  />
                </svg>
              </div>

              {/* Stacked Academic Files Box (C Program, HTML File etc., Java Program) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 22 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ ...popSpring, delay: 0.08 }}
                className="relative w-full sm:w-[335px] rounded-3xl border-[3px] border-forest bg-forest-surface p-4 sm:p-5 shadow-brutal"
              >
                <span className="absolute -top-3.5 -left-3.5 w-7 h-7 rounded-xl bg-neon border-2 border-forest font-mono font-black text-xs text-forest-darkest flex items-center justify-center shadow-xs">
                  2
                </span>

                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="font-mono text-[11px] font-black uppercase tracking-wider text-forest">
                    First Code Files
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-white border border-forest/20 text-muted">
                    Classroom Labs
                  </span>
                </div>

                {/* Top Combined Block: C Program + HTML File (etc.) */}
                <div className="rounded-2xl border-2 border-forest bg-white overflow-hidden shadow-xs mb-2.5">
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14 }}
                    className="flex items-center justify-between px-4 py-2.5 border-b-2 border-dashed border-forest/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-forest text-neon flex items-center justify-center border border-forest flex-shrink-0">
                        <Terminal className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-sans font-black text-base text-forest-darkest leading-tight">
                          C Program
                        </div>
                        <div className="font-mono text-[11px] font-bold text-muted">
                          main.c · console loops
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-neon/30 text-forest-darkest border border-forest/25">
                      .c
                    </span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22 }}
                    className="flex items-center justify-between px-4 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-neon text-forest-darkest flex items-center justify-center border-2 border-forest flex-shrink-0">
                        <FileCode2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-sans font-black text-base text-forest-darkest leading-tight flex items-center gap-1.5">
                          <span>HTML File</span>
                          <span className="text-[11px] font-mono font-bold text-muted bg-forest-surface px-1.5 py-0.5 rounded border border-forest/15">
                            etc.
                          </span>
                        </div>
                        <div className="font-mono text-[11px] font-bold text-muted">
                          index.html · static page
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-blue-50 text-gdgc-blue border border-gdgc-blue/30">
                      .html
                    </span>
                  </motion.div>
                </div>

                {/* Attached Lower Block: Java Program */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center justify-between px-4 py-2.5 rounded-2xl border-2 border-forest bg-white shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border-2 border-gdgc-yellow flex-shrink-0">
                      <Coffee className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-sans font-black text-base text-forest-darkest leading-tight">
                        Java Program
                      </div>
                      <div className="font-mono text-[11px] font-bold text-muted">
                        App.java · OOP classes
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-gdgc-yellow/50">
                    .java
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="slide1-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="hidden md:flex items-center justify-center w-[340px] h-[220px] rounded-3xl border-2 border-dashed border-forest/20 bg-forest-surface/40 text-xs font-black text-muted"
            >
              Press Next or click slide to reveal (2/2) →
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ============================================================================
 * SLIDE 2: [ C / HTML / Java ] (1) --[X ?]--> Ship/Deploy Box (2)
 *                                  ---------> Confused Student ??? (3)
 * ============================================================================ */
const Slide2GapProblem: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center py-1">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-4 sm:mb-6"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border-2 border-gdgc-red/50 text-[11px] font-black uppercase tracking-wider text-gdgc-red mb-1.5">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>The Reality Gap</span>
        </span>
        <h3 className="font-sans font-black text-xl sm:text-3xl text-forest-darkest tracking-tight">
          Why Isolated Files Never Become Live Products
        </h3>
      </motion.div>

      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
        {/* ELEMENT (1): VERTICAL STACKED [ C | HTML | Java ] BOX */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={popSpring}
          className="md:col-span-4 relative rounded-3xl border-[3px] border-forest bg-white shadow-brutal overflow-hidden"
        >
          <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-xl bg-neon border-2 border-forest font-mono font-black text-xs text-forest-darkest flex items-center justify-center shadow-xs z-10">
            1
          </span>

          {[
            { label: 'C', sub: 'Console & Loops', bg: 'bg-forest-surface' },
            { label: 'HTML', sub: 'Local Static Page', bg: 'bg-white' },
            { label: 'Java', sub: 'Class Exercises', bg: 'bg-forest-surface/70' },
          ].map((row, idx) => (
            <div
              key={row.label}
              className={`px-5 py-3.5 sm:py-4 flex flex-col justify-center ${row.bg} ${
                idx < 2 ? 'border-b-[3px] border-forest' : ''
              }`}
            >
              <span className="font-mono font-black text-xl sm:text-2xl text-forest-darkest tracking-tight">
                {row.label}
              </span>
              <span className="text-xs font-bold text-muted">{row.sub}</span>
            </div>
          ))}
        </motion.div>

        {/* RIGHT BRANCHES: (2) BLOCKED LAUNCH + (3) CONFUSED STUDENT ??? */}
        <div className="md:col-span-8 flex flex-col gap-3.5 sm:gap-4">
          {/* ELEMENT (2): TOP ARROW WITH X & ? ---> SHIP / LAUNCH BOX */}
          <div className="min-h-[112px] flex items-center">
            <AnimatePresence mode="wait">
              {revealStep >= 2 ? (
                <motion.div
                  key="slide2-branch2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={fastExit}
                  transition={popSpring}
                  className="w-full flex flex-col sm:flex-row items-center gap-3"
                >
                  {/* Blocked Arrow with X above & ? below */}
                  <div className="relative flex flex-col items-center justify-center flex-shrink-0 px-1">
                    <motion.div
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ ...popSpring, delay: 0.14 }}
                      className="w-7 h-7 rounded-full bg-gdgc-red text-white border-2 border-forest flex items-center justify-center shadow-xs mb-1"
                    >
                      <X className="w-4 h-4 stroke-[3]" />
                    </motion.div>

                    <svg viewBox="0 0 100 24" className="w-20 sm:w-24 h-5 overflow-visible" fill="none">
                      <motion.line
                        x1="4"
                        y1="12"
                        x2="86"
                        y2="12"
                        stroke="#093316"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.28 }}
                      />
                      <motion.path
                        d="M 76 4 L 90 12 L 76 20"
                        stroke="#093316"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.18 }}
                      />
                    </svg>

                    <span className="font-mono font-black text-sm text-gdgc-red mt-0.5">?</span>
                  </div>

                  {/* Launch / Ship Product Box */}
                  <div className="relative flex-1 w-full rounded-3xl border-[3px] border-gdgc-red bg-red-50/70 p-3.5 sm:p-4 shadow-brutal-sm flex items-center gap-3.5">
                    <span className="absolute -top-3 -left-3 w-7 h-7 rounded-xl bg-gdgc-red border-2 border-forest font-mono font-black text-xs text-white flex items-center justify-center shadow-xs">
                      2
                    </span>
                    <DeployBoxSvg />
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-gdgc-red bg-white px-2.5 py-0.5 rounded-full border border-gdgc-red/35 mb-1">
                        <PackageOpen className="w-3 h-3" />
                        <span>Blocked Deployment</span>
                      </div>
                      <h4 className="font-sans font-black text-sm sm:text-base text-forest-darkest leading-tight">
                        Can&apos;t Ship as a Real Product
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-muted mt-0.5 leading-snug">
                        No backend, no database, no live URL — code stays trapped in local folders.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="slide2-branch2-wait"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={fastExit}
                  className="w-full h-[108px] rounded-3xl border-2 border-dashed border-forest/15 bg-forest-surface/35 flex items-center justify-center text-xs font-black text-muted"
                >
                  Press Next to reveal (2/3) →
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ELEMENT (3): BOTTOM ARROW ---> CONFUSED STUDENT WITH ??? */}
          <div className="min-h-[118px] flex items-center">
            <AnimatePresence mode="wait">
              {revealStep >= 3 ? (
                <motion.div
                  key="slide2-branch3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={fastExit}
                  transition={popSpring}
                  className="w-full flex flex-col sm:flex-row items-center gap-3"
                >
                  {/* Solid Arrow */}
                  <div className="flex items-center justify-center flex-shrink-0 px-1">
                    <svg viewBox="0 0 100 24" className="w-20 sm:w-24 h-5 overflow-visible" fill="none">
                      <motion.line
                        x1="4"
                        y1="12"
                        x2="86"
                        y2="12"
                        stroke="#093316"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.28 }}
                      />
                      <motion.path
                        d="M 76 4 L 90 12 L 76 20"
                        stroke="#093316"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.18 }}
                      />
                    </svg>
                  </div>

                  {/* Confused Student Card */}
                  <div className="relative flex-1 w-full rounded-3xl border-[3px] border-forest bg-forest-surface p-3.5 sm:p-4 shadow-brutal-sm flex items-center gap-3.5">
                    <span className="absolute -top-3 -left-3 w-7 h-7 rounded-xl bg-neon border-2 border-forest font-mono font-black text-xs text-forest-darkest flex items-center justify-center shadow-xs">
                      3
                    </span>
                    <StudentCharacterSvg confused compact />
                    <div>
                      <div className="inline-flex items-center gap-1 font-mono font-black text-[11px] px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-gdgc-yellow mb-1">
                        ??? Lost on Next Steps
                      </div>
                      <h4 className="font-sans font-black text-sm sm:text-base text-forest-darkest leading-tight">
                        &ldquo;How Do I Build Real Software?&rdquo;
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-muted mt-0.5 leading-snug">
                        Students know syntax, yet feel stuck when trying to build something real people can open and use.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="slide2-branch3-wait"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={fastExit}
                  className="w-full h-[108px] rounded-3xl border-2 border-dashed border-forest/15 bg-forest-surface/35 flex items-center justify-center text-xs font-black text-muted"
                >
                  {revealStep === 2 ? 'Press Next to reveal (3/3) →' : 'Step 3 waiting...'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SLIDE 3: REAL WEB APP WIREFRAME + ? (1)  ===>  WORKSHOP: BEYOND THE CODE (2)
 * ============================================================================ */
const Slide3WorkshopBridge: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center py-1 sm:py-2">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-5 sm:mb-8"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-surface border-2 border-forest text-[11px] font-black uppercase tracking-wider text-forest-darkest mb-2">
          <Layers className="w-3.5 h-3.5 text-forest" />
          <span>The Bridge</span>
        </span>
        <h3 className="font-sans font-black text-xl sm:text-3xl text-forest-darkest tracking-tight">
          From Wondering How Apps Work → Building Them
        </h3>
      </motion.div>

      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-8">
        {/* ELEMENT (1): REAL APP DASHBOARD WIREFRAME WITH FLOATING ? */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: -22 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={popSpring}
          className="relative w-full max-w-[330px] sm:max-w-[360px]"
        >
          <span className="absolute -top-3.5 -left-3.5 w-7 h-7 rounded-xl bg-neon border-2 border-forest font-mono font-black text-xs text-forest-darkest flex items-center justify-center shadow-xs z-20">
            1
          </span>

          {/* Floating Animated ? Badge */}
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [0, 8, -4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-5 -right-3 z-20 w-11 h-11 rounded-2xl bg-gdgc-yellow text-forest-darkest border-[3px] border-forest shadow-brutal-sm flex items-center justify-center font-mono font-black text-2xl"
          >
            ?
          </motion.div>

          {/* App Window Mockup matching sketch (Left sidebar + Main canvas) */}
          <div className="rounded-3xl border-[3px] border-forest bg-white shadow-brutal overflow-hidden">
            {/* Browser Topbar */}
            <div className="px-4 py-2.5 bg-forest-surface border-b-2 border-forest flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gdgc-red border border-forest/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-gdgc-yellow border border-forest/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-gdgc-green border border-forest/30" />
              </div>
              <div className="px-3 py-0.5 rounded-full bg-white border border-forest/20 font-mono text-[10px] font-bold text-muted">
                https://real-app.live
              </div>
              <div className="w-4" />
            </div>

            {/* Inner 2-Pane Sketch Structure: Left Sidebar + Main Workspace */}
            <div className="p-3.5 sm:p-4 grid grid-cols-12 gap-3 h-[172px] bg-forest-surface/40">
              {/* Left Sidebar Panel */}
              <div className="col-span-4 rounded-2xl border-2 border-forest bg-white p-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="h-3.5 w-4/5 rounded-md bg-forest" />
                  <div className="h-2.5 w-full rounded bg-neon/60" />
                  <div className="h-2.5 w-3/4 rounded bg-forest/15" />
                  <div className="h-2.5 w-5/6 rounded bg-forest/15" />
                </div>
                <div className="h-6 w-full rounded-lg bg-forest-surface border border-forest/20" />
              </div>

              {/* Right Main Content Panel */}
              <div className="col-span-8 rounded-2xl border-2 border-forest bg-white p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="h-3.5 w-24 rounded-md bg-forest/85" />
                  <span className="px-2 py-0.5 rounded-full bg-neon/35 text-[9px] font-black text-forest-darkest border border-forest/20">
                    LIVE UI
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 my-2">
                  <div className="h-11 rounded-xl bg-forest-surface border border-forest/20" />
                  <div className="h-11 rounded-xl bg-neon/25 border border-forest/20" />
                  <div className="h-11 rounded-xl bg-forest-surface border border-forest/20" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-2.5 w-full rounded bg-forest/15" />
                  <div className="h-2.5 w-2/3 rounded bg-forest/10" />
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs font-black text-muted mt-3">
            &ldquo;How do developers actually build apps like this?&rdquo;
          </p>
        </motion.div>

        {/* ELEMENT (2): ANIMATED DOUBLE ARROW ==> WORKSHOP: BEYOND THE CODE */}
        <AnimatePresence mode="wait">
          {revealStep >= 2 ? (
            <motion.div
              key="slide3-step2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="flex flex-col md:flex-row items-center gap-5 sm:gap-7"
            >
              {/* Animated Double Arrow ==> */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...popSpring, delay: 0.06 }}
                className="flex items-center justify-center"
              >
                <motion.svg
                  viewBox="0 0 88 52"
                  className="w-16 h-10 sm:w-20 sm:h-12 rotate-90 md:rotate-0"
                  fill="none"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path
                    d="M 8 18 L 56 18 M 8 34 L 56 34"
                    stroke="#093316"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 46 8 L 76 26 L 46 44"
                    stroke="#76F512"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 46 8 L 76 26 L 46 44"
                    stroke="#093316"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.div>

              {/* Workshop Hero Card: Beyond the Code */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88, x: 24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ ...popSpring, delay: 0.12 }}
                className="relative flex flex-col items-center"
              >
                {/* Eyebrow label "WORKSHOP" on top just like sketch */}
                <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-t-2xl bg-neon text-forest-darkest border-[3px] border-b-0 border-forest font-mono font-black text-xs uppercase tracking-widest shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Workshop</span>
                </span>

                <div className="relative w-[270px] sm:w-[320px] rounded-3xl bg-forest text-white border-4 border-neon p-6 sm:p-7 shadow-brutal-lg text-center overflow-hidden">
                  <span className="absolute top-3 left-3 w-7 h-7 rounded-xl bg-neon border-2 border-white font-mono font-black text-xs text-forest-darkest flex items-center justify-center">
                    2
                  </span>

                  {/* Top GDGC 4-color bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gdgc-blue via-gdgc-red via-gdgc-yellow to-gdgc-green" />

                  {/* Subtle dot grid */}
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#76FF03_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none" />

                  <div className="relative z-10 mt-2">
                    <h4 className="font-sans font-black text-3xl sm:text-4xl tracking-tight leading-[1.1] text-white mb-3">
                      Beyond the{' '}
                      <span className="relative inline-block text-forest-darkest px-2 py-0.5 rounded-lg bg-neon -rotate-1">
                        Code
                      </span>
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold text-forest-surface/85 leading-relaxed">
                      Turning CS fundamentals into real, deployed web applications with AI &amp; modern engineering.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="slide3-wait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="hidden md:flex items-center justify-center w-[340px] h-[205px] rounded-3xl border-2 border-dashed border-forest/20 bg-forest-surface/40 text-xs font-black text-muted"
            >
              Press Next or click slide to reveal (2/2) →
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ============================================================================
 * SLIDE 4: "BEYOND THE CODE ABOUT!" — SPLIT 50/50 WINDOW
 * LEFT: VIBE CODER (1)  |  RIGHT: PROGRAMMER WHO USES AI (2)
 * ============================================================================ */
const Slide4BeyondAboutSplit: React.FC<{ revealStep: number }> = ({ revealStep }) => {
  return (
    <div className="w-full flex flex-col justify-center">
      {/* Slide Title: Beyond the Code About! */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-3 sm:mb-5 flex-shrink-0"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-forest-surface border-2 border-forest text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-forest-darkest mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-gdgc-blue" />
          <span className="w-1.5 h-1.5 rounded-full bg-gdgc-red" />
          <span className="w-1.5 h-1.5 rounded-full bg-gdgc-yellow" />
          <span className="w-1.5 h-1.5 rounded-full bg-gdgc-green" />
          <span>Core Philosophy</span>
        </div>
        <h3 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-forest-darkest tracking-tight">
          Beyond the Code —{' '}
          <span className="relative inline-block">
            <span className="relative z-10">About!</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="absolute -bottom-0.5 left-0 right-0 h-2.5 sm:h-3 bg-neon -z-0 -rotate-1 rounded-sm origin-left"
            />
          </span>
        </h3>
      </motion.div>

      {/* Split 50 / 50 Window */}
      <div className="relative w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* Center VS Badge on Desktop */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ ...popSpring, delay: 0.14 }}
          className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-2xl bg-neon border-[3px] border-forest shadow-brutal-sm items-center justify-center font-mono font-black text-xs text-forest-darkest"
        >
          VS
        </motion.div>

        {/* ============================================================ */}
        {/* LEFT HALF (1): VIBE CODER                                    */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, x: -20, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={popSpring}
          className="relative rounded-3xl border-[3px] border-gdgc-red bg-red-50/75 p-4 sm:p-5 shadow-brutal-sm flex flex-col justify-between overflow-hidden"
        >
          <div>
            {/* Header */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-gdgc-red text-white font-sans font-black text-xs sm:text-sm border-2 border-forest shadow-xs">
                <XCircle className="w-4 h-4" />
                <span>Vibe Coder</span>
              </div>
              <span className="font-mono text-[10px] font-black uppercase text-gdgc-red bg-white px-2 py-0.5 rounded-lg border border-gdgc-red/35">
                Blind Prompting
              </span>
            </div>

            {/* Visual Person + Prompt Chaos Bubbles */}
            <div className="rounded-2xl bg-white border-2 border-gdgc-red/40 p-3 sm:p-3.5 mb-3 flex flex-col sm:flex-row items-center gap-3">
              {/* Vibe Coder Character */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="flex flex-col items-center flex-shrink-0"
              >
                <VibeCoderCharacterSvg />
              </motion.div>

              {/* Speech Bubbles coming from the Vibe Coder */}
              <div className="flex-1 min-w-0 space-y-2 w-full">
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-muted">
                  <MessageSquareWarning className="w-3.5 h-3.5 text-gdgc-red flex-shrink-0" />
                  <span>How a Vibe Coder uses AI:</span>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-wrap items-center gap-1.5"
                >
                  <span className="px-2.5 py-1 rounded-2xl rounded-tl-sm bg-red-100 border border-gdgc-red/35 text-xs font-black text-forest-darkest">
                    &ldquo;Build this.&rdquo;
                  </span>
                  <span className="px-2.5 py-1 rounded-2xl rounded-tl-sm bg-red-100 border border-gdgc-red/35 text-xs font-black text-forest-darkest">
                    &ldquo;Make a website!&rdquo;
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl rounded-tl-sm bg-gdgc-red text-white border-2 border-forest text-xs font-black shadow-xs">
                    <HelpCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>&ldquo;Wait... who is JSON?!&rdquo;</span>
                  </span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Takeaways */}
          <ul className="space-y-1.5 text-[11px] sm:text-xs font-bold text-forest-darkest/85">
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-gdgc-red flex-shrink-0 mt-0.5" />
              <span>Copies AI output blindly without knowing how files or APIs work.</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-gdgc-red flex-shrink-0 mt-0.5" />
              <span>No program architecture — gets stuck immediately on the first bug.</span>
            </li>
          </ul>
        </motion.div>

        {/* ============================================================ */}
        {/* RIGHT HALF (2): PROGRAMMER WHO USES AI                       */}
        {/* ============================================================ */}
        <AnimatePresence mode="wait">
          {revealStep >= 2 ? (
            <motion.div
              key="slide4-right-revealed"
              initial={{ opacity: 0, x: 22, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={fastExit}
              transition={popSpring}
              className="relative rounded-3xl border-[3px] border-neon bg-forest text-white p-4 sm:p-5 shadow-brutal flex flex-col justify-between overflow-hidden"
            >
              {/* Top GDGC Stripe */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gdgc-blue via-gdgc-red via-gdgc-yellow to-gdgc-green" />

              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-neon text-forest-darkest font-sans font-black text-xs sm:text-sm border-2 border-white shadow-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Programmer Who Uses AI</span>
                  </div>
                  <span className="font-mono text-[10px] font-black uppercase text-neon bg-forest-dark px-2 py-0.5 rounded-lg border border-neon/40">
                    AI as Assistant
                  </span>
                </div>

                {/* Programmer Character + Architecture-First Visual Blueprint */}
                <div className="rounded-2xl bg-forest-darkest/80 border-2 border-neon/45 p-3 sm:p-3.5 mb-3">
                  <div className="flex flex-col sm:flex-row items-center gap-3 mb-2.5">
                    {/* AI Programmer Character */}
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex flex-col items-center flex-shrink-0"
                    >
                      <AiProgrammerCharacterSvg />
                    </motion.div>

                    {/* Architecture Nodes */}
                    <div className="flex-1 min-w-0 w-full">
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-black uppercase tracking-wider text-neon mb-2">
                        <span className="inline-flex items-center gap-1">
                          <Cpu className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>1. Build Program Architecture First</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-1">
                        {[
                          { icon: <Monitor className="w-3.5 h-3.5" />, name: 'UI' },
                          { icon: <Globe className="w-3.5 h-3.5" />, name: 'API/JSON' },
                          { icon: <Database className="w-3.5 h-3.5" />, name: 'DB' },
                        ].map((node, i) => (
                          <React.Fragment key={node.name}>
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.08 + i * 0.06 }}
                              className="flex-1 rounded-xl bg-forest-mid/85 border border-neon/40 py-1.5 px-1.5 flex flex-col items-center text-center gap-0.5"
                            >
                              <span className="text-neon">{node.icon}</span>
                              <span className="font-mono text-[10px] font-black text-white leading-tight">
                                {node.name}
                              </span>
                            </motion.div>
                            {i < 2 && (
                              <span className="text-neon font-black text-[11px] flex-shrink-0">⇄</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Step 2: AI Assistant Execution */}
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.24 }}
                    className="rounded-xl bg-neon/15 border border-neon/45 px-2.5 py-1.5 flex items-center gap-2 text-[11px] sm:text-xs font-bold text-white"
                  >
                    <Bot className="w-4 h-4 text-neon flex-shrink-0" />
                    <span className="leading-snug">
                      <strong className="text-neon">2. AI Assistant:</strong> Builds inside your architecture while you understand &amp; steer.
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-neon flex-shrink-0 hidden sm:block" />
                  </motion.div>
                </div>
              </div>

              {/* Takeaways */}
              <ul className="space-y-1.5 text-[11px] sm:text-xs font-bold text-forest-surface/95">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neon flex-shrink-0 mt-0.5" />
                  <span>Uses AI as an engineering assistant and understands every part they build.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-neon flex-shrink-0 mt-0.5" />
                  <span>Builds the program architecture first before writing code with AI.</span>
                </li>
              </ul>
            </motion.div>
          ) : (
            <motion.div
              key="slide4-right-placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={fastExit}
              className="rounded-3xl border-[3px] border-dashed border-forest/25 bg-forest-surface/60 p-6 flex flex-col items-center justify-center text-center min-h-[220px]"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-forest/25 flex items-center justify-center text-forest/60 mb-3">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="font-sans font-black text-sm text-forest-darkest mb-1">
                Programmer Who Uses AI
              </span>
              <span className="text-xs font-bold text-muted">
                Press Next or click slide to reveal the right side →
              </span>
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
export const IntroStepSlides: React.FC<IntroStepSlidesProps> = ({ kind, revealStep }) => {
  switch (kind) {
    case 'intro-student-basics':
      return <Slide1StudentBasics revealStep={revealStep} />;
    case 'intro-gap-problem':
      return <Slide2GapProblem revealStep={revealStep} />;
    case 'intro-workshop-bridge':
      return <Slide3WorkshopBridge revealStep={revealStep} />;
    case 'intro-vibe-vs-ai-dev':
      return <Slide4BeyondAboutSplit revealStep={revealStep} />;
    default:
      return null;
  }
};
