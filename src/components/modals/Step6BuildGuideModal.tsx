import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  UtensilsCrossed,
  Car,
  Ticket,
  Scissors,
  Stethoscope,
  BookOpen,
  Sparkles,
  Code2,
  GitBranch,
  Database,
  CheckCircle2,
  Trophy,
  ExternalLink,
  Terminal,
  ShieldCheck,
  Globe,
  Clock,
  Layers,
  LayoutDashboard,
  Bug,
  RotateCcw,
  Rocket,
  Plug,
  SquareCheckBig,
  Square,
  UserPlus,
} from 'lucide-react';
import {
  DEBUG_HELPER_PROMPT,
  PROJECT_IDEA_GUIDES,
  ProjectIdeaGuide,
  ProjectIdeaIconKey,
} from '../../data/step6BuildGuideData';

interface Step6BuildGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type GuideStage = 0 | 1 | 2 | 3 | 4 | 5;

const IDEA_ICONS: Record<ProjectIdeaIconKey, React.ReactNode> = {
  utensils: <UtensilsCrossed className="w-6 h-6" />,
  car: <Car className="w-6 h-6" />,
  ticket: <Ticket className="w-6 h-6" />,
  scissors: <Scissors className="w-6 h-6" />,
  stethoscope: <Stethoscope className="w-6 h-6" />,
  book: <BookOpen className="w-6 h-6" />,
};

const STAGE_META: {
  stage: Exclude<GuideStage, 0>;
  short: string;
  label: string;
  icon: React.ReactNode;
}[] = [
  { stage: 1, short: '1. Frontend', label: 'Frontend Prompt', icon: <Code2 className="w-3.5 h-3.5" /> },
  { stage: 2, short: '2. Netlify', label: 'Git & Netlify', icon: <GitBranch className="w-3.5 h-3.5" /> },
  { stage: 3, short: '3. Supabase', label: 'MCP + Backend', icon: <Database className="w-3.5 h-3.5" /> },
  { stage: 4, short: '4. Test', label: 'Test App', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  { stage: 5, short: '5. Shipped!', label: 'Congratulations', icon: <Trophy className="w-3.5 h-3.5" /> },
];

const copyTextToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    return true;
  } catch {
    return false;
  }
};

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: 'neon' | 'forest' | 'subtle';
  className?: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  variant = 'neon',
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const styles =
    variant === 'neon'
      ? 'bg-neon text-forest-darkest border-forest hover:bg-neon-light shadow-brutal-sm'
      : variant === 'forest'
      ? 'bg-forest text-neon border-forest hover:bg-forest-mid shadow-xs'
      : 'bg-white text-forest-darkest border-forest/25 hover:border-forest hover:bg-neon/20';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border-2 font-black text-xs transition-all cursor-pointer active:scale-95 ${styles} ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5 flex-shrink-0" /> : <Copy className="w-3.5 h-3.5 flex-shrink-0" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
};

