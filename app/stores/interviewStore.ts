'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ComparisonResult } from '@/app/types';

interface InterviewState {
  completedChallenges: string[];
  activeChallengeId: string | null;
  isChallengeActive: boolean;
  timeLeft: number; // in seconds
  showHintIdx: number | null;
  evaluationResult: ComparisonResult | null;

  // Actions
  startChallenge: (challengeId: string, timeLimitMinutes: number) => void;
  tickTime: () => void;
  stopChallenge: () => void;
  resetChallenge: () => void;
  showNextHint: (maxHints: number) => void;
  setEvaluationResult: (result: ComparisonResult | null) => void;
  markChallengeCompleted: (challengeId: string) => void;
  resetAllProgress: () => void;
}

export const useInterviewStore = create<InterviewState>()(
  persist(
    (set, get) => ({
      completedChallenges: [],
      activeChallengeId: null,
      isChallengeActive: false,
      timeLeft: 0,
      showHintIdx: null,
      evaluationResult: null,

      startChallenge: (challengeId, timeLimitMinutes) => {
        set({
          activeChallengeId: challengeId,
          isChallengeActive: true,
          timeLeft: timeLimitMinutes * 60,
          showHintIdx: null,
          evaluationResult: null,
        });
      },

      tickTime: () => {
        const { timeLeft, isChallengeActive } = get();
        if (!isChallengeActive) return;
        if (timeLeft <= 1) {
          set({ timeLeft: 0, isChallengeActive: false });
        } else {
          set({ timeLeft: timeLeft - 1 });
        }
      },

      stopChallenge: () => {
        set({ isChallengeActive: false });
      },

      resetChallenge: () => {
        set({
          activeChallengeId: null,
          isChallengeActive: false,
          timeLeft: 0,
          showHintIdx: null,
          evaluationResult: null,
        });
      },

      showNextHint: (maxHints) => {
        const current = get().showHintIdx;
        if (current === null) {
          set({ showHintIdx: 0 });
        } else if (current < maxHints - 1) {
          set({ showHintIdx: current + 1 });
        }
      },

      setEvaluationResult: (result) => {
        set({ evaluationResult: result });
      },

      markChallengeCompleted: (challengeId) => {
        const { completedChallenges } = get();
        if (!completedChallenges.includes(challengeId)) {
          set({
            completedChallenges: [...completedChallenges, challengeId],
          });
        }
      },

      resetAllProgress: () => {
        set({
          completedChallenges: [],
          activeChallengeId: null,
          isChallengeActive: false,
          timeLeft: 0,
          showHintIdx: null,
          evaluationResult: null,
        });
      },
    }),
    {
      name: 'visuals-ai-interview',
      partialize: (state) => ({
        completedChallenges: state.completedChallenges,
      }),
    }
  )
);
