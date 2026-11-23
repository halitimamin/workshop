import React from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Lightbulb,
  Terminal,
  Radio,
  GitCommitHorizontal,
  CloudUpload,
  Database,
  ShieldCheck,
  KeyRound,
  Lock,
  Globe,
  Sparkles,
  ArrowRight,
  Laptop,
  RefreshCw,
} from 'lucide-react';
import { CustomSlideKind } from '../../../data/programSlidesData';

export type ToolSlideKind = Extract<
  CustomSlideKind,
  | 'tool-opencode'
  | 'tool-vscode'
  | 'tool-git'
  | 'tool-github'
  | 'tool-supabase'
  | 'tool-netlify'
>;

interface ToolsStepSlidesProps {
  kind: ToolSlideKind;
}

interface ToolSlideConfig {
  kind: ToolSlideKind;
  index: number;
  shortName: string;
  name: string;
  category: string;
  freeTag: string;
  iconPath: string;
  tagline: string;
  analogy: string;
  highlights: string[];
  extraNote?: string;
}

const TOOL_SLIDES: ToolSlideConfig[] = [
  {
    kind: 'tool-opencode',
    index: 1,
    shortName: 'OpenCode',
    name: 'OpenCode (or Any AI Agent)',
    category: 'AI Coding Agent',
    freeTag: 'Open-Source CLI · Multi-Provider',
    iconPath: '/assets/stickers/opencode.svg',
    tagline: 'An AI assistant right inside your terminal that reads, creates, and edits real project files.',
    analogy: 'Like having a fast junior developer sitting inside your workspace folder — following your architecture.',
    highlights: [
      'Reads your full project folder instead of copying snippets back and forth.',
      'Connects to AI models cleanly using /connect right from the terminal.',
      'Use OpenCode (recommended for beginners) or any AI coding agent you want (Cursor, Claude Code, Codex).',
    ],
  },
  {
    kind: 'tool-vscode',
    index: 2,
    shortName: 'VS Code',
    name: 'VS Code + Live Server',
    category: 'Code Editor & Instant Preview',
    freeTag: '100% Free · All Operating Systems',
    iconPath: '/assets/stickers/vscode.svg',
    tagline: 'Your main engineering workspace where files, terminal commands, and live browser previews live together.',
    analogy: 'Like your workbench + instant mirror — save a file and immediately see the webpage update.',
    highlights: [
      'Organizes all HTML, CSS, JS, and React files in one clean folder tree.',
      'Built-in terminal lets you run OpenCode and Git without leaving the editor.',
      'Live Server extension opens your frontend at localhost and auto-refreshes on every save.',
    ],
  },
  {
    kind: 'tool-git',
    index: 3,
    shortName: 'Git',
    name: 'Git',
    category: 'Local Version Control',
    freeTag: '100% Free · Runs Locally',
    iconPath: '/assets/stickers/git.svg',
    tagline: 'Tracks every change you or your AI agent make, letting you save clean checkpoints anytime.',
    analogy: 'Like save-game checkpoints in a video game — if an edit breaks your app, jump back in 1 second.',
    highlights: [
      'Records clean snapshots (commits) of every working milestone in your project.',
      'Protects you when experimenting with AI-generated edits or new features.',
      'Prepares your code history to sync effortlessly to GitHub and Netlify.',
    ],
  },
  {
    kind: 'tool-github',
    index: 4,
    shortName: 'GitHub',
    name: 'GitHub',
    category: 'Cloud Code Repository',
    freeTag: 'Free Unlimited Repos · No Card',
    iconPath: '/assets/stickers/github.svg',
    tagline: 'The cloud home for your Git repository — storing your code safely online and powering deployments.',
    analogy: 'Like Google Drive built specifically for software projects, portfolios, and cloud auto-deploy.',
    highlights: [
      'Backs up your entire project online so you never lose work if your laptop fails.',
      'Connects in one click to both Supabase and Netlify via "Sign in with GitHub".',
      'Acts as your public engineering portfolio to share with recruiters and teammates.',
    ],
  },
  {
    kind: 'tool-supabase',
    index: 5,
    shortName: 'Supabase',
    name: 'Supabase',
    category: 'Backend & Database (BaaS)',
    freeTag: 'Free 24/7 Cloud Tier · No Card',
    iconPath: '/assets/stickers/supabase.svg',
    tagline: 'Gives you a real 24/7 PostgreSQL database, user authentication, and instant APIs in minutes.',
    analogy: 'Solves the "Server + Database (Works 24h)" side of our Step 02 diagram without paying for a VPS.',
    highlights: [
      'Real PostgreSQL tables that save your users and app data permanently 24/7.',
      'Ready-made Authentication (sign up, login, sessions) & auto-generated REST APIs.',
      'Generous free tier — ideal for beginners in Algeria to launch real SaaS apps at $0.',
    ],
  },
  {
    kind: 'tool-netlify',
    index: 6,
    shortName: 'Netlify',
    name: 'Netlify',
    category: 'Cloud Hosting & Deployment',
    freeTag: 'Free Global HTTPS · No Card',
    iconPath: '/assets/stickers/netlify.svg',
    tagline: 'Pulls your code directly from GitHub, builds it automatically, and publishes a live public HTTPS link.',
    analogy: 'Solves the red "Deploy & Production" steps from Step 03 in 60 seconds with zero server setup.',
    highlights: [
      'Turns your GitHub repo into a live public website anyone can open on phone or laptop.',
      'Every time you run git push, Netlify automatically rebuilds and updates your live app.',
      'Includes free SSL (HTTPS) and global CDN hosting with zero credit card required.',
    ],
  },
];

