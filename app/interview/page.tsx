'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { interviewChallenges } from '@/app/data/interview';
import { architectureTemplates } from '@/app/data/templates';
import { compareArchitectures } from '@/app/lib/analysis/compare';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useInterviewStore } from '@/app/stores/interviewStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  Play,
  Award,
  ChevronRight,
  Clock,
  Lightbulb,
  ShieldAlert,
  CheckCircle2,
  Eye,
  Trash2,
  Trophy,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';

function InterviewContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const challengeParam = searchParams.get('challenge');

  const { nodes, edges, loadTemplate, clearCanvas } = useCanvasStore();
  const {
    completedChallenges,
    activeChallengeId,
    isChallengeActive,
    timeLeft,
    showHintIdx,
    evaluationResult,
    startChallenge,
    stopChallenge,
    resetChallenge,
    showNextHint,
    setEvaluationResult,
    markChallengeCompleted,
    resetAllProgress,
  } = useInterviewStore();

  const [isEvaluating, setIsEvaluating] = useState(false);

  // Auto-start or select challenge if passed in query string
  useEffect(() => {
    if (challengeParam) {
      const challengeExists = interviewChallenges.find((c) => c.id === challengeParam);
      if (challengeExists && activeChallengeId !== challengeParam) {
        startChallenge(challengeExists.id, challengeExists.timeLimit);
        toast.success(`Challenge started: "${challengeExists.title}"!`);
      }
    }
  }, [challengeParam, startChallenge, activeChallengeId]);

  const activeChallenge = interviewChallenges.find((c) => c.id === activeChallengeId);

  const handleStartChallenge = (challenge: typeof interviewChallenges[0]) => {
    clearCanvas();
    startChallenge(challenge.id, challenge.timeLimit);
    toast.success(`Started "${challenge.title}" challenge!`);
    router.push('/canvas');
  };

  const handleEvaluate = () => {
    if (!activeChallenge) return;
    setIsEvaluating(true);

    const refArch = architectureTemplates.find(
      (t) => t.id === activeChallenge.referenceArchitectureId
    );
    if (!refArch) {
      toast.error('Reference architecture template not found.');
      setIsEvaluating(false);
      return;
    }

    setTimeout(() => {
      const result = compareArchitectures(nodes, edges, refArch.nodes, refArch.edges);
      setEvaluationResult(result);
      setIsEvaluating(false);

      if (result.matchScore >= 70) {
        markChallengeCompleted(activeChallenge.id);
        toast.success(`Challenge Passed! Score: ${result.matchScore}%`);
      } else {
        toast.error(`Score is ${result.matchScore}%. Place missing components and connect them.`);
      }
    }, 1200);
  };

  const handleLoadReference = () => {
    if (!activeChallenge) return;
    const refArch = architectureTemplates.find(
      (t) => t.id === activeChallenge.referenceArchitectureId
    );
    if (refArch) {
      loadTemplate(refArch);
      toast.success('Loaded reference architecture on canvas.');
      router.push('/canvas');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Stats
  const completionRate = Math.round((completedChallenges.length / interviewChallenges.length) * 100);

  return (
    <div className="flex-1 overflow-y-auto bg-[#07090f] p-6 md:p-10 select-none font-sans relative">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Header */}
        <div className="border-b border-white/[0.06] pb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400 mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Interview Simulator</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
              System Design Interview Prep
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Solve real-world system design challenges under timed conditions. Build the nodes, route requests correctly, and analyze your solution against industry standards.
            </p>
          </div>

          {isChallengeActive && activeChallenge && (
            <div className="flex items-center gap-4 bg-white/[0.02] backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/[0.08] shadow-lg">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Timed Challenge running</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-lg border border-white/[0.05]">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-bold text-white font-mono text-sm leading-none">{formatTime(timeLeft)}</span>
              </div>
              <button
                onClick={resetChallenge}
                className="text-xs text-rose-400 hover:text-rose-300 font-semibold underline transition cursor-pointer"
              >
                Quit
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {isChallengeActive && activeChallenge ? (
            /* ACTIVE CHALLENGE INTERACTIVE DASHBOARD */
            <motion.div
              key="active-challenge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Challenge summary & Checklist */}
              <div className="lg:col-span-1 space-y-6">
                <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-md space-y-4 shadow-xl">
                  <button
                    onClick={() => router.push('/canvas')}
                    className="flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Canvas
                  </button>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Active Challenge</span>
                    <h2 className="text-lg font-bold text-white leading-tight">{activeChallenge.title}</h2>
                    <span className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                      activeChallenge.difficulty === 'hard'
                        ? 'bg-rose-950/20 border-rose-900/50 text-rose-400'
                        : 'bg-amber-950/20 border-amber-900/50 text-amber-400'
                    }`}>
                      {activeChallenge.difficulty}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed bg-white/[0.01] p-3.5 rounded-xl border border-white/[0.04]">
                    {activeChallenge.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Evaluation criteria</h4>
                    <ul className="text-xs text-slate-400 space-y-2.5">
                      {activeChallenge.evaluationCriteria.map((criteria, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-500/80 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{criteria}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2.5 pt-3">
                    <button
                      onClick={() => router.push('/canvas')}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/10 hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Resume Canvas Design</span>
                    </button>
                  </div>
                </div>

                {/* Hints Box */}
                <div className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-md space-y-3 shadow-xl">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="h-4 w-4 text-amber-500" /> Hints
                    </h4>
                    {showHintIdx === null ? (
                      <button
                        onClick={() => showNextHint(activeChallenge.hints.length)}
                        className="text-[10px] font-bold text-blue-400 hover:underline cursor-pointer"
                      >
                        Show First Hint
                      </button>
                    ) : (
                      showHintIdx < activeChallenge.hints.length - 1 && (
                        <button
                          onClick={() => showNextHint(activeChallenge.hints.length)}
                          className="text-[10px] font-bold text-blue-400 hover:underline cursor-pointer"
                        >
                          Show Next Hint ({showHintIdx + 1}/{activeChallenge.hints.length})
                        </button>
                      )
                    )}
                  </div>

                  <div className="text-xs leading-relaxed text-slate-350">
                    {showHintIdx !== null ? (
                      <p className="p-3.5 rounded-xl bg-black/30 border border-white/[0.04] text-amber-200/90">
                        {activeChallenge.hints[showHintIdx]}
                      </p>
                    ) : (
                      <p className="text-slate-500 italic">Hints can be revealed sequentially if you get stuck.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Assessment Panel */}
              <div className="lg:col-span-2 space-y-6">
                <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-md space-y-6 shadow-xl">
                  <div className="flex items-center justify-between border-b border-white/[0.05] pb-4">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-blue-400" />
                      <h2 className="text-base font-bold text-white">Interactive Assessment Card</h2>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={handleEvaluate}
                        disabled={isEvaluating}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 shadow-md shadow-blue-500/10 cursor-pointer"
                      >
                        {isEvaluating ? 'Checking...' : 'Evaluate Canvas'}
                      </button>

                      <button
                        onClick={handleLoadReference}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-white/[0.08] bg-white/[0.02] text-slate-300 hover:text-white hover:bg-white/[0.05] transition cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Reference</span>
                      </button>
                    </div>
                  </div>

                  {/* Empty evaluation instructions */}
                  {!evaluationResult && !isEvaluating && (
                    <div className="text-center py-16 text-slate-500 space-y-3 border border-dashed border-white/[0.06] rounded-2xl bg-black/10">
                      <Trophy className="h-10 w-10 mx-auto text-slate-650 animate-bounce" />
                      <p className="text-xs font-semibold text-slate-300">Grade Your Sandbox Solution</p>
                      <p className="text-[11px] text-slate-500 max-w-sm mx-auto leading-relaxed">
                        Design the nodes and request flow routing in the canvas, then trigger evaluation to compare against the verified model.
                      </p>
                    </div>
                  )}

                  {isEvaluating && (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-500 space-y-3 border border-white/[0.04] rounded-2xl bg-black/20">
                      <div className="relative">
                        <Clock className="h-8 w-8 text-blue-400 animate-spin" />
                        <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-ping" />
                      </div>
                      <p className="text-xs text-slate-400 font-semibold">Running comparison pipeline...</p>
                    </div>
                  )}

                  {/* Evaluation Result card */}
                  {evaluationResult && !isEvaluating && (
                    <div className="space-y-6 animate-fade-in">
                      <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.01]">
                        <div className={`flex items-center justify-center w-16 h-16 rounded-full border-4 text-lg font-black font-mono shrink-0 shadow-lg ${
                          evaluationResult.matchScore >= 70
                            ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5 shadow-emerald-500/5'
                            : 'border-rose-500/50 text-rose-400 bg-rose-500/5 shadow-rose-500/5'
                        }`}>
                          {evaluationResult.matchScore}%
                        </div>
                        <div className="text-center sm:text-left text-xs leading-normal space-y-1">
                          <h4 className="font-bold text-slate-100 flex items-center justify-center sm:justify-start gap-1.5">
                            {evaluationResult.matchScore >= 70 ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                <span>Challenge Passed!</span>
                              </>
                            ) : (
                              <>
                                <ShieldAlert className="w-4 h-4 text-amber-500" />
                                <span>Design Review Required</span>
                              </>
                            )}
                          </h4>
                          <p className="text-slate-400">{evaluationResult.feedback}</p>
                        </div>
                      </div>

                      {/* Missing items list */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Missing nodes */}
                        <div className="space-y-3">
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            Missing Components ({evaluationResult.missingComponents.length})
                          </p>
                          {evaluationResult.missingComponents.length === 0 ? (
                            <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-950/15 border border-emerald-950/50 text-emerald-400 text-xs">
                              <CheckCircle2 className="h-4 w-4 shrink-0" />
                              <span>All reference nodes are present!</span>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {evaluationResult.missingComponents.map((item, i) => (
                                <div key={i} className="p-3.5 rounded-xl bg-black/40 border border-white/[0.05] text-xs">
                                  <p className="font-bold text-slate-200">{item.name}</p>
                                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">{item.reason}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Missing flows */}
                        <div className="space-y-3">
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            Missing Connections / Flows ({evaluationResult.missingConnections.length})
                          </p>
                          {evaluationResult.missingConnections.length === 0 ? (
                            <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-950/15 border border-emerald-950/50 text-emerald-400 text-xs">
                              <CheckCircle2 className="h-4 w-4 shrink-0" />
                              <span>All target flows are correctly routed!</span>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {evaluationResult.missingConnections.map((flow, i) => (
                                <div key={i} className="p-3 rounded-xl border border-rose-950 bg-rose-950/10 text-rose-300 leading-normal font-mono text-[10px] flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                                  <span>{flow}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            /* CHALLENGES GALLERY AND DASHBOARD */
            <motion.div
              key="challenges-gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8 animate-fade-in"
            >
              {/* Progress Summary dashboard banner */}
              <div className="p-6 rounded-3xl border border-white/[0.06] bg-gradient-to-r from-blue-950/20 via-purple-950/20 to-slate-900/30 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 shadow-md">
                    <Trophy className="h-6 w-6 text-blue-400" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-white leading-tight">Your Progress & Stats</h2>
                    <p className="text-xs text-slate-400 leading-none">
                      Complete architectures by matching at least 70% of reference parameters.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* Progress Bar */}
                  <div className="space-y-1.5 w-44">
                    <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
                      <span>Completed</span>
                      <span>{completedChallenges.length} / {interviewChallenges.length}</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/[0.04]">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                        style={{ width: `${completionRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="w-px h-10 bg-white/[0.08]" />

                  {/* Reset button */}
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to reset all your challenge scores?')) {
                        resetAllProgress();
                        toast.info('Completed challenges data reset successfully.');
                      }
                    }}
                    className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400 font-semibold hover:bg-white/[0.04] px-3 py-2 rounded-xl transition border border-transparent hover:border-red-950/30 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Reset Progress</span>
                  </button>
                </div>
              </div>

              {/* Grid of Challenges */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {interviewChallenges.map((c) => {
                  const isCompleted = completedChallenges.includes(c.id);
                  return (
                    <div
                      key={c.id}
                      className="group flex flex-col justify-between p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-md hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden shadow-xl"
                    >
                      {isCompleted && (
                        <div className="absolute top-0 right-0 bg-emerald-500/15 border-l border-b border-emerald-500/20 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-bl-xl flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Passed</span>
                        </div>
                      )}

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                            c.difficulty === 'hard'
                              ? 'bg-rose-950/20 border-rose-900/50 text-rose-400'
                              : 'bg-amber-950/20 border-amber-900/50 text-amber-400'
                          }`}>
                            {c.difficulty}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold uppercase tracking-wider">
                            <Clock className="w-3 h-3 text-slate-650" /> {c.timeLimit} mins
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-slate-100 group-hover:text-blue-400 transition-colors leading-tight">
                            {c.title}
                          </h3>
                          <p className="text-xs text-slate-400 mt-2.5 leading-relaxed line-clamp-3">
                            {c.description}
                          </p>
                        </div>

                        {/* Checklist previews */}
                        <div className="space-y-1.5 pt-3 border-t border-white/[0.04]">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Core Targets</span>
                          <div className="space-y-1">
                            {c.evaluationCriteria.slice(0, 2).map((crit, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
                                <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                                <span className="truncate">{crit}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Action */}
                      <div className="mt-5 pt-3 flex gap-2">
                        <button
                          onClick={() => handleStartChallenge(c)}
                          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer ${
                            isCompleted
                              ? 'border border-white/[0.08] bg-white/[0.02] text-slate-350 hover:bg-white/[0.04]'
                              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/10 hover:shadow-blue-500/25 hover:-translate-y-0.5'
                          }`}
                        >
                          <Play className="h-3 w-3 fill-current" />
                          <span>{isCompleted ? 'Retry Challenge' : 'Start Challenge'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function InterviewPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-slate-500 bg-[#07090f] font-sans">Loading interview challenges...</div>}>
      <InterviewContent />
    </Suspense>
  );
}
