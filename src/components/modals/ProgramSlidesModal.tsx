import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Presentation,
  RotateCcw,
  Sparkles,
  Network,
  AlertTriangle,
  Wrench,
  Layers,
  Rocket,
  Compass,
} from 'lucide-react';
import { PROGRAM_STEPS } from '../../data/programData';
import { PROGRAM_SLIDE_DECKS } from '../../data/programSlidesData';
import { IntroStepSlides } from './slides/IntroStepSlides';
import { SystemDesignStepSlides } from './slides/SystemDesignStepSlides';
import { ChallengesStepSlides } from './slides/ChallengesStepSlides';
import { ToolsStepSlides, ToolSlideKind } from './slides/ToolsStepSlides';
import { WorkflowStepSlides, WorkflowSlideKind } from './slides/WorkflowStepSlides';

interface ProgramSlidesModalProps {
  activeStepNumber: number | null;
  onClose: () => void;
}

const STEP_MODAL_ICONS: Record<number, React.ReactNode> = {
  1: <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />,
  2: <Network className="w-4 h-4 sm:w-5 sm:h-5" />,
  3: <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />,
  4: <Wrench className="w-4 h-4 sm:w-5 sm:h-5" />,
  5: <Layers className="w-4 h-4 sm:w-5 sm:h-5" />,
  6: <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />,
  7: <Compass className="w-4 h-4 sm:w-5 sm:h-5" />,
};

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 56 : -56,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -56 : 56,
    scale: 0.985,
  }),
};

