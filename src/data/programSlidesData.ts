export type CustomSlideKind =
  | 'intro-student-basics'
  | 'intro-gap-problem'
  | 'intro-workshop-bridge'
  | 'intro-vibe-vs-ai-dev'
  | 'system-design-3d-overview'
  | 'challenges-intro'
  | 'challenges-problem-24h'
  | 'challenges-dev-steps'
  | 'challenges-tools-bridge'
  | 'tool-opencode'
  | 'tool-vscode'
  | 'tool-git'
  | 'tool-github'
  | 'tool-supabase'
  | 'tool-netlify'
  | 'workflow-tools-map'
  | 'workflow-ready-checkpoint';

export interface WebSlideItem {
  id: string;
  slideNumber: number;
  title?: string;
  subtitle?: string;
  isEmpty?: boolean;
  customKind?: CustomSlideKind;
  revealSteps?: number;
}

export interface StepSlideDeck {
  stepNumber: number;
  slides: WebSlideItem[];
}

export const PROGRAM_SLIDE_DECKS: Record<number, StepSlideDeck> = {
  1: {
    stepNumber: 1,
    slides: [
      {
        id: 'step-1-slide-1',
        slideNumber: 1,
        title: 'Where Every New CS Student Starts',
        customKind: 'intro-student-basics',
        revealSteps: 2,
      },
      {
        id: 'step-1-slide-2',
        slideNumber: 2,
        title: 'The University-to-Product Gap',
        customKind: 'intro-gap-problem',
        revealSteps: 3,
      },
      {
        id: 'step-1-slide-3',
        slideNumber: 3,
        title: 'Bridging to Beyond the Code',
        customKind: 'intro-workshop-bridge',
        revealSteps: 2,
      },
      {
        id: 'step-1-slide-4',
        slideNumber: 4,
        title: 'Beyond the Code — About!',
        customKind: 'intro-vibe-vs-ai-dev',
        revealSteps: 2,
      },
    ],
  },
  2: {
    stepNumber: 2,
    slides: [
      {
        id: 'step-2-slide-1',
        slideNumber: 1,
        title: 'How a Web Application Works (3D System Design)',
        customKind: 'system-design-3d-overview',
        revealSteps: 5,
      },
    ],
  },
  3: {
    stepNumber: 3,
    slides: [
      {
        id: 'step-3-slide-1',
        slideNumber: 1,
        title: 'Building This System Brings Real Challenges',
        customKind: 'challenges-intro',
        revealSteps: 2,
      },
      {
        id: 'step-3-slide-2',
        slideNumber: 2,
        title: 'Problem #1: Running 24/7 Without Budget',
        customKind: 'challenges-problem-24h',
        revealSteps: 2,
      },
      {
        id: 'step-3-slide-3',
        slideNumber: 3,
        title: 'The 4 Programmer Steps to Launch',
        customKind: 'challenges-dev-steps',
        revealSteps: 2,
      },
      {
        id: 'step-3-slide-4',
        slideNumber: 4,
        title: 'Why We Use Beginner-Friendly Free Tools',
        customKind: 'challenges-tools-bridge',
        revealSteps: 2,
      },
    ],
  },
  4: {
    stepNumber: 4,
    slides: [
      {
        id: 'step-4-slide-1',
        slideNumber: 1,
        title: 'OpenCode (or Any AI Agent)',
        customKind: 'tool-opencode',
        revealSteps: 1,
      },
      {
        id: 'step-4-slide-2',
        slideNumber: 2,
        title: 'VS Code + Live Server',
        customKind: 'tool-vscode',
        revealSteps: 1,
      },
      {
        id: 'step-4-slide-3',
        slideNumber: 3,
        title: 'Git',
        customKind: 'tool-git',
        revealSteps: 1,
      },
      {
        id: 'step-4-slide-4',
        slideNumber: 4,
        title: 'GitHub',
        customKind: 'tool-github',
        revealSteps: 1,
      },
      {
        id: 'step-4-slide-5',
        slideNumber: 5,
        title: 'Supabase',
        customKind: 'tool-supabase',
        revealSteps: 1,
      },
      {
        id: 'step-4-slide-6',
        slideNumber: 6,
        title: 'Netlify',
        customKind: 'tool-netlify',
        revealSteps: 1,
      },
    ],
  },
  5: {
    stepNumber: 5,
    slides: [
      {
        id: 'step-5-slide-1',
        slideNumber: 1,
        title: 'Role of Every Tool in Our System Design',
        customKind: 'workflow-tools-map',
        revealSteps: 5,
      },
      {
        id: 'step-5-slide-2',
        slideNumber: 2,
        title: 'Checkpoint 5.1 — Tools Downloaded & Ready',
        customKind: 'workflow-ready-checkpoint',
        revealSteps: 2,
      },
    ],
  },
};
