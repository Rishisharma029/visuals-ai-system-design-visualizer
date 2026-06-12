'use client';

import React, { useState } from 'react';
import { useInterviewStore } from '@/app/stores/interviewStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { interviewChallenges } from '@/app/data/interview';
import { architectureTemplates } from '@/app/data/templates';
import { compareArchitectures } from '@/app/lib/analysis/compare';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Lightbulb,
  Award,
  CheckCircle,
  AlertTriangle,
  X,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';

export const InterviewWidget = () => {
  const {
    activeChallengeId,
    isChallengeActive,
    timeLeft,
    showHintIdx,
    evaluationResult,
    showNextHint,
    setEvaluationResult,
    markChallengeCompleted,
    resetChallenge,
    stopChallenge,
  } = useInterviewStore();

  const { nodes, edges } = useCanvasStore();
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showDetails, setShowDetails] = useState(true);

  if (!isChallengeActive || !activeChallengeId) return null;

  const challenge = interviewChallenges.find((c) => c.id === activeChallengeId);
  if (!challenge) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleEvaluate = () => {
    setIsEvaluating(true);
    const referenceArch = architectureTemplates.find(
      (t) => t.id === challenge.referenceArchitectureId
    );

    if (!referenceArch) {
      toast.error('Reference architecture not found for this challenge.');
      setIsEvaluating(false);
      return;
    }

    setTimeout(() => {
      const result = compareArchitectures(
        nodes,
        edges,
        referenceArch.nodes,
        referenceArch.edges
      );
      setEvaluationResult(result);
      setIsEvaluating(false);

      if (result.matchScore >= 70) {
        markChallengeCompleted(challenge.id);
        toast.success(`Success! Architecture score: ${result.matchScore}%`);
      } else {
        toast.error(`Review requested. Score: ${result.matchScore}%`);
      }
    }, 1200);
  };

  const handleQuit = () => {
    resetChallenge();
    toast.info('Challenge sandbox exited.');
  };

  return (
    <div className="absolute top-4 right-4 z-30 max-w-sm w-full select-none font-sans">
      <div className="bg-[#0d1117]/90 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-blue-900/40 via-purple-900/30 to-slate-900/40 border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <div className="text-[10px] font-bold text-blue-400 tracking-wider uppercase">
              Challenge Session Active
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Timer */}
            <div className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded-full border border-white/[0.05]">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-mono font-bold text-slate-100">
                {formatTime(timeLeft)}
              </span>
            </div>

            <button
              onClick={handleQuit}
              className="text-slate-500 hover:text-slate-200 transition"
              title="Quit Challenge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Challenge Summary */}
        <div className="p-4 space-y-3.5">
          <div>
            <h3 className="text-xs font-bold text-white tracking-tight">
              {challenge.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                Limit: {challenge.timeLimit}m
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-700" />
              <span
                className={`text-[9px] font-bold uppercase tracking-wider ${
                  challenge.difficulty === 'hard'
                    ? 'text-rose-400'
                    : 'text-amber-400'
                }`}
              >
                {challenge.difficulty}
              </span>
            </div>
          </div>

          {/* Collapsible details toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-[10px] font-semibold text-slate-400 hover:text-white underline transition"
            >
              {showDetails ? 'Hide details' : 'Show prompt details'}
            </button>
          </div>

          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden space-y-3"
              >
                <p className="text-[11px] text-slate-400 leading-relaxed bg-white/[0.02] p-2.5 rounded-xl border border-white/[0.04]">
                  {challenge.description}
                </p>

                {/* Hints */}
                <div className="border border-white/[0.05] rounded-xl bg-black/20 p-2.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Hints
                    </span>
                    {showHintIdx === null ? (
                      <button
                        onClick={() => showNextHint(challenge.hints.length)}
                        className="text-[10px] font-bold text-blue-400 hover:text-blue-300 hover:underline"
                      >
                        Reveal Hint
                      </button>
                    ) : (
                      showHintIdx < challenge.hints.length - 1 && (
                        <button
                          onClick={() => showNextHint(challenge.hints.length)}
                          className="text-[10px] font-bold text-blue-400 hover:text-blue-300 hover:underline"
                        >
                          Next Hint ({showHintIdx + 1}/{challenge.hints.length})
                        </button>
                      )
                    )}
                  </div>

                  {showHintIdx !== null && (
                    <p className="text-[11px] text-amber-200/90 leading-relaxed">
                      {challenge.hints[showHintIdx]}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action buttons */}
          <div className="pt-2 border-t border-white/[0.05] flex gap-2">
            <button
              onClick={handleEvaluate}
              disabled={isEvaluating}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/15 transition-all disabled:opacity-50"
            >
              <Award className="w-3.5 h-3.5" />
              <span>{isEvaluating ? 'Grading...' : 'Evaluate Design'}</span>
            </button>
          </div>

          {/* Evaluation result overlay inside the widget */}
          {evaluationResult && (
            <div className="mt-3 p-3 rounded-xl border border-white/[0.05] bg-black/40 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Result Analysis
                </span>
                <span
                  className={`text-xs font-black font-mono px-2 py-0.5 rounded ${
                    evaluationResult.matchScore >= 70
                      ? 'bg-emerald-950/40 border border-emerald-800 text-emerald-400'
                      : 'bg-rose-950/40 border border-rose-900/50 text-rose-400'
                  }`}
                >
                  {evaluationResult.matchScore}% Score
                </span>
              </div>

              <p className="text-[11px] text-slate-300 leading-normal">
                {evaluationResult.feedback}
              </p>

              {evaluationResult.matchScore >= 70 ? (
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-lg">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Completed! You can exit the sandbox.</span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1 text-[10px] text-amber-400">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Suggestions:</span>
                  </div>
                  <ul className="text-[10px] text-slate-400 list-disc list-inside space-y-1">
                    {evaluationResult.missingComponents.slice(0, 2).map((c, i) => (
                      <li key={i} className="truncate">
                        Place a {c.name}
                      </li>
                    ))}
                    {evaluationResult.missingConnections.slice(0, 2).map((c, i) => (
                      <li key={i} className="truncate">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterviewWidget;