const popSpring = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 25,
};

/* Bespoke Animated Mini-Demo Widget per Tool */
const ToolMiniDemo: React.FC<{ kind: ToolSlideKind }> = ({ kind }) => {
  switch (kind) {
    case 'tool-opencode':
      return (
        <div className="w-full rounded-2xl bg-[#061A0C] border-2 border-forest p-3 text-left font-mono text-[11px] text-white space-y-1.5 shadow-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="flex items-center gap-1.5 text-neon font-black">
              <Terminal className="w-3.5 h-3.5" /> opencode
            </span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-neon/20 text-neon">/connect ✓</span>
          </div>
          <div className="text-forest-surface/85">&gt; Build responsive navbar &amp; cards</div>
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="text-neon font-bold flex items-center gap-1.5"
          >
            <span>✓</span> Edited index.html &amp; styles.css
          </motion.div>
        </div>
      );

    case 'tool-vscode':
      return (
        <div className="w-full rounded-2xl bg-white border-2 border-forest p-3 grid grid-cols-2 gap-2 shadow-xs">
          <div className="rounded-xl bg-[#061A0C] p-2.5 text-left font-mono text-[10px] text-neon">
            <div className="text-white/60 mb-1">index.html</div>
            <div>&lt;h1&gt;Hello!&lt;/h1&gt;</div>
            <div className="mt-1.5 inline-block px-1.5 py-0.5 rounded bg-white/10 text-[9px] text-white">
              Ctrl + S
            </div>
          </div>
          <div className="rounded-xl bg-forest-surface border border-forest/25 p-2.5 flex flex-col justify-between text-left">
            <div className="flex items-center justify-between text-[9px] font-mono font-black text-forest">
              <span className="inline-flex items-center gap-1">
                <Radio className="w-3 h-3 text-gdgc-green" /> :5500
              </span>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <RefreshCw className="w-3 h-3 text-forest" />
              </motion.span>
            </div>
            <div className="font-sans font-black text-xs text-forest-darkest text-center py-1 bg-white rounded-lg border border-forest/15">
              Hello!
            </div>
          </div>
        </div>
      );

    case 'tool-git':
      return (
        <div className="w-full rounded-2xl bg-white border-2 border-forest p-3 shadow-xs">
          <div className="flex items-center justify-between text-[10px] font-mono font-black text-muted mb-2">
            <span className="inline-flex items-center gap-1 text-forest">
              <GitCommitHorizontal className="w-3.5 h-3.5" /> main branch
            </span>
            <span className="text-gdgc-green">Safe History</span>
          </div>
          <div className="flex items-center justify-between gap-1">
            {['init', 'add UI', 'auth'].map((msg, i) => (
              <React.Fragment key={msg}>
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <span className="w-5 h-5 rounded-full bg-neon border-2 border-forest flex items-center justify-center text-[9px] font-black text-forest-darkest">
                    ✓
                  </span>
                  <span className="font-mono text-[10px] font-bold text-forest-darkest mt-1">
                    {msg}
                  </span>
                </motion.div>
                {i < 2 && <div className="flex-1 h-0.5 bg-forest/35 -mt-4" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      );

    case 'tool-github':
      return (
        <div className="w-full rounded-2xl bg-white border-2 border-forest p-3 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex flex-col items-center px-2 py-1.5 rounded-xl bg-forest-surface border border-forest/20">
            <Laptop className="w-4 h-4 text-forest" />
            <span className="font-mono text-[9px] font-black text-forest-darkest mt-0.5">Local</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <span className="font-mono text-[9px] font-black px-2 py-0.5 rounded bg-forest text-neon mb-1">
              git push
            </span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="text-forest"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </div>
          <div className="flex flex-col items-center px-2 py-1.5 rounded-xl bg-forest text-white border border-forest">
            <CloudUpload className="w-4 h-4 text-neon" />
            <span className="font-mono text-[9px] font-black text-neon mt-0.5">GitHub</span>
          </div>
        </div>
      );

    case 'tool-supabase':
      return (
        <div className="w-full rounded-2xl bg-forest text-white border-2 border-neon p-3 shadow-xs">
          <div className="flex items-center justify-between text-[10px] font-mono font-black text-neon mb-2">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              24/7 Cloud BaaS
            </span>
            <span>$0 Free</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { icon: <Database className="w-3.5 h-3.5" />, label: 'Postgres' },
              { icon: <KeyRound className="w-3.5 h-3.5" />, label: 'Auth' },
              { icon: <ShieldCheck className="w-3.5 h-3.5" />, label: 'APIs' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-forest-darkest/75 border border-neon/35 py-1.5 flex flex-col items-center gap-0.5 text-neon"
              >
                {item.icon}
                <span className="font-mono text-[9px] font-black text-white">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'tool-netlify':
      return (
        <div className="w-full rounded-2xl bg-white border-2 border-forest p-3 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono font-black">
            <span className="text-forest-darkest">GitHub → Build</span>
            <span className="px-2 py-0.5 rounded-full bg-neon text-forest-darkest border border-forest">
              LIVE
            </span>
          </div>
          <div className="rounded-xl bg-forest text-neon px-2.5 py-1.5 font-mono text-[10px] font-black flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">https://your-app.netlify.app</span>
            <Globe className="w-3 h-3 flex-shrink-0" />
          </div>
        </div>
      );
  }
};

export const ToolsStepSlides: React.FC<ToolsStepSlidesProps> = ({ kind }) => {
  const tool = TOOL_SLIDES.find((t) => t.kind === kind) ?? TOOL_SLIDES[0];

  return (
    <div className="w-full max-w-5xl mx-auto h-full min-h-0 flex flex-col justify-between gap-2">
      {/* Top 6-Tool Stack Progress Strip */}
      <div className="w-full flex flex-wrap items-center justify-center gap-1.5 flex-shrink-0">
        {TOOL_SLIDES.map((item) => {
          const isCurrent = item.kind === tool.kind;
          const isVisited = item.index < tool.index;
          return (
            <span
              key={item.kind}
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-xl font-mono text-[10px] sm:text-[11px] font-black border transition-all ${
                isCurrent
                  ? 'bg-neon text-forest-darkest border-forest shadow-xs scale-105'
                  : isVisited
                  ? 'bg-forest text-neon border-forest'
                  : 'bg-forest-surface text-muted border-forest/20'
              }`}
            >
              <span>0{item.index}</span>
              <span className="font-sans">{item.shortName}</span>
            </span>
          );
        })}
      </div>

      {/* Main 2-Column Tool Showcase */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
        {/* LEFT COLUMN: HERO TOOL EMBLEM + ANIMATED MINI DEMO */}
        <motion.div
          initial={{ opacity: 0, x: -18, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={popSpring}
          className="md:col-span-5 rounded-3xl border-[3px] border-forest bg-forest-surface p-4 sm:p-5 shadow-brutal flex flex-col items-center text-center justify-between gap-3"
        >
          {/* Tool Number & Free Tier Badge */}
          <div className="w-full flex items-center justify-between gap-2">
            <span className="font-mono font-black text-xs px-2.5 py-0.5 rounded-lg bg-forest text-neon">
              TOOL 0{tool.index} / 06
            </span>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white border border-forest/25 text-forest-darkest">
              {tool.freeTag}
            </span>
          </div>

          {/* Floating High-Contrast Tool Sticker Emblem */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white border-[3px] border-forest shadow-brutal-sm p-3.5 flex items-center justify-center relative"
          >
            <img
              src={tool.iconPath}
              alt={tool.name}
              className="w-full h-full object-contain"
            />
            {tool.kind === 'tool-vscode' && (
              <span className="absolute -top-2.5 -right-2.5 px-2 py-0.5 rounded-full bg-neon border-2 border-forest text-[9px] font-black text-forest-darkest shadow-xs">
                + Live Server
              </span>
            )}
          </motion.div>

          {/* Animated Live Demo Mini-Card */}
          <ToolMiniDemo kind={tool.kind} />
        </motion.div>

        {/* RIGHT COLUMN: WHAT IT IS, ANALOGY & WHY WE USE IT */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...popSpring, delay: 0.05 }}
          className="md:col-span-7 flex flex-col justify-center text-left"
        >
          <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-neon/35 border-2 border-forest text-forest-darkest text-[10px] font-black uppercase tracking-wider mb-1.5">
            <Sparkles className="w-3 h-3" />
            <span>{tool.category}</span>
          </span>

          <h3 className="font-sans font-black text-xl sm:text-3xl text-forest-darkest tracking-tight leading-tight mb-1.5">
            {tool.name}
          </h3>

          <p className="text-xs sm:text-sm font-bold text-forest-darkest/85 leading-snug mb-3">
            {tool.tagline}
          </p>

          {/* Beginner Analogy Box */}
          <div className="rounded-2xl bg-neon/20 border-2 border-forest/35 p-2.5 sm:p-3 mb-3 flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-neon border-2 border-forest flex items-center justify-center text-forest-darkest flex-shrink-0">
              <Lightbulb className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-mono text-[9.5px] font-black uppercase tracking-wider text-forest block">
                Simple Analogy
              </span>
              <p className="text-xs font-bold text-forest-darkest leading-snug">
                {tool.analogy}
              </p>
            </div>
          </div>

          {/* 3 Practical Highlights */}
          <div className="space-y-1.5">
            {tool.highlights.map((pt, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + idx * 0.04, duration: 0.22 }}
                className="flex items-start gap-2 p-2 rounded-xl bg-forest-surface border border-forest/20 text-xs font-bold text-forest-darkest"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-gdgc-green flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{pt}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