export const Step6BuildGuideModal: React.FC<Step6BuildGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null);
  const [stage, setStage] = useState<GuideStage>(0);
  const [githubUsername, setGithubUsername] = useState<string>('');
  const [liveUrl, setLiveUrl] = useState<string>('');
  const [pastedSupabaseMcp, setPastedSupabaseMcp] = useState<string>('');
  const [adminName, setAdminName] = useState<string>('');
  const [adminPassword, setAdminPassword] = useState<string>('');
  const [checkedTests, setCheckedTests] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const selectedIdea: ProjectIdeaGuide | null =
    PROJECT_IDEA_GUIDES.find((item) => item.id === selectedIdeaId) ?? null;

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickIdea = (idea: ProjectIdeaGuide) => {
    setSelectedIdeaId(idea.id);
    setStage(1);
    setCheckedTests({});
    scrollToTop();
  };

  const goToStage = (nextStage: GuideStage) => {
    setStage(nextStage);
    scrollToTop();
  };

  const handleResetToIdeas = () => {
    setSelectedIdeaId(null);
    setStage(0);
    setCheckedTests({});
    scrollToTop();
  };

  const toggleTest = (testId: string) => {
    setCheckedTests((prev) => ({ ...prev, [testId]: !prev[testId] }));
  };

  // Lock body scroll and close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const cleanUsername = githubUsername.trim().replace(/^@/, '') || 'YOUR_USERNAME';
  const gitInitBlock = selectedIdea
    ? `git init
git add .
git commit -m "feat: build ${selectedIdea.algeriaBrandName} frontend"
git branch -M main
git remote add origin https://github.com/${cleanUsername}/${selectedIdea.repoSlug}.git
git push -u origin main`
    : '';

  const gitPushBackendBlock = `git add .
git commit -m "feat: connect supabase backend and admin dashboard"
git push`;

  const connectSupabaseMcpPrompt = `Please connect my Supabase MCP server to OpenCode (or my current AI coding agent) using the official Supabase MCP instructions I copied from Supabase (Connect → MCP → Copy prompt) below. Update my MCP configuration file cleanly and confirm when it is ready so I can run the auth command:

${
    pastedSupabaseMcp.trim() ||
    '[PASTE THE PROMPT YOU COPIED FROM SUPABASE "Connect → MCP → Copy prompt" HERE]'
  }`;

  const resolvedAdminName = adminName.trim() || 'YOUR_ADMIN_NAME';
  const resolvedAdminPassword = adminPassword.trim() || 'YOUR_ADMIN_PASSWORD';
  const hasCustomAdminCreds = Boolean(adminName.trim() && adminPassword.trim());

  const personalizedBackendAdminPrompt = selectedIdea
    ? selectedIdea.backendAdminPrompt
        .replace(/\{\{ADMIN_NAME\}\}/g, resolvedAdminName)
        .replace(/\{\{ADMIN_PASSWORD\}\}/g, resolvedAdminPassword)
    : '';

  const normalizedLiveUrl = liveUrl.trim()
    ? liveUrl.trim().startsWith('http')
      ? liveUrl.trim()
      : `https://${liveUrl.trim()}`
    : '';

  const adminLiveUrl = normalizedLiveUrl
    ? `${normalizedLiveUrl.replace(/\/+$/, '')}/admin.html`
    : '';

  const totalTests = selectedIdea?.testChecklist.length ?? 6;
  const completedTestsCount = selectedIdea
    ? selectedIdea.testChecklist.filter((t) => checkedTests[t.id]).length
    : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          className="fixed inset-0 z-[125] bg-[#F6FBF4] flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Step 06 Interactive Implementation Guide"
        >
          {/* Top GDGC 4-color accent bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-gdgc-blue via-gdgc-red via-gdgc-yellow to-gdgc-green flex-shrink-0" />

          {/* ============================================================ */}
          {/* STICKY TOP BAR                                               */}
          {/* ============================================================ */}
          <header className="bg-white border-b-2 border-forest/20 px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3 flex-shrink-0 shadow-xs">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-forest-surface hover:bg-neon/35 text-forest-darkest border-2 border-forest font-black text-xs transition-colors cursor-pointer flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Program</span>
              </button>

              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono font-black text-[11px] px-2.5 py-1 rounded-lg bg-forest text-neon flex-shrink-0">
                  STEP 06
                </span>
                <span className="font-sans font-black text-sm sm:text-base text-forest-darkest truncate">
                  Real Project Build Guide
                </span>
              </div>
            </div>

            {/* Active Idea Chip + Close */}
            <div className="flex items-center gap-2 sm:gap-3 ml-auto">
              {selectedIdea && (
                <div className="hidden md:flex items-center gap-2 pl-2.5 pr-1.5 py-1 rounded-xl bg-forest-surface border-2 border-forest/25">
                  <span className="text-forest-darkest">{IDEA_ICONS[selectedIdea.iconKey]}</span>
                  <span className="font-sans font-black text-xs text-forest-darkest">
                    {selectedIdea.title}
                  </span>
                  <button
                    type="button"
                    onClick={handleResetToIdeas}
                    className="ml-1 px-2 py-1 rounded-lg bg-white hover:bg-neon text-[11px] font-black text-forest-darkest border border-forest/25 transition-colors cursor-pointer"
                  >
                    Change Idea
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Step 06 Build Guide"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-forest-surface hover:bg-neon text-forest-darkest border-2 border-forest flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* ============================================================ */}
          {/* 5-STAGE INTERACTIVE STEPPER (Visible once Idea is picked)    */}
          {/* ============================================================ */}
          {selectedIdea && stage > 0 && (
            <div className="bg-white/95 border-b-2 border-forest/15 px-4 sm:px-6 lg:px-10 py-2.5 flex-shrink-0">
              <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {STAGE_META.map((item) => {
                    const isCurrent = stage === item.stage;
                    const isDone = stage > item.stage;
                    return (
                      <button
                        key={item.stage}
                        type="button"
                        onClick={() => goToStage(item.stage)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 font-black text-xs whitespace-nowrap transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-neon text-forest-darkest border-forest shadow-brutal-sm'
                            : isDone
                            ? 'bg-forest text-neon border-forest hover:bg-forest-mid'
                            : 'bg-forest-surface text-muted border-forest/20 hover:border-forest hover:text-forest-darkest'
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : item.icon}
                        <span className="hidden sm:inline">{item.label}</span>
                        <span className="sm:hidden">{item.short}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleResetToIdeas}
                  className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-forest-surface border border-forest/25 text-[11px] font-black text-forest-darkest whitespace-nowrap flex-shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Ideas</span>
                </button>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* MAIN SCROLLABLE GUIDE BODY                                   */}
          {/* ============================================================ */}
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-9 relative"
          >
            {/* Subtle dot pattern backdrop */}
            <div
              className="fixed inset-0 bg-[radial-gradient(#093316_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-5xl mx-auto">
              <AnimatePresence mode="wait">
                {/* ====================================================== */}
                {/* STAGE 0: PICK YOUR SIMPLE ICON-ONLY PROJECT IDEA       */}
                {/* ====================================================== */}
                {stage === 0 && (
                  <motion.div
                    key="stage-0-pick-idea"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Hero Intro */}
                    <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
                      <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-forest shadow-brutal-sm text-xs font-black text-forest-darkest mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-forest" />
                        <span>STEP 06 · HANDS-ON IMPLEMENTATION GUIDE</span>
                        <span className="px-2 py-0.5 rounded-full bg-neon text-forest-darkest text-[10px]">
                          Icons Only · Zero Photos
                        </span>
                      </div>

                      <h1 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-forest-darkest tracking-tight leading-tight mb-3">
                        First, Pick One Simple{' '}
                        <span className="relative inline-block">
                          <span className="relative z-10">Real Idea</span>
                          <span className="absolute -bottom-1 left-0 right-0 h-3 bg-neon -z-0 -rotate-1 rounded-sm" />
                        </span>{' '}
                        to Build
                      </h1>

                      <p className="text-sm sm:text-base font-semibold text-muted leading-relaxed">
                        Choose one Algeria-ready project below. Every idea uses{' '}
                        <strong className="text-forest-darkest">crisp icons only</strong> (no image hunting!),
                        builds fast with clean <strong className="text-forest-darkest">HTML, CSS &amp; JS</strong>,
                        deploys to <strong className="text-forest-darkest">Netlify</strong>, and upgrades to{' '}
                        <strong className="text-forest-darkest">Supabase + Admin Dashboard</strong>.
                      </p>
                    </div>

                    {/* 5-Stage Journey Preview Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-7 sm:mb-9">
                      {[
                        { num: '01', title: 'Frontend Prompt', sub: 'Clean HTML/CSS/JS' },
                        { num: '02', title: 'Host on Netlify', sub: 'Via Git & GitHub' },
                        { num: '03', title: 'Supabase MCP', sub: 'Backend + Admin UI' },
                        { num: '04', title: 'Test Live App', sub: 'End-to-End QA' },
                        { num: '05', title: 'Shipped!', sub: '1st Software Product' },
                      ].map((step) => (
                        <div
                          key={step.num}
                          className="rounded-2xl bg-white border-2 border-forest/20 px-3 py-2.5 flex items-center gap-2.5 shadow-xs"
                        >
                          <span className="w-7 h-7 rounded-lg bg-forest text-neon font-mono font-black text-xs flex items-center justify-center flex-shrink-0">
                            {step.num}
                          </span>
                          <div className="min-w-0">
                            <div className="font-sans font-black text-xs text-forest-darkest truncate">
                              {step.title}
                            </div>
                            <div className="text-[10.5px] font-semibold text-muted truncate">
                              {step.sub}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* 6 Project Idea Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                      {PROJECT_IDEA_GUIDES.map((idea, idx) => (
                        <motion.div
                          key={idea.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.04, duration: 0.28 }}
                          className="group rounded-3xl bg-white border-[3px] border-forest p-5 shadow-brutal-sm hover:shadow-brutal hover:-translate-y-1 transition-all flex flex-col justify-between"
                        >
                          <div>
                            {/* Top Row: Icon + Speed / Category */}
                            <div className="flex items-start justify-between gap-3 mb-3.5">
                              <div
                                className={`w-13 h-13 w-12 h-12 rounded-2xl border-2 border-forest ${idea.accentBg} ${idea.accentText} flex items-center justify-center shadow-xs flex-shrink-0`}
                              >
                                {IDEA_ICONS[idea.iconKey]}
                              </div>
                              <div className="flex flex-wrap items-center justify-end gap-1.5">
                                <span className="px-2 py-0.5 rounded-lg bg-forest-surface border border-forest/20 text-[10px] font-black text-forest-darkest">
                                  {idea.category}
                                </span>
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-neon/35 border border-forest/30 text-[10px] font-mono font-black text-forest-darkest">
                                  <Clock className="w-2.5 h-2.5" />
                                  {idea.buildTime}
                                </span>
                              </div>
                            </div>

                            {/* Title & Brand */}
                            <h2 className="font-sans font-black text-lg text-forest-darkest leading-snug mb-1">
                              {idea.title}
                            </h2>
                            <div className="text-xs font-mono font-bold text-forest-leaf mb-2">
                              {idea.algeriaBrandName} · Algeria (DZ)
                            </div>
                            <p className="text-xs font-semibold text-muted leading-relaxed mb-4">
                              {idea.shortTagline}
                            </p>

                            {/* Quick Feature Preview */}
                            <div className="space-y-1.5 mb-4">
                              <div className="flex items-start gap-1.5 text-[11px] font-bold text-forest-darkest leading-snug">
                                <Globe className="w-3.5 h-3.5 text-gdgc-blue flex-shrink-0 mt-0.5" />
                                <span>{idea.userFeatures[0]}</span>
                              </div>
                              <div className="flex items-start gap-1.5 text-[11px] font-bold text-forest-darkest leading-snug">
                                <LayoutDashboard className="w-3.5 h-3.5 text-gdgc-green flex-shrink-0 mt-0.5" />
                                <span>Admin: {idea.adminFeatures[0]}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-muted">
                                <Database className="w-3.5 h-3.5 text-forest flex-shrink-0" />
                                <span>Tables: {idea.tables.join(', ')}</span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handlePickIdea(idea)}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-forest group-hover:bg-neon text-neon group-hover:text-forest-darkest border-2 border-forest font-black text-xs sm:text-sm transition-colors cursor-pointer"
                          >
                            <span>Pick &amp; Start Building</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ====================================================== */}
                {/* STAGE 1: BUILD FRONTEND (HTML/CSS/JS ANTI-AI-SLOP)     */}
                {/* ====================================================== */}
                {stage === 1 && selectedIdea && (
                  <motion.div
                    key="stage-1-frontend"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    {/* Stage Hero Card */}
                    <div className="rounded-3xl bg-white border-[3px] border-forest p-5 sm:p-6 shadow-brutal-sm">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-12 h-12 rounded-2xl border-2 border-forest ${selectedIdea.accentBg} ${selectedIdea.accentText} flex items-center justify-center flex-shrink-0`}
                          >
                            {IDEA_ICONS[selectedIdea.iconKey]}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-mono font-black text-xs px-2.5 py-0.5 rounded-lg bg-neon text-forest-darkest border border-forest">
                                PHASE 1 OF 4
                              </span>
                              <span className="text-xs font-black uppercase tracking-wider text-muted">
                                Frontend · Pure HTML / CSS / JS
                              </span>
                            </div>
                            <h2 className="font-sans font-black text-2xl sm:text-3xl text-forest-darkest leading-tight">
                              Build Your Clean Frontend First
                            </h2>
                            <p className="text-xs sm:text-sm font-semibold text-muted mt-1">
                              Project: <strong className="text-forest-darkest">{selectedIdea.algeriaBrandName}</strong> ({selectedIdea.title})
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {['3 Simple Files', 'Icons Only', 'Algeria (DA / DZ)', 'Supabase Ready'].map(
                            (chip) => (
                              <span
                                key={chip}
                                className="px-2.5 py-1 rounded-xl bg-forest-surface border border-forest/25 text-[11px] font-black text-forest-darkest"
                              >
                                {chip}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 30-Second Workspace Prep */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-white border-2 border-forest/25 p-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="w-6 h-6 rounded-lg bg-forest text-neon font-mono font-black text-xs flex items-center justify-center">
                            A
                          </span>
                          <h3 className="font-sans font-black text-sm text-forest-darkest">
                            Create Empty Folder
                          </h3>
                        </div>
                        <p className="text-xs font-semibold text-muted leading-relaxed">
                          Create a folder named{' '}
                          <code className="px-1.5 py-0.5 rounded bg-forest-surface font-mono text-forest-darkest">
                            {selectedIdea.repoSlug}
                          </code>{' '}
                          and open it in <strong>VS Code</strong>.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white border-2 border-forest/25 p-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="w-6 h-6 rounded-lg bg-forest text-neon font-mono font-black text-xs flex items-center justify-center">
                            B
                          </span>
                          <h3 className="font-sans font-black text-sm text-forest-darkest">
                            Launch OpenCode
                          </h3>
                        </div>
                        <p className="text-xs font-semibold text-muted leading-relaxed">
                          Open VS Code Terminal (<code>Ctrl + `</code>) and run{' '}
                          <code className="px-1.5 py-0.5 rounded bg-forest-surface font-mono text-forest-darkest">
                            opencode
                          </code>{' '}
                          (or any AI coding agent you prefer).
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white border-2 border-forest/25 p-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="w-6 h-6 rounded-lg bg-forest text-neon font-mono font-black text-xs flex items-center justify-center">
                            C
                          </span>
                          <h3 className="font-sans font-black text-sm text-forest-darkest">
                            Preview with Live Server
                          </h3>
                        </div>
                        <p className="text-xs font-semibold text-muted leading-relaxed">
                          Once generated (~2 min), right-click{' '}
                          <code className="px-1.5 py-0.5 rounded bg-forest-surface font-mono text-forest-darkest">
                            index.html
                          </code>{' '}
                          → <strong>Open with Live Server</strong> to test immediately!
                        </p>
                      </div>
                    </div>

                    {/* Copyable Master Frontend Prompt */}
                    <div className="rounded-3xl bg-forest text-white border-[3px] border-forest shadow-brutal overflow-hidden">
                      <div className="px-5 py-3.5 bg-forest-darkest border-b border-neon/25 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <Terminal className="w-4 h-4 text-neon" />
                          <span className="font-mono font-black text-xs uppercase tracking-wider text-neon">
                            Master Frontend Prompt · {selectedIdea.algeriaBrandName}
                          </span>
                        </div>
                        <CopyButton
                          text={selectedIdea.frontendPrompt}
                          label="Copy Frontend Prompt"
                          copiedLabel="Prompt Copied!"
                          variant="neon"
                        />
                      </div>
                      <pre className="p-5 text-xs sm:text-[13px] font-mono leading-relaxed text-forest-surface/95 whitespace-pre-wrap overflow-x-auto max-h-[360px] overflow-y-auto">
                        {selectedIdea.frontendPrompt}
                      </pre>
                    </div>

                    {/* Anti-AI-Slop & Architecture Breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white border-2 border-forest/25 p-4">
                        <h3 className="font-sans font-black text-sm text-forest-darkest mb-2 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-forest" />
                          <span>Intentional Design (Not AI Slop)</span>
                        </h3>
                        <p className="text-xs font-semibold text-muted mb-2.5">
                          Palette locked to: <strong className="text-forest-darkest">{selectedIdea.paletteSummary}</strong>
                        </p>
                        <ul className="space-y-1.5">
                          {selectedIdea.userFeatures.map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-xs font-bold text-forest-darkest">
                              <CheckCircle2 className="w-3.5 h-3.5 text-neon-dark flex-shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl bg-neon/15 border-2 border-forest p-4 flex flex-col justify-between">
                        <div>
                          <h3 className="font-sans font-black text-sm text-forest-darkest mb-2 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-forest" />
                            <span>Why Pure HTML/CSS/JS + dataService?</span>
                          </h3>
                          <ul className="space-y-1.5 text-xs font-bold text-forest-darkest">
                            <li className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-forest flex-shrink-0 mt-0.5" />
                              <span>OpenCode builds 3 files cleanly in ~2 minutes — zero npm errors or slow installs.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-forest flex-shrink-0 mt-0.5" />
                              <span>Icons via Lucide CDN mean zero broken images or missing assets.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-forest flex-shrink-0 mt-0.5" />
                              <span>All data lives inside one async <code>dataService</code> — so Supabase swaps right in during Phase 3!</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Stage Navigation */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleResetToIdeas}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-forest-surface text-forest-darkest border-2 border-forest font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Pick Another Idea</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => goToStage(2)}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-forest hover:bg-forest-mid text-neon border-2 border-forest shadow-brutal-sm font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <span>Frontend Works Locally! Next: Host on Netlify</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ====================================================== */}
                {/* STAGE 2: HOST FRONTEND ON NETLIFY VIA GIT & GITHUB     */}
                {/* ====================================================== */}
                {stage === 2 && selectedIdea && (
                  <motion.div
                    key="stage-2-netlify"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    {/* Header Card */}
                    <div className="rounded-3xl bg-white border-[3px] border-forest p-5 sm:p-6 shadow-brutal-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono font-black text-xs px-2.5 py-0.5 rounded-lg bg-neon text-forest-darkest border border-forest">
                              PHASE 2 OF 4
                            </span>
                            <span className="text-xs font-black uppercase tracking-wider text-muted">
                              Git → GitHub → Netlify Free HTTPS
                            </span>
                          </div>
                          <h2 className="font-sans font-black text-2xl sm:text-3xl text-forest-darkest">
                            Host Your Frontend Live on Netlify
                          </h2>
                          <p className="text-xs sm:text-sm font-semibold text-muted mt-1">
                            Leave <code>localhost</code>! Push <strong>{selectedIdea.repoSlug}</strong> to GitHub and deploy a real public link in 2 minutes.
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <img src="/assets/stickers/git.svg" alt="Git" className="w-8 h-8" />
                          <img src="/assets/stickers/github.svg" alt="GitHub" className="w-8 h-8" />
                          <img src="/assets/stickers/netlify.svg" alt="Netlify" className="w-8 h-8" />
                        </div>
                      </div>
                    </div>

                    {/* Step 2.1: Create GitHub Repository */}
                    <div className="rounded-3xl bg-white border-2 border-forest p-5 shadow-brutal-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-forest text-neon font-mono font-black text-xs flex items-center justify-center flex-shrink-0">
                            2.1
                          </span>
                          <h3 className="font-sans font-black text-base sm:text-lg text-forest-darkest">
                            Create a New Empty Repository on GitHub
                          </h3>
                        </div>
                        <a
                          href="https://github.com/new"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-surface hover:bg-neon text-forest-darkest border-2 border-forest font-black text-xs transition-colors"
                        >
                          <span>Open github.com/new</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm font-semibold text-muted pl-10">
                        <li>
                          1. Repository name:{' '}
                          <code className="px-2 py-0.5 rounded bg-forest-surface font-mono font-black text-forest-darkest">
                            {selectedIdea.repoSlug}
                          </code>
                        </li>
                        <li>
                          2. Visibility: keep <strong>Public</strong> (free Netlify auto-deploy works smoothly).
                        </li>
                        <li>
                          3. Leave <strong>&quot;Add a README file&quot;</strong> unchecked → Click <strong>Create repository</strong>.
                        </li>
                      </ul>
                    </div>

                    {/* Step 2.2: Push with Git */}
                    <div className="rounded-3xl bg-white border-2 border-forest p-5 shadow-brutal-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-forest text-neon font-mono font-black text-xs flex items-center justify-center flex-shrink-0">
                            2.2
                          </span>
                          <h3 className="font-sans font-black text-base sm:text-lg text-forest-darkest">
                            Initialize Git &amp; Push from VS Code Terminal
                          </h3>
                        </div>
                        <CopyButton
                          text={gitInitBlock}
                          label="Copy Git Commands"
                          copiedLabel="Commands Copied!"
                          variant="neon"
                        />
                      </div>

                      {/* Optional GitHub Username Personalizer */}
                      <div className="mb-3 flex flex-col sm:flex-row sm:items-center gap-2 bg-forest-surface rounded-2xl border border-forest/20 p-3">
                        <label
                          htmlFor="step6-gh-user"
                          className="text-xs font-black text-forest-darkest whitespace-nowrap"
                        >
                          Your GitHub Username (optional):
                        </label>
                        <input
                          id="step6-gh-user"
                          type="text"
                          value={githubUsername}
                          onChange={(e) => setGithubUsername(e.target.value)}
                          placeholder="e.g. ahmed-dev"
                          className="flex-1 px-3 py-1.5 rounded-xl bg-white border-2 border-forest/25 focus:border-forest outline-none font-mono text-xs font-bold text-forest-darkest"
                        />
                      </div>

                      <pre className="rounded-2xl bg-forest-darkest text-neon p-4 font-mono text-xs leading-relaxed overflow-x-auto border-2 border-forest">
                        {gitInitBlock}
                      </pre>
                    </div>

                    {/* Step 2.3: Deploy on Netlify */}
                    <div className="rounded-3xl bg-white border-2 border-forest p-5 shadow-brutal-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-forest text-neon font-mono font-black text-xs flex items-center justify-center flex-shrink-0">
                            2.3
                          </span>
                          <h3 className="font-sans font-black text-base sm:text-lg text-forest-darkest">
                            Connect GitHub Repo to Netlify (Auto-Deploy)
                          </h3>
                        </div>
                        <a
                          href="https://app.netlify.com/"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-surface hover:bg-neon text-forest-darkest border-2 border-forest font-black text-xs transition-colors"
                        >
                          <span>Open app.netlify.com</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                        <ol className="space-y-1.5 text-xs sm:text-sm font-semibold text-muted list-decimal pl-5">
                          <li>
                            Click <strong>Add new site</strong> → <strong>Import an existing project</strong>.
                          </li>
                          <li>
                            Choose <strong>Deploy with GitHub</strong> and pick{' '}
                            <code className="font-mono font-black text-forest-darkest">{selectedIdea.repoSlug}</code>.
                          </li>
                          <li>
                            Click <strong>Deploy site</strong> and wait ~15 seconds for your live HTTPS link!
                          </li>
                        </ol>

                        <div className="rounded-2xl bg-neon/20 border-2 border-forest p-3.5 space-y-2">
                          <div className="text-[11px] font-mono font-black uppercase text-forest-darkest">
                            Exact Netlify Settings (Pure HTML/CSS/JS)
                          </div>
                          <div className="flex items-center justify-between text-xs bg-white rounded-xl px-3 py-2 border border-forest/20">
                            <span className="font-bold text-muted">Build command:</span>
                            <code className="font-mono font-black text-forest-darkest">(leave empty)</code>
                          </div>
                          <div className="flex items-center justify-between text-xs bg-white rounded-xl px-3 py-2 border border-forest/20">
                            <span className="font-bold text-muted">Publish directory:</span>
                            <code className="font-mono font-black text-forest-darkest">.</code>
                          </div>
                        </div>
                      </div>

                      {/* Save Live URL Input */}
                      <div className="rounded-2xl bg-forest text-white p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                        <div className="flex-1 min-w-0">
                          <label
                            htmlFor="step6-live-url"
                            className="block text-xs font-black text-neon mb-1"
                          >
                            Paste your new live Netlify URL (optional — appears on your certificate!):
                          </label>
                          <input
                            id="step6-live-url"
                            type="url"
                            value={liveUrl}
                            onChange={(e) => setLiveUrl(e.target.value)}
                            placeholder={`https://${selectedIdea.repoSlug}.netlify.app`}
                            className="w-full px-3.5 py-2 rounded-xl bg-white text-forest-darkest font-mono text-xs font-bold border-2 border-neon outline-none"
                          />
                        </div>
                        {normalizedLiveUrl && (
                          <a
                            href={normalizedLiveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-neon text-forest-darkest font-black text-xs border-2 border-white flex-shrink-0"
                          >
                            <span>Open Live Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Stage Navigation */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => goToStage(1)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-forest-surface text-forest-darkest border-2 border-forest font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Frontend Prompt</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => goToStage(3)}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-forest hover:bg-forest-mid text-neon border-2 border-forest shadow-brutal-sm font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <span>Site Is Live! Next: Supabase MCP &amp; Admin</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ====================================================== */}
                {/* STAGE 3: CONNECT SUPABASE MCP + BACKEND & ADMIN PROMPT */}
                {/* ====================================================== */}
                {stage === 3 && selectedIdea && (
                  <motion.div
                    key="stage-3-supabase"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    {/* Header Card */}
                    <div className="rounded-3xl bg-white border-[3px] border-forest p-5 sm:p-6 shadow-brutal-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono font-black text-xs px-2.5 py-0.5 rounded-lg bg-neon text-forest-darkest border border-forest">
                              PHASE 3 OF 4
                            </span>
                            <span className="text-xs font-black uppercase tracking-wider text-muted">
                              Supabase MCP · 24h Postgres · Admin Dashboard
                            </span>
                          </div>
                          <h2 className="font-sans font-black text-2xl sm:text-3xl text-forest-darkest">
                            Connect Supabase MCP &amp; Build Backend + Admin
                          </h2>
                          <p className="text-xs sm:text-sm font-semibold text-muted mt-1">
                            Give your AI agent direct access to Supabase so it builds tables, RLS security, live APIs, and{' '}
                            <code className="font-mono font-bold text-forest-darkest">admin.html</code> for{' '}
                            <strong>{selectedIdea.algeriaBrandName}</strong>.
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <img src="/assets/stickers/opencode.svg" alt="OpenCode" className="w-8 h-8" />
                          <Plug className="w-4 h-4 text-forest" />
                          <img src="/assets/stickers/supabase.svg" alt="Supabase" className="w-8 h-8" />
                        </div>
                      </div>
                    </div>

                    {/* Part A: Connect Supabase MCP via Dashboard Connect → Copy Prompt */}
                    <div className="rounded-3xl bg-white border-2 border-forest p-5 shadow-brutal-sm space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-forest text-neon font-mono font-black text-xs flex items-center justify-center flex-shrink-0">
                            3.1
                          </span>
                          <h3 className="font-sans font-black text-base sm:text-lg text-forest-darkest">
                            Connect Supabase MCP from Dashboard → Connect
                          </h3>
                        </div>
                        <a
                          href="https://supabase.com/dashboard"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-surface hover:bg-neon text-forest-darkest border-2 border-forest font-black text-xs transition-colors"
                        >
                          <span>Open Supabase Dashboard</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* 4 Clear Visual Substeps matching Supabase UI */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                        <div className="rounded-2xl bg-forest-surface border border-forest/20 p-3">
                          <div className="font-black text-forest-darkest mb-1">
                            1. Open Project → Connect
                          </div>
                          <p className="font-semibold text-muted leading-relaxed">
                            Create/open project{' '}
                            <code className="font-mono text-forest-darkest">{selectedIdea.repoSlug}</code>, then click
                            the <strong className="text-forest-darkest">Connect</strong> button (plug icon) next to{' '}
                            <code className="font-mono text-forest-darkest">PRODUCTION</code>.
                          </p>
                        </div>

                        <div className="rounded-2xl bg-forest-surface border border-forest/20 p-3">
                          <div className="font-black text-forest-darkest mb-1">
                            2. MCP Tab → Copy prompt
                          </div>
                          <p className="font-semibold text-muted leading-relaxed">
                            Open the <strong className="text-forest-darkest">MCP</strong> tab → choose Client{' '}
                            <strong className="text-forest-darkest">OpenCode</strong> (keep <strong>Read-only</strong>{' '}
                            OFF) → click <strong className="text-forest-darkest">Copy prompt</strong>.
                          </p>
                        </div>

                        <div className="rounded-2xl bg-forest-surface border border-forest/20 p-3">
                          <div className="font-black text-forest-darkest mb-1">
                            3. Tell OpenCode to Connect
                          </div>
                          <p className="font-semibold text-muted leading-relaxed">
                            Send the <strong className="text-forest-darkest">Connect MCP Prompt</strong> below to
                            OpenCode together with the prompt you copied from Supabase.
                          </p>
                        </div>

                        <div className="rounded-2xl bg-forest-surface border border-forest/20 p-3">
                          <div className="font-black text-forest-darkest mb-1">
                            4. Authenticate &amp; Restart
                          </div>
                          <p className="font-semibold text-muted leading-relaxed">
                            Run <code className="font-mono text-forest-darkest">opencode mcp auth supabase</code>,
                            approve login in browser, then restart <code className="font-mono">opencode</code>.
                          </p>
                        </div>
                      </div>

                      {/* Helper Prompt to tell OpenCode to connect Supabase MCP */}
                      <div className="rounded-2xl bg-forest-darkest text-white p-4 border-2 border-forest space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Plug className="w-4 h-4 text-neon flex-shrink-0" />
                            <span className="text-xs font-mono font-black text-neon">
                              Step 3 — Prompt to Tell OpenCode to Connect Supabase MCP:
                            </span>
                          </div>
                          <CopyButton
                            text={connectSupabaseMcpPrompt}
                            label="Copy Connect MCP Prompt"
                            copiedLabel="Connect Prompt Copied!"
                            variant="neon"
                          />
                        </div>

                        {/* Optional Paste Box so student can combine it in 1 click */}
                        <div className="rounded-xl bg-white/5 border border-neon/25 p-2.5">
                          <label
                            htmlFor="step6-supabase-mcp-paste"
                            className="block text-[11px] font-bold text-forest-surface/85 mb-1.5"
                          >
                            Optional: Paste the text from Supabase <strong className="text-neon">Connect → MCP → Copy prompt</strong> here to merge automatically (or paste it right below our prompt in OpenCode):
                          </label>
                          <textarea
                            id="step6-supabase-mcp-paste"
                            rows={2}
                            value={pastedSupabaseMcp}
                            onChange={(e) => setPastedSupabaseMcp(e.target.value)}
                            placeholder="Paste the Supabase MCP prompt here (optional)..."
                            className="w-full px-3 py-2 rounded-lg bg-white text-forest-darkest font-mono text-[11px] font-semibold border border-forest/30 outline-none resize-none"
                          />
                        </div>

                        <pre className="text-xs font-mono text-forest-surface/95 leading-relaxed whitespace-pre-wrap overflow-x-auto max-h-40 overflow-y-auto">
                          {connectSupabaseMcpPrompt}
                        </pre>
                      </div>

                      {/* Step 4 Authenticate + Quick Verify Bar */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-neon/20 border-2 border-forest px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[10px] font-mono font-black uppercase text-forest-darkest">
                              Step 4 — Authenticate in Terminal (OAuth Browser Login)
                            </div>
                            <code className="text-xs font-mono font-black text-forest-darkest">
                              opencode mcp auth supabase
                            </code>
                            <div className="text-[11px] font-semibold text-forest-darkest/80 mt-0.5">
                              Approve in browser, then restart <code>opencode</code>.
                            </div>
                          </div>
                          <CopyButton
                            text="opencode mcp auth supabase"
                            label="Copy Auth"
                            copiedLabel="Copied!"
                            variant="forest"
                          />
                        </div>

                        <div className="rounded-2xl bg-forest-surface border-2 border-forest/25 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[10px] font-mono font-black uppercase text-muted">
                              Quick Verify Inside OpenCode
                            </div>
                            <code className="text-xs font-mono font-black text-forest-darkest">
                              List my Supabase projects using MCP
                            </code>
                            <div className="text-[11px] font-semibold text-muted mt-0.5">
                              Once your project appears, send Prompt 3.2 below!
                            </div>
                          </div>
                          <CopyButton
                            text="List my Supabase projects using MCP"
                            label="Copy Verify"
                            variant="subtle"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Part B: Specific Backend + Admin Dashboard Prompt */}
                    <div className="rounded-3xl bg-forest text-white border-[3px] border-forest shadow-brutal overflow-hidden">
                      <div className="px-5 py-3.5 bg-forest-darkest border-b border-neon/25 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <Database className="w-4 h-4 text-neon" />
                            <span className="font-mono font-black text-xs uppercase tracking-wider text-neon">
                              3.2 Backend + Admin Dashboard Prompt · {selectedIdea.algeriaBrandName}
                            </span>
                          </div>
                          <div className="text-[11px] font-semibold text-forest-surface/80 mt-0.5">
                            Creates tables ({selectedIdea.tables.join(', ')}), enables RLS, wires{' '}
                            <code>index.html</code>, and builds protected <code>admin.html</code>.
                          </div>
                        </div>
                        <CopyButton
                          text={personalizedBackendAdminPrompt}
                          label="Copy Backend + Admin Prompt"
                          copiedLabel="Prompt Copied!"
                          variant="neon"
                        />
                      </div>

                      {/* Admin Name & Password Personalizer (injected directly into the copied prompt) */}
                      <div className="px-5 py-3.5 bg-forest-darkest/75 border-b border-neon/25">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-mono font-black uppercase text-neon">
                            Set Your Admin Login (Auto-Included in Prompt When You Copy)
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${
                              hasCustomAdminCreds
                                ? 'bg-neon text-forest-darkest border-white'
                                : 'bg-white/10 text-forest-surface/80 border-white/20'
                            }`}
                          >
                            {hasCustomAdminCreds ? 'Included in Prompt ✓' : 'Enter Name & Password'}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div>
                            <label
                              htmlFor="step6-admin-name"
                              className="block text-[11px] font-bold text-forest-surface/85 mb-1"
                            >
                              Admin Name:
                            </label>
                            <input
                              id="step6-admin-name"
                              type="text"
                              value={adminName}
                              onChange={(e) => setAdminName(e.target.value)}
                              placeholder="e.g. admin or ahmed"
                              className="w-full px-3 py-2 rounded-xl bg-white text-forest-darkest font-mono text-xs font-bold border-2 border-neon/70 focus:border-neon outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="step6-admin-password"
                              className="block text-[11px] font-bold text-forest-surface/85 mb-1"
                            >
                              Admin Password:
                            </label>
                            <input
                              id="step6-admin-password"
                              type="text"
                              value={adminPassword}
                              onChange={(e) => setAdminPassword(e.target.value)}
                              placeholder="e.g. Batna2026!"
                              className="w-full px-3 py-2 rounded-xl bg-white text-forest-darkest font-mono text-xs font-bold border-2 border-neon/70 focus:border-neon outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Admin features preview bar */}
                      <div className="px-5 py-2.5 bg-forest-mid/60 border-b border-neon/15 flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono font-black uppercase text-neon">
                          Admin Dashboard Includes:
                        </span>
                        {selectedIdea.adminFeatures.map((feat) => (
                          <span
                            key={feat}
                            className="px-2 py-0.5 rounded-lg bg-forest-darkest/70 border border-neon/30 text-[11px] font-bold text-forest-surface"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>

                      <pre className="p-5 text-xs sm:text-[13px] font-mono leading-relaxed text-forest-surface/95 whitespace-pre-wrap overflow-x-auto max-h-[360px] overflow-y-auto">
                        {personalizedBackendAdminPrompt}
                      </pre>
                    </div>

                    {/* Part C: Admin Login Summary + Push Live to Netlify */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white border-2 border-forest p-4 shadow-xs">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-7 h-7 rounded-lg bg-neon text-forest-darkest border border-forest flex items-center justify-center">
                            <UserPlus className="w-4 h-4" />
                          </span>
                          <h4 className="font-sans font-black text-sm text-forest-darkest">
                            3.3 Your Admin Dashboard Login
                          </h4>
                        </div>
                        <p className="text-xs font-semibold text-muted leading-relaxed">
                          After OpenCode finishes Prompt 3.2, open{' '}
                          <code className="font-mono font-bold text-forest-darkest">/admin.html</code> and sign in with
                          Name:{' '}
                          <code className="px-1.5 py-0.5 rounded bg-forest-surface font-mono font-black text-forest-darkest">
                            {resolvedAdminName}
                          </code>{' '}
                          &amp; Password:{' '}
                          <code className="px-1.5 py-0.5 rounded bg-forest-surface font-mono font-black text-forest-darkest">
                            {resolvedAdminPassword}
                          </code>
                          .
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white border-2 border-forest p-4 shadow-xs">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-forest text-neon flex items-center justify-center">
                              <Rocket className="w-4 h-4" />
                            </span>
                            <h4 className="font-sans font-black text-sm text-forest-darkest">
                              3.4 Push Live to Netlify
                            </h4>
                          </div>
                          <CopyButton
                            text={gitPushBackendBlock}
                            label="Copy Push"
                            variant="subtle"
                          />
                        </div>
                        <pre className="rounded-xl bg-forest-darkest text-neon p-2.5 font-mono text-[11px] overflow-x-auto">
                          {gitPushBackendBlock}
                        </pre>
                      </div>
                    </div>

                    {/* Stage Navigation */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => goToStage(2)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-forest-surface text-forest-darkest border-2 border-forest font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Git &amp; Netlify</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => goToStage(4)}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-forest hover:bg-forest-mid text-neon border-2 border-forest shadow-brutal-sm font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <span>Backend &amp; Admin Live! Next: Test Your App</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ====================================================== */}
                {/* STAGE 4: TEST YOUR LIVE FULL-STACK APPLICATION         */}
                {/* ====================================================== */}
                {stage === 4 && selectedIdea && (
                  <motion.div
                    key="stage-4-test"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    {/* Header & Progress Bar */}
                    <div className="rounded-3xl bg-white border-[3px] border-forest p-5 sm:p-6 shadow-brutal-sm">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono font-black text-xs px-2.5 py-0.5 rounded-lg bg-neon text-forest-darkest border border-forest">
                              PHASE 4 OF 4
                            </span>
                            <span className="text-xs font-black uppercase tracking-wider text-muted">
                              Real-World QA &amp; Verification
                            </span>
                          </div>
                          <h2 className="font-sans font-black text-2xl sm:text-3xl text-forest-darkest">
                            Test Your Live Application End-to-End
                          </h2>
                          <p className="text-xs sm:text-sm font-semibold text-muted mt-1">
                            Never trust &quot;it looks fine&quot; — click each check below as you verify{' '}
                            <strong>{selectedIdea.algeriaBrandName}</strong> live on Netlify &amp; Supabase.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {normalizedLiveUrl && (
                            <a
                              href={normalizedLiveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-surface hover:bg-neon border-2 border-forest text-xs font-black text-forest-darkest"
                            >
                              <span>Public App</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {adminLiveUrl && (
                            <a
                              href={adminLiveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest text-neon hover:bg-forest-mid border-2 border-forest text-xs font-black"
                            >
                              <span>/admin.html</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div>
                        <div className="flex items-center justify-between text-xs font-black mb-1.5">
                          <span className="text-forest-darkest">QA Verification Progress</span>
                          <span className="font-mono text-forest">
                            {completedTestsCount} / {totalTests} Passed
                          </span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-forest-surface border border-forest/25 overflow-hidden">
                          <motion.div
                            className="h-full bg-neon"
                            initial={{ width: 0 }}
                            animate={{ width: `${(completedTestsCount / totalTests) * 100}%` }}
                            transition={{ duration: 0.25 }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Interactive 6-Check Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedIdea.testChecklist.map((check, idx) => {
                        const isChecked = Boolean(checkedTests[check.id]);
                        return (
                          <button
                            key={check.id}
                            type="button"
                            onClick={() => toggleTest(check.id)}
                            className={`text-left rounded-2xl border-2 p-4 transition-all cursor-pointer flex items-start gap-3 ${
                              isChecked
                                ? 'bg-neon/20 border-forest shadow-brutal-sm'
                                : 'bg-white border-forest/25 hover:border-forest shadow-xs'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex-shrink-0 ${
                                isChecked ? 'text-forest' : 'text-muted'
                              }`}
                            >
                              {isChecked ? (
                                <SquareCheckBig className="w-5 h-5" />
                              ) : (
                                <Square className="w-5 h-5" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-start gap-2 mb-0.5">
                                <span className="font-mono font-black text-[10px] px-1.5 py-0.5 rounded bg-forest text-neon whitespace-nowrap flex-shrink-0 mt-0.5">
                                  TEST 0{idx + 1}
                                </span>
                                <span
                                  className={`font-sans font-black text-xs sm:text-sm ${
                                    isChecked ? 'text-forest-darkest line-through decoration-forest/60' : 'text-forest-darkest'
                                  }`}
                                >
                                  {check.title}
                                </span>
                              </div>
                              <p className="text-xs font-semibold text-muted leading-relaxed">
                                {check.detail}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Copyable Debug Prompt Helper */}
                    <div className="rounded-2xl bg-forest-surface border-2 border-dashed border-forest/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white border-2 border-forest text-gdgc-red flex items-center justify-center flex-shrink-0">
                          <Bug className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-sans font-black text-xs sm:text-sm text-forest-darkest">
                            Spotted an error in DevTools Console (F12) or RLS?
                          </div>
                          <p className="text-xs font-semibold text-muted">
                            Copy this clean debugging prompt, paste the error into OpenCode, then re-push with{' '}
                            <code>git push</code>!
                          </p>
                        </div>
                      </div>
                      <CopyButton
                        text={DEBUG_HELPER_PROMPT}
                        label="Copy Debug Prompt"
                        copiedLabel="Debug Prompt Copied!"
                        variant="forest"
                        className="flex-shrink-0"
                      />
                    </div>

                    {/* Stage Navigation */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => goToStage(3)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-forest-surface text-forest-darkest border-2 border-forest font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Supabase MCP</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => goToStage(5)}
                        className={`inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl border-2 border-forest shadow-brutal-sm font-black text-xs sm:text-sm cursor-pointer transition-all ${
                          completedTestsCount === totalTests
                            ? 'bg-neon text-forest-darkest hover:bg-neon-light'
                            : 'bg-forest text-neon hover:bg-forest-mid'
                        }`}
                      >
                        <Trophy className="w-4 h-4" />
                        <span>Finish Testing &amp; Celebrate!</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ====================================================== */}
                {/* STAGE 5: CONGRATULATIONS! FIRST SOFTWARE PRODUCT BUILT */}
                {/* ====================================================== */}
                {stage === 5 && selectedIdea && (
                  <motion.div
                    key="stage-5-congrats"
                    initial={{ opacity: 0, scale: 0.96, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.16 } }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="space-y-6"
                  >
                    {/* Main Celebration Banner */}
                    <div className="relative rounded-3xl bg-forest text-white border-4 border-neon p-6 sm:p-10 shadow-brutal-lg text-center overflow-hidden">
                      {/* Top 4-color GDGC stripe */}
                      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-gdgc-blue via-gdgc-red via-gdgc-yellow to-gdgc-green" />

                      {/* Animated Trophy Emblem */}
                      <motion.div
                        initial={{ scale: 0.7, rotate: -8 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className="w-20 h-20 rounded-3xl bg-neon text-forest-darkest border-4 border-white shadow-brutal mx-auto flex items-center justify-center mb-5"
                      >
                        <Trophy className="w-10 h-10" />
                      </motion.div>

                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-darkest border border-neon/50 text-neon font-mono font-black text-xs uppercase tracking-wider mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Mission Accomplished · GDGC Univ. Batna 2</span>
                      </div>

                      <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-3">
                        Congratulations! You Built Your{' '}
                        <span className="text-neon underline decoration-white/40 underline-offset-4">
                          First Software Product!
                        </span>
                      </h2>

                      <p className="text-sm sm:text-base font-semibold text-forest-surface/90 max-w-2xl mx-auto leading-relaxed mb-6">
                        You stepped beyond syntax memorization and shipped a real, live full-stack application for
                        Algeria — complete with a crisp frontend UI, automated GitHub → Netlify hosting, a 24/7
                        Supabase PostgreSQL backend, and a secure Admin Dashboard!
                      </p>

                      {/* Personalized Shipped Product Badge */}
                      <div className="max-w-2xl mx-auto rounded-2xl bg-forest-darkest/90 border-2 border-neon/50 p-4 sm:p-5 text-left">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-white/10">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-neon text-forest-darkest flex items-center justify-center flex-shrink-0">
                              {IDEA_ICONS[selectedIdea.iconKey]}
                            </div>
                            <div>
                              <div className="font-mono text-[10px] font-black uppercase text-neon">
                                Live Product Shipped
                              </div>
                              <div className="font-sans font-black text-base sm:text-lg text-white">
                                {selectedIdea.algeriaBrandName}
                              </div>
                              <div className="text-xs font-semibold text-forest-surface/75">
                                {selectedIdea.title} · Tables: {selectedIdea.tables.join(', ')}
                              </div>
                            </div>
                          </div>

                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neon text-forest-darkest font-mono font-black text-xs">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>LIVE 24/7</span>
                          </span>
                        </div>

                        {/* Shipped Stack Pills */}
                        <div className="flex flex-wrap items-center gap-1.5 mb-3">
                          {[
                            'HTML / CSS / JS',
                            'OpenCode AI',
                            'Git & GitHub',
                            'Netlify HTTPS',
                            'Supabase Postgres + RLS',
                            'Admin Dashboard',
                          ].map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-[11px] font-bold text-forest-surface"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {normalizedLiveUrl && (
                          <div className="flex flex-wrap items-center gap-2 pt-2">
                            <a
                              href={normalizedLiveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neon text-forest-darkest font-black text-xs"
                            >
                              <span>Open Public App</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={adminLiveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-black text-xs"
                            >
                              <span>Open Admin Dashboard</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 3 Takeaways */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      {[
                        {
                          title: 'You Left Localhost Forever',
                          desc: 'Your software now lives on a public HTTPS link that anyone in Algeria can open from their phone.',
                        },
                        {
                          title: 'You Built Like an Engineer',
                          desc: 'You structured the UI, separated the data layer, configured real Postgres RLS, and verified live QA.',
                        },
                        {
                          title: 'Ready for Step 07 & Beyond',
                          desc: 'Repeat this exact loop to launch portfolio products, campus tools, or real client systems!',
                        },
                      ].map((card, i) => (
                        <div
                          key={card.title}
                          className="rounded-2xl bg-white border-2 border-forest p-4 shadow-brutal-sm"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="w-6 h-6 rounded-lg bg-neon border border-forest font-mono font-black text-xs text-forest-darkest flex items-center justify-center">
                              {i + 1}
                            </span>
                            <h3 className="font-sans font-black text-sm text-forest-darkest">
                              {card.title}
                            </h3>
                          </div>
                          <p className="text-xs font-semibold text-muted leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Finale Buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleResetToIdeas}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-forest-surface text-forest-darkest border-2 border-forest shadow-brutal-sm font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Try Another Project Idea</span>
                      </button>

                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neon hover:bg-neon-light text-forest-darkest border-2 border-forest shadow-brutal-sm font-black text-xs sm:text-sm cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Back to Workshop Program</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