export const ProgramSlidesModal: React.FC<ProgramSlidesModalProps> = ({
  activeStepNumber,
  onClose,
}) => {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [revealStep, setRevealStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const prevStepRef = useRef<number | null>(null);

  const isOpen =
    activeStepNumber !== null && Boolean(PROGRAM_SLIDE_DECKS[activeStepNumber]);
  const currentStep =
    PROGRAM_STEPS.find((s) => s.number === activeStepNumber) ?? PROGRAM_STEPS[0];

  const deck = PROGRAM_SLIDE_DECKS[currentStep.number] ?? PROGRAM_SLIDE_DECKS[1];
  const slides = deck.slides;
  const totalSlides = slides.length;
  const safeSlideIndex = Math.min(slideIndex, Math.max(totalSlides - 1, 0));
  const currentSlide = slides[safeSlideIndex];
  const maxRevealSteps = currentSlide.revealSteps ?? 1;
  const safeRevealStep = Math.min(Math.max(revealStep, 1), maxRevealSteps);

  const isFirstSlide = safeSlideIndex === 0;
  const isLastSlide = safeSlideIndex >= totalSlides - 1;
  const isAtBeginning = isFirstSlide && safeRevealStep <= 1;
  const isAtEnd = isLastSlide && safeRevealStep >= maxRevealSteps;

  // Reset to Slide 1 / Reveal 1 smoothly when opening a step's presentation
  useEffect(() => {
    if (activeStepNumber !== null && activeStepNumber !== prevStepRef.current) {
      setDirection(1);
      setSlideIndex(0);
      setRevealStep(1);
    }
    prevStepRef.current = activeStepNumber;
  }, [activeStepNumber]);

  const handlePrev = () => {
    if (safeRevealStep > 1) {
      setRevealStep((prev) => Math.max(1, prev - 1));
      return;
    }
    if (isFirstSlide) return;
    const prevIdx = Math.max(0, safeSlideIndex - 1);
    const prevMaxReveal = slides[prevIdx]?.revealSteps ?? 1;
    setDirection(-1);
    setSlideIndex(prevIdx);
    setRevealStep(prevMaxReveal);
  };

  const handleNext = () => {
    if (safeRevealStep < maxRevealSteps) {
      setRevealStep((prev) => Math.min(maxRevealSteps, prev + 1));
      return;
    }
    if (!isLastSlide) {
      setDirection(1);
      setSlideIndex((prev) => Math.min(totalSlides - 1, prev + 1));
      setRevealStep(1);
      return;
    }
    onClose();
  };

  const handleJumpSlide = (targetIndex: number) => {
    if (targetIndex === safeSlideIndex) return;
    setDirection(targetIndex > safeSlideIndex ? 1 : -1);
    setSlideIndex(targetIndex);
    setRevealStep(1);
  };

  const handleCanvasClick = () => {
    if (safeRevealStep < maxRevealSteps) {
      setRevealStep((prev) => Math.min(maxRevealSteps, prev + 1));
    }
  };

  // Lock body scroll and handle keyboard navigation while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (safeRevealStep < maxRevealSteps) {
          setRevealStep((prev) => Math.min(maxRevealSteps, prev + 1));
        } else if (!isLastSlide) {
          setDirection(1);
          setSlideIndex((prev) => Math.min(totalSlides - 1, prev + 1));
          setRevealStep(1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (safeRevealStep > 1) {
          setRevealStep((prev) => Math.max(1, prev - 1));
        } else if (!isFirstSlide) {
          const prevIdx = Math.max(0, safeSlideIndex - 1);
          const prevMaxReveal = slides[prevIdx]?.revealSteps ?? 1;
          setDirection(-1);
          setSlideIndex(prevIdx);
          setRevealStep(prevMaxReveal);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    isOpen,
    isFirstSlide,
    isLastSlide,
    safeSlideIndex,
    safeRevealStep,
    maxRevealSteps,
    totalSlides,
    slides,
    onClose,
  ]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-2.5 sm:p-5 lg:p-8 bg-forest-darkest/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Step ${currentStep.step} Presentation Slides`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.94,
              y: 16,
              transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 28, mass: 0.9 }}
            onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-[92vh] sm:h-[88vh] bg-white rounded-3xl border-4 border-forest shadow-brutal-lg flex flex-col overflow-hidden"
          >
            {/* Top GDGC 4-Color Accent Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-gdgc-blue via-gdgc-red via-gdgc-yellow to-gdgc-green flex-shrink-0" />

            {/* ============================================================ */}
            {/* WINDOW HEADER: STEP INFO, SLIDE COUNTER & CLOSE BUTTON       */}
            {/* ============================================================ */}
            <div className="px-4 sm:px-7 py-3 sm:py-4 border-b-2 border-forest/15 bg-white flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
              {/* Active Step Badge & Title */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-neon text-forest-darkest border-2 border-forest shadow-brutal-sm flex items-center justify-center flex-shrink-0">
                  {STEP_MODAL_ICONS[currentStep.number]}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono font-black text-[11px] px-2 py-0.5 rounded-md bg-forest text-neon">
                      STEP {currentStep.step}
                    </span>
                    <span className="text-[11px] font-black uppercase tracking-wider text-muted truncate">
                      {currentStep.category}
                    </span>
                  </div>
                  <h3 className="font-sans font-black text-sm sm:text-lg text-forest-darkest truncate">
                    {currentStep.title}
                  </h3>
                </div>
              </div>

              {/* Right Controls: Slide Counter & Close Button */}
              <div className="flex items-center gap-2 sm:gap-3 ml-auto">
                <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-xl bg-forest-surface border-2 border-forest/20 font-mono font-black text-xs text-forest-darkest">
                  Slide 0{safeSlideIndex + 1} / 0{totalSlides}
                </span>

                {/* Close Window Button */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close slide window"
                  className="w-10 h-10 rounded-xl bg-forest-surface hover:bg-neon text-forest-darkest border-2 border-forest flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* ============================================================ */}
            {/* MAIN WEBSLIDE STAGE                                          */}
            {/* ============================================================ */}
            <div className="relative flex-1 min-h-0 bg-forest-surface/70 p-2.5 sm:p-5 lg:p-7 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${currentStep.step}-${currentSlide.id}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={handleCanvasClick}
                  className={`w-full h-full max-w-5xl rounded-2xl sm:rounded-3xl bg-white border-2 sm:border-[3px] border-forest/30 shadow-brutal-sm relative overflow-y-auto flex flex-col p-4 sm:p-6 lg:p-7 ${safeRevealStep < maxRevealSteps ? 'cursor-pointer' : ''
                    }`}
                >
                  {/* Subtle Presentation Canvas Dot Grid */}
                  <div
                    className="absolute inset-0 bg-[radial-gradient(#093316_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.055] pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Top Slide Bar: Slide Coordinate + Sequential Reveal Pills */}
                  <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4 flex-shrink-0">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-surface border border-forest/20 text-[11px] font-mono font-black text-forest-darkest">
                      <span className="w-2 h-2 rounded-full bg-neon" />
                      <span>
                        STEP {currentStep.step} · SLIDE 0{safeSlideIndex + 1} / 0{totalSlides}
                      </span>
                    </div>

                    {maxRevealSteps > 1 && (
                      <div
                        className="inline-flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="hidden sm:inline text-[10px] font-black uppercase tracking-wider text-muted mr-0.5">
                          Appear:
                        </span>
                        {Array.from({ length: maxRevealSteps }, (_, idx) => {
                          const stepNum = idx + 1;
                          const isShown = stepNum <= safeRevealStep;
                          return (
                            <button
                              key={stepNum}
                              type="button"
                              onClick={() => setRevealStep(stepNum)}
                              title={`Show up to element ${stepNum}`}
                              className={`w-6 h-6 rounded-lg font-mono font-black text-[11px] border transition-all cursor-pointer ${isShown
                                ? 'bg-neon text-forest-darkest border-forest shadow-xs'
                                : 'bg-forest-surface text-muted border-forest/20 hover:border-forest'
                                }`}
                            >
                              {stepNum}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => setRevealStep(1)}
                          title="Replay slide reveal order"
                          aria-label="Replay slide animations"
                          className="ml-1 p-1.5 rounded-lg bg-forest-surface hover:bg-neon/40 text-forest-darkest border border-forest/20 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Slide Content Body: Custom Illustrated Slides OR Empty Canvas */}
                  <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center w-full">
                    {currentSlide.customKind === 'system-design-3d-overview' ? (
                      <SystemDesignStepSlides revealStep={safeRevealStep} />
                    ) : currentSlide.customKind === 'challenges-intro' ||
                      currentSlide.customKind === 'challenges-problem-24h' ||
                      currentSlide.customKind === 'challenges-dev-steps' ||
                      currentSlide.customKind === 'challenges-tools-bridge' ? (
                      <ChallengesStepSlides
                        kind={currentSlide.customKind}
                        revealStep={safeRevealStep}
                      />
                    ) : currentSlide.customKind === 'tool-opencode' ||
                      currentSlide.customKind === 'tool-vscode' ||
                      currentSlide.customKind === 'tool-git' ||
                      currentSlide.customKind === 'tool-github' ||
                      currentSlide.customKind === 'tool-supabase' ||
                      currentSlide.customKind === 'tool-netlify' ? (
                      <ToolsStepSlides kind={currentSlide.customKind as ToolSlideKind} />
                    ) : currentSlide.customKind === 'workflow-tools-map' ||
                      currentSlide.customKind === 'workflow-ready-checkpoint' ? (
                      <WorkflowStepSlides
                        kind={currentSlide.customKind as WorkflowSlideKind}
                        revealStep={safeRevealStep}
                        onJumpToRequirements={() => {
                          onClose();
                          setTimeout(() => {
                            document
                              .querySelector('#requirements')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }, 260);
                        }}
                      />
                    ) : currentSlide.customKind ? (
                      <IntroStepSlides
                        kind={currentSlide.customKind}
                        revealStep={safeRevealStep}
                      />
                    ) : (
                      <div className="flex flex-col items-center text-center max-w-md px-4">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-forest-surface border-2 border-dashed border-forest/35 flex items-center justify-center text-forest/55 mb-5">
                          <Presentation className="w-8 h-8 sm:w-10 sm:h-10" />
                        </div>
                        <span className="font-mono font-black text-xs uppercase tracking-widest text-muted mb-2">
                          Empty WebSlide · 0{safeSlideIndex + 1}
                        </span>
                        <h4 className="font-sans font-black text-xl sm:text-2xl text-forest-darkest/80 mb-2">
                          {currentStep.title}
                        </h4>
                        <p className="text-xs sm:text-sm font-semibold text-muted/85">
                          Slide placeholder ready for content.
                        </p>

                        {isLastSlide && (
                          <div className="mt-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon/25 border border-forest/30 text-xs font-black text-forest-darkest">
                            <span>End of Step {currentStep.step} presentation</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ============================================================ */}
            {/* BOTTOM NAVIGATION CONTROLS (PREVIOUS / DOTS / NEXT OR CLOSE) */}
            {/* ============================================================ */}
            <div className="px-4 sm:px-7 py-3 sm:py-4 border-t-2 border-forest/15 bg-white flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
              {/* Previous Button */}
              <button
                type="button"
                disabled={isAtBeginning}
                onClick={handlePrev}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm border-2 transition-all min-h-[42px] ${isAtBeginning
                  ? 'bg-forest-surface/60 text-muted border-forest/15 opacity-45 cursor-not-allowed'
                  : 'bg-forest-surface text-forest-darkest border-forest hover:bg-neon/30 cursor-pointer shadow-xs'
                  }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {/* Center Slide Dots & Status Hint */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2" role="group" aria-label="Slide pagination">
                  {slides.map((slide, idx) => {
                    const isActiveDot = idx === safeSlideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => handleJumpSlide(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        aria-current={isActiveDot ? 'true' : undefined}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${isActiveDot
                          ? 'w-8 bg-forest border border-forest'
                          : 'w-2.5 bg-forest/20 hover:bg-forest/45'
                          }`}
                      />
                    );
                  })}
                </div>
                <span className="hidden sm:inline text-[11px] font-bold text-muted">
                  Slide {safeSlideIndex + 1} of {totalSlides}
                  {maxRevealSteps > 1 ? ` · Reveal ${safeRevealStep}/${maxRevealSteps}` : ''} · Use ← / → keys
                </span>
              </div>

              {/* Next Reveal / Next Slide / Finish & Close Button */}
              {!isAtEnd ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl bg-forest text-neon font-black text-xs sm:text-sm border-2 border-forest shadow-brutal-sm hover:bg-forest-mid hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer min-h-[42px]"
                >
                  <span>
                    {safeRevealStep < maxRevealSteps ? 'Next' : 'Next Slide'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <motion.button
                  type="button"
                  onClick={onClose}
                  initial={{ scale: 0.96 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl bg-neon text-forest-darkest font-black text-xs sm:text-sm border-2 border-forest shadow-brutal-sm hover:bg-neon-light transition-all cursor-pointer min-h-[42px]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finish &amp; Close</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
