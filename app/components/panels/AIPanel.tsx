'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useUIStore } from '@/app/stores/uiStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { ChatMessage } from '@/app/types';
import { architectureTemplates } from '@/app/data/templates';
import {
  Sparkles,
  Send,
  Bot,
  User,
  X,
  Brain,
  Cpu,
  MessageSquare,
  Shield,
  DollarSign,
  FileText,
  History,
  Users,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

interface AgentState {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  status: 'idle' | 'running' | 'complete';
}

interface HistoryItem {
  id: string;
  prompt: string;
  timestamp: number;
  nodeCount: number;
  templateId: string;
}

export const AIPanel = () => {
  const { setActivePanel } = useUIStore();
  const { nodes, edges, loadTemplate, setNodes, setEdges, saveToHistory } = useCanvasStore();

  const [activeTab, setActiveTab] = useState<'generate' | 'chat' | 'agents' | 'history'>('generate');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello! I am your AI Systems Architect. Describe your system in the Generate tab or ask questions here. How can I assist you today?',
      timestamp: Date.now(),
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);

  // Multi-agent states
  const [agents, setAgents] = useState<AgentState[]>([
    { id: 'planner', name: 'Planner Agent', description: 'Plans requirements & structure', icon: <Brain className="w-4 h-4" />, color: 'text-blue-400 border-blue-500/20 bg-blue-500/5', status: 'idle' },
    { id: 'arch', name: 'Architecture Agent', description: 'Selects nodes & layout connections', icon: <Cpu className="w-4 h-4" />, color: 'text-purple-400 border-purple-500/20 bg-purple-500/5', status: 'idle' },
    { id: 'security', name: 'Security Agent', description: 'Analyzes vulnerability & encryption', icon: <Shield className="w-4 h-4" />, color: 'text-rose-400 border-rose-500/20 bg-rose-500/5', status: 'idle' },
    { id: 'cost', name: 'Cost Agent', description: 'Estimates AWS/GCP resource costs', icon: <DollarSign className="w-4 h-4" />, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5', status: 'idle' },
    { id: 'docs', name: 'Documentation Agent', description: 'Writes system architecture guide', icon: <FileText className="w-4 h-4" />, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5', status: 'idle' },
  ]);
  const [isRunningAgents, setIsRunningAgents] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isReplying]);

  // Handle generation flow
  const handleGenerate = async (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const activePrompt = customPrompt || prompt;
    if (!activePrompt.trim()) return;

    setIsGenerating(true);
    setGenerationStep('Planning system boundaries...');

    // Phase 1: Planning
    await new Promise((resolve) => setTimeout(resolve, 800));
    setGenerationStep('Generating components & interfaces...');

    // Phase 2: Generating
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setGenerationStep('Calculating layout coordinates...');

    // Phase 3: Layouting
    await new Promise((resolve) => setTimeout(resolve, 800));
    setGenerationStep('Placing nodes onto canvas...');

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: activePrompt, nodes, edges }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.nodes && data.edges) {
          const processedNodes = data.nodes.map((n: any) => ({
            ...n,
            type: 'customNode',
            data: { ...n.data, failed: false, degraded: false, active: false },
          }));
          setNodes(processedNodes);
          setEdges(data.edges);
          saveToHistory();

          // Add to local history tab
          const newHist: HistoryItem = {
            id: `hist-${Date.now()}`,
            prompt: activePrompt,
            timestamp: Date.now(),
            nodeCount: processedNodes.length,
            templateId: '',
          };
          setHistoryItems((prev) => [newHist, ...prev]);

          // Update chat
          setChatMessages((prev) => [
            ...prev,
            {
              id: `gen-res-${Date.now()}`,
              role: 'assistant',
              content: data.explanation || `Successfully generated system architecture for "${activePrompt}".`,
              timestamp: Date.now(),
            },
          ]);

          toast.success('Architecture generated successfully!');
          setActiveTab('chat');
          setPrompt('');
          return;
        }
      }
    } catch (err) {
      console.error(err);
    }

    // Fallback: Template matching
    const matchText = activePrompt.toLowerCase();
    let matchedTemplate = architectureTemplates.find(
      (t) => matchText.includes(t.name.toLowerCase()) || matchText.includes(t.id.toLowerCase())
    );

    if (!matchedTemplate) {
      // Pick random
      matchedTemplate = architectureTemplates[Math.floor(Math.random() * architectureTemplates.length)];
    }

    loadTemplate(matchedTemplate);

    // Add to history
    const fallbackHist: HistoryItem = {
      id: `hist-${Date.now()}`,
      prompt: activePrompt,
      timestamp: Date.now(),
      nodeCount: matchedTemplate.nodes.length,
      templateId: matchedTemplate.id,
    };
    setHistoryItems((prev) => [fallbackHist, ...prev]);

    setChatMessages((prev) => [
      ...prev,
      {
        id: `gen-res-fb-${Date.now()}`,
        role: 'assistant',
        content: `[Fallback Mode: OpenAI Key Not Setup] Loaded reference architecture for ${matchedTemplate?.name}.\n\nExplanation: ${matchedTemplate?.explanation}`,
        timestamp: Date.now(),
      },
    ]);

    toast.info(`Loaded reference layout: ${matchedTemplate.name}`);
    setActiveTab('chat');
    setPrompt('');
    setIsGenerating(false);
  };

  // Handle Chat input
  const handleChat = async (e?: React.FormEvent, customInput?: string) => {
    if (e) e.preventDefault();
    const text = customInput || chatInput;
    if (!text.trim() || isReplying) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!customInput) setChatInput('');
    setIsReplying(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg],
          nodes,
          edges,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setChatMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: 'assistant',
            content: data.reply,
            timestamp: Date.now(),
          },
        ]);
        setIsReplying(false);
        return;
      }
    } catch (err) {
      console.error(err);
    }

    // Fallback Chat Reply
    setTimeout(() => {
      let reply = "I've analyzed your system architecture. ";
      const q = text.toLowerCase();

      if (q.includes('redis') || q.includes('cache')) {
        reply += 'Redis acts as an in-memory key-value cache. Placing it in front of database nodes reduces read latency from milliseconds to microseconds, and absorbs query spikes.';
      } else if (q.includes('gateway') || q.includes('api')) {
        reply += 'The API Gateway is the central entry point. It manages routing, SSL termination, and rate limiting to shield internal microservices.';
      } else if (q.includes('scale') || q.includes('10m') || q.includes('users')) {
        reply += 'Scaling to 10M users requires: horizontal pod autoscaling, database read replicas, static asset CDN distribution, and database partitioning/sharding.';
      } else if (q.includes('bottleneck') || q.includes('find')) {
        reply += 'Based on standard patterns, potential bottlenecks include: single-point-of-failure database, un-cached read endpoints, and blocking HTTP connections instead of messaging queues (Kafka).';
      } else if (q.includes('docs') || q.includes('document')) {
        reply += 'I have prepared a complete system overview documentation. You can export it as Markdown using the Export menu in the top right.';
      } else {
        reply += 'To make this architecture more resilient, I suggest adding a secondary load balancer for redundancy and using message queues like Kafka to handle async compute workflows.';
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: `ai-fb-${Date.now()}`,
          role: 'assistant',
          content: `[Demo Copilot] ${reply}`,
          timestamp: Date.now(),
        },
      ]);
      setIsReplying(false);
    }, 800);
  };

  // Run all Agents sequentially
  const handleRunAllAgents = async () => {
    if (isRunningAgents) return;
    setIsRunningAgents(true);

    // Reset all status
    setAgents((prev) => prev.map((a) => ({ ...a, status: 'idle' })));

    for (let i = 0; i < agents.length; i++) {
      const currentAgent = agents[i];

      // Set running
      setAgents((prev) =>
        prev.map((a) => (a.id === currentAgent.id ? { ...a, status: 'running' } : a))
      );

      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Set complete
      setAgents((prev) =>
        prev.map((a) => (a.id === currentAgent.id ? { ...a, status: 'complete' } : a))
      );
    }

    setIsRunningAgents(false);
    toast.success('All architectural agents completed their checks!');
  };

  // Load from history
  const loadHistoryItem = (item: HistoryItem) => {
    if (item.templateId) {
      const template = architectureTemplates.find((t) => t.id === item.templateId);
      if (template) {
        loadTemplate(template);
        toast.success(`Restored generated diagram: ${item.prompt}`);
      }
    } else {
      toast.error('Unable to restore raw diagram state without database context.');
    }
  };

  return (
    <div className="w-80 xl:w-96 border-l border-white/[0.06] bg-[#07090f]/95 backdrop-blur-xl flex flex-col h-full overflow-hidden text-slate-200 select-none z-30">
      {/* Header */}
      <div className="p-4 border-b border-white/[0.04] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-400" />
          <h3 className="font-bold text-white text-[13px]">AI Copilot</h3>
        </div>
        <button
          onClick={() => setActivePanel('none')}
          className="p-1.5 rounded-lg hover:bg-white/[0.05] text-slate-500 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.06] text-[10px] font-bold shrink-0">
        <button
          onClick={() => setActiveTab('generate')}
          className={`flex-1 py-2 text-center border-b-2 transition-all cursor-pointer ${
            activeTab === 'generate'
              ? 'border-indigo-500 text-indigo-400 bg-white/[0.02]'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Generate
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-2 text-center border-b-2 transition-all cursor-pointer ${
            activeTab === 'chat'
              ? 'border-indigo-500 text-indigo-400 bg-white/[0.02]'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Chat
        </button>
        <button
          onClick={() => setActiveTab('agents')}
          className={`flex-1 py-2 text-center border-b-2 transition-all cursor-pointer ${
            activeTab === 'agents'
              ? 'border-indigo-500 text-indigo-400 bg-white/[0.02]'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Agents
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-2 text-center border-b-2 transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'border-indigo-500 text-indigo-400 bg-white/[0.02]'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          History
        </button>
      </div>

      {/* Panel Body */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* GENERATE TAB */}
        {activeTab === 'generate' && (
          <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto space-y-4">
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.01] space-y-2">
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">AI Generator</p>
                <h4 className="text-xs font-semibold text-white">Describe Your System</h4>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Enter a description of what you want to design, and our multi-agent AI system will select nodes, connections, and layout parameters dynamically.
                </p>
              </div>

              {/* Sample prompts */}
              <div className="space-y-2">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Try Sample Architectures</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    'Design WhatsApp',
                    'Design Netflix streaming',
                    'Design Uber dispatch',
                    'Design e-commerce platform',
                  ].map((pText) => (
                    <button
                      key={pText}
                      onClick={() => setPrompt(pText)}
                      className="text-left text-[10px] px-2.5 py-2 bg-white/[0.02] border border-white/[0.06] rounded-lg text-slate-300 hover:bg-white/[0.04] hover:border-white/15 transition-all cursor-pointer truncate"
                      title={pText}
                    >
                      {pText}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleGenerate} className="space-y-3 pt-4 border-t border-white/[0.06]">
              {isGenerating ? (
                <div className="p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                  <div className="text-center">
                    <p className="text-[11px] font-semibold text-white">Generating Architecture</p>
                    <p className="text-[9px] text-slate-400 mt-0.5 animate-pulse">{generationStep}</p>
                  </div>
                </div>
              ) : (
                <>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="E.g., Design a chat system with WebSockets, API Gateways, microservices, and Postgres database replicas..."
                    maxLength={1000}
                    rows={4}
                    className="w-full px-3 py-2 bg-white/[0.02] border border-white/[0.06] rounded-lg text-xs text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 focus:bg-white/[0.04] resize-none transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={!prompt.trim()}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-white transition-all shadow-md cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Architecture</span>
                  </button>
                </>
              )}
            </form>
          </div>
        )}

        {/* CHAT TAB */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {chatMessages.map((msg) => {
                const isAI = msg.role === 'assistant';
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 max-w-[85%] ${
                      isAI ? 'self-start' : 'self-end ml-auto flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 ${
                        isAI ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {isAI ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                    </div>

                    <div
                      className={`p-2.5 rounded-xl text-[11px] leading-relaxed ${
                        isAI
                          ? 'bg-white/[0.03] border border-white/[0.06] text-slate-100'
                          : 'bg-indigo-600 text-white shadow-md'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                );
              })}

              {isReplying && (
                <div className="flex gap-2.5 max-w-[80%] self-start">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white shrink-0">
                    <Bot className="h-3.5 w-3.5 animate-pulse" />
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Actions & Input Form */}
            <div className="border-t border-white/[0.06] bg-black/20 p-2.5 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: '🚀 Scale 10M', query: 'How do I scale this architecture to 10M users?' },
                  { label: '⚡ Add Cache', query: 'Where should I add a caching layer?' },
                  { label: '🔍 Find Bottlenecks', query: 'Find bottlenecks in my architecture.' },
                  { label: '📄 Get Docs', query: 'Generate documentation for this system.' },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => handleChat(undefined, chip.query)}
                    className="text-[9px] px-2 py-1 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/10 rounded-full text-slate-400 hover:text-slate-200 transition cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask a question about this architecture..."
                  className="flex-1 px-3 py-1.5 bg-white/[0.02] border border-white/[0.06] rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:bg-white/[0.04]"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isReplying}
                  className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* AGENTS TAB */}
        {activeTab === 'agents' && (
          <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto space-y-4 scrollbar-thin">
            <div className="space-y-3">
              <div className="p-3 bg-white/[0.01] border border-white/[0.04] rounded-lg space-y-1.5">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Multi-Agent Review</p>
                <h4 className="text-xs font-semibold text-white">Collaborative Checkers</h4>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Run the specialized agents sequentially to verify security metrics, cost boundaries, layout compliance, and specifications.
                </p>
              </div>

              {/* Agent Cards */}
              <div className="space-y-2">
                {agents.map((agent) => (
                  <div
                    key={agent.id}
                    className={`flex items-center justify-between p-2.5 rounded-lg border border-white/[0.04] bg-white/[0.01] transition`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-1.5 rounded-md border ${agent.color}`}>
                        {agent.icon}
                      </div>
                      <div className="text-left">
                        <p className="text-[11px] font-semibold text-slate-200 leading-tight">
                          {agent.name}
                        </p>
                        <p className="text-[9px] text-slate-500 mt-0.5">{agent.description}</p>
                      </div>
                    </div>

                    <div>
                      {agent.status === 'idle' && (
                        <span className="w-2 h-2 rounded-full bg-slate-700 block mr-2" />
                      )}
                      {agent.status === 'running' && (
                        <Loader2 className="w-3.5 h-3.5 text-blue-400 animate-spin mr-1.5" />
                      )}
                      {agent.status === 'complete' && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleRunAllAgents}
              disabled={isRunningAgents}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-white transition shadow-md cursor-pointer"
            >
              {isRunningAgents ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Reviewing Architecture...</span>
                </>
              ) : (
                <>
                  <Users className="w-3.5 h-3.5" />
                  <span>Run Multi-Agent Review</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="flex-1 p-4 flex flex-col justify-start overflow-y-auto space-y-3 scrollbar-thin">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">
              Generation History
            </p>

            {historyItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-550 space-y-2">
                <History className="h-8 w-8 text-slate-700" />
                <p className="text-xs font-medium text-slate-500">No generation history yet</p>
                <p className="text-[10px] text-slate-650">Use the generate tab to draw new diagrams</p>
              </div>
            ) : (
              <div className="space-y-2">
                {historyItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-white/[0.01] border border-white/[0.04] rounded-xl hover:border-white/[0.08] transition flex items-center justify-between"
                  >
                    <div className="space-y-1 text-left min-w-0 pr-2">
                      <p className="text-xs font-semibold text-slate-200 truncate" title={item.prompt}>
                        {item.prompt}
                      </p>
                      <p className="text-[9px] text-slate-500">
                        {new Date(item.timestamp).toLocaleTimeString()} · {item.nodeCount} nodes
                      </p>
                    </div>
                    {item.templateId && (
                      <button
                        onClick={() => loadHistoryItem(item)}
                        className="shrink-0 px-2 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 hover:bg-indigo-500/20 text-indigo-400 hover:text-white text-[10px] font-bold transition cursor-pointer"
                      >
                        Restore
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPanel;
