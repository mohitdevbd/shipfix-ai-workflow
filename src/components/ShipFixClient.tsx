"use client";

import { useState, useMemo } from "react";
import {
  Wrench,
  Terminal,
  Database,
  CreditCard,
  Bot,
  Play,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  Loader2,
  MessageSquare,
  X,
  Send,
  ArrowRight,
  Clock,
  Lock,
} from "lucide-react";

type BuilderTool = "Lovable" | "Bolt.new" | "Cursor" | "v0 / Replit";

interface IssueOption {
  id: string;
  label: string;
  hours: number;
  price: number;
  tag: string;
}

const RESCUE_ISSUES: IssueOption[] = [
  { id: "rls", label: "Broken Supabase Auth & Exposed RLS Policies", hours: 6, price: 350, tag: "Security" },
  { id: "stripe", label: "Stripe Subscriptions, Webhooks & Billing Portal", hours: 8, price: 450, tag: "Payments" },
  { id: "bugs", label: "Hydration Crashes, Spaghetti State & Build Errors", hours: 6, price: 300, tag: "Stability" },
  { id: "ai-bot", label: "Production AI Chatbot / RAG / Tool-Calling Agent", hours: 10, price: 600, tag: "AI Workflow" },
  { id: "deploy", label: "Custom Domain, Env Secrets & Vercel CI/CD Setup", hours: 4, price: 200, tag: "DevOps" },
];

interface WorkflowStep {
  node: string;
  status: string;
  latencyMs: number;
  output: string;
}

interface ChatMsg {
  role: "bot" | "user";
  text: string;
}

export default function ShipFixClient() {
  const [builder, setBuilder] = useState<BuilderTool>("Lovable");
  const [selectedIssues, setSelectedIssues] = useState<string[]>(["rls", "stripe"]);

  // Live Workflow Playground
  const [templateId, setTemplateId] = useState("lead-to-stripe");
  const [workflowInput, setWorkflowInput] = useState("founder@acmesaas.io — Need Bolt.new Supabase RLS + Stripe webhook fix");
  const [running, setRunning] = useState(false);
  const [workflowResult, setWorkflowResult] = useState<{
    runId: string;
    workflowName: string;
    totalLatencyMs: number;
    steps: WorkflowStep[];
  } | null>(null);

  // Floating AI Support Assistant
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "bot",
      text: "Hey! Stuck on a Lovable, Bolt, or Cursor app? Ask me about Supabase RLS, Stripe webhooks, or turnaround times.",
    },
  ]);

  function toggleIssue(id: string) {
    setSelectedIssues((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const rescueQuote = useMemo(() => {
    const picked = RESCUE_ISSUES.filter((i) => selectedIssues.includes(i.id));
    const totalPrice = picked.reduce((s, i) => s + i.price, 0);
    const totalHours = picked.reduce((s, i) => s + i.hours, 0);
    const turnaround = totalHours <= 8 ? "24–48 Hours" : totalHours <= 18 ? "3–4 Business Days" : "5–7 Business Days";
    return { count: picked.length, totalPrice: Math.max(350, totalPrice), turnaround };
  }, [selectedIssues]);

  async function runWorkflow() {
    setRunning(true);
    try {
      const res = await fetch("/api/workflow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateId, inputText: workflowInput }),
      });
      const data = await res.json();
      if (res.ok) {
        setWorkflowResult(data);
      }
    } finally {
      setRunning(false);
    }
  }

  function handleChatSend(e: React.FormEvent) {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.trim();
    setChatInput("");

    let reply =
      "We fix Lovable, Bolt.new, and Cursor repos directly in your GitHub—typically within 48–72 hours with full Supabase RLS, Stripe webhooks, and Vercel deployment.";
    if (/stripe|pay|billing/i.test(q)) {
      reply =
        "For Stripe, we set up idempotent webhook handlers, Checkout/Billing Portal sessions, and sync subscription status securely into Supabase.";
    } else if (/supabase|auth|rls|db/i.test(q)) {
      reply =
        "AI prototypes often leave Supabase tables wide open. We audit every table, write strict Row-Level Security (RLS) policies, and separate service_role keys server-side.";
    } else if (/price|cost|how much/i.test(q)) {
      reply =
        "Fixed-price Rescue Sprints start at $750 (48-hr fix) and $1,800 for a full Production SaaS Launch (Auth + Supabase + Stripe + AI workflow).";
    }

    setMessages((prev) => [...prev, { role: "user", text: q }, { role: "bot", text: reply }]);
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white">
                Ship<span className="text-emerald-400">Fix</span>
              </span>
              <span className="ml-2 hidden rounded-md bg-zinc-800 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400 sm:inline-block">
                AI APP RESCUE
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-bold text-zinc-400 md:flex">
            <a href="#audit" className="hover:text-white transition">Rescue Audit</a>
            <a href="#playground" className="hover:text-white transition">Live AI Workflow</a>
            <a href="#sprints" className="hover:text-white transition">Fixed Sprints</a>
          </nav>

          <a
            href="#audit"
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-emerald-400"
          >
            Rescue My App →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 py-16 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 20%, #10B981 0%, transparent 45%), radial-gradient(circle at 80% 70%, #3B82F6 0%, transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-300">
              <Terminal className="h-3.5 w-3.5" />
              Lovable • Bolt.new • Cursor • v0 Prototype-to-Production Engineers
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl">
              Your AI Prototype Got You 80% There.{" "}
              <span className="text-emerald-400">We Ship the Final 20% Safely.</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Stuck on broken Supabase Row-Level Security, failing Stripe webhooks, auth loops, or hallucinating AI
              agents? Senior full-stack engineers take over your repo and turn it into a revenue-ready SaaS in 48–72
              hours.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#audit"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-sm font-extrabold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Scope Your App Rescue
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#playground"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-4 text-sm font-bold text-white transition hover:bg-zinc-800"
              >
                <Play className="h-4 w-4 text-emerald-400" />
                Test Live AI Workflow Engine
              </a>
            </div>
          </div>

          {/* 4 Capability Pills */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Database, title: "Supabase RLS & Schema", desc: "Lock down exposed tables & fix auth sessions." },
              { icon: CreditCard, title: "Stripe Billing & Webhooks", desc: "Idempotent subscriptions, trials & customer portal." },
              { icon: Bot, title: "AI Agents & RAG Bots", desc: "Tool-calling workflows, streaming & guardrails." },
              { icon: Lock, title: "Zero-Downtime Vercel", desc: "Env security, CI/CD & custom domain DNS." },
            ].map((cap) => (
              <div key={cap.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                <cap.icon className="h-5 w-5 text-emerald-400" />
                <h3 className="mt-3 text-sm font-extrabold text-white">{cap.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Prototype Rescue Audit & Instant Scope Calculator */}
      <section id="audit" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
              Interactive Rescue Scoper
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Diagnose Your Prototype &amp; Get a Fixed Rescue Quote
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 lg:col-span-7 sm:p-8">
              <div>
                <label className="font-mono text-xs font-bold uppercase text-zinc-400">
                  1. Where was your prototype built?
                </label>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(["Lovable", "Bolt.new", "Cursor", "v0 / Replit"] as BuilderTool[]).map((tool) => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => setBuilder(tool)}
                      className={`rounded-xl px-3 py-3 text-xs font-extrabold transition ${
                        builder === tool
                          ? "bg-emerald-500 text-zinc-950"
                          : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-mono text-xs font-bold uppercase text-zinc-400">
                  2. Select what&apos;s broken or missing
                </label>
                <div className="mt-3 space-y-2.5">
                  {RESCUE_ISSUES.map((issue) => {
                    const checked = selectedIssues.includes(issue.id);
                    return (
                      <button
                        key={issue.id}
                        type="button"
                        onClick={() => toggleIssue(issue.id)}
                        className={`flex w-full items-center justify-between gap-4 rounded-xl p-4 text-left transition ring-1 ${
                          checked
                            ? "bg-emerald-500/10 ring-emerald-500 text-white"
                            : "bg-zinc-950/60 ring-zinc-800 text-zinc-300 hover:bg-zinc-800/70"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              checked ? "border-emerald-400 bg-emerald-500 text-zinc-950" : "border-zinc-600"
                            }`}
                          >
                            {checked && <CheckCircle2 className="h-3.5 w-3.5" />}
                          </div>
                          <div>
                            <div className="text-sm font-bold">{issue.label}</div>
                            <div className="font-mono text-[11px] text-zinc-400">
                              {issue.tag} • ~{issue.hours} eng hrs
                            </div>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-emerald-400">+${issue.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Scope Summary */}
            <div className="flex flex-col justify-between rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-zinc-900 to-emerald-950/30 p-6 lg:col-span-5 sm:p-8">
              <div>
                <div className="flex items-center justify-between font-mono text-xs font-bold text-emerald-400">
                  <span>RESCUE ESTIMATE</span>
                  <span>{builder} Repo</span>
                </div>
                <div className="mt-3 text-5xl font-black text-white">${rescueQuote.totalPrice}</div>
                <p className="mt-1 text-xs text-zinc-400">Fixed flat-rate sprint • 100% code ownership in your GitHub</p>

                <div className="mt-6 space-y-3 rounded-2xl bg-black/40 p-4 text-xs ring-1 ring-white/10">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Issues Selected</span>
                    <span className="font-bold text-white">{rescueQuote.count} Modules</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Est. Turnaround</span>
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                      <Clock className="h-3.5 w-3.5" />
                      {rescueQuote.turnaround}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Security Audit</span>
                    <span className="font-bold text-emerald-400">Included Free</span>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-amber-500/10 p-3.5 text-xs text-amber-200 ring-1 ring-amber-500/20">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    We audit every exposed API key, Supabase RLS table, and Stripe webhook before pushing to production.
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="mt-8 w-full rounded-xl bg-emerald-500 py-4 text-xs font-extrabold uppercase tracking-wider text-zinc-950 transition hover:bg-emerald-400"
              >
                Start {builder} Rescue Sprint →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live AI Workflow Automation Playground */}
      <section id="playground" className="border-y border-zinc-800 bg-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                Live Serverless Execution Demo
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                AI Workflow &amp; Webhook Automation Playground
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-400">POST /api/workflow • Real Next.js Route Handler</span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 lg:col-span-5">
              <div>
                <label className="font-mono text-xs font-bold uppercase text-zinc-400">Select Workflow Pipeline</label>
                <select
                  value={templateId}
                  onChange={(e) => setTemplateId(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-3 text-sm font-semibold text-white focus:border-emerald-400 focus:outline-none"
                >
                  <option value="lead-to-stripe">1. Lead Enrich → Supabase RLS → Stripe Quote</option>
                  <option value="support-rag-agent">2. Support Ticket → pgvector RAG → Auto-Resolve</option>
                  <option value="stripe-dunning-bot">3. Stripe Failed Payment → AI Recovery Agent</option>
                </select>
              </div>

              <div>
                <label className="font-mono text-xs font-bold uppercase text-zinc-400">Trigger Payload Input</label>
                <textarea
                  rows={3}
                  value={workflowInput}
                  onChange={(e) => setWorkflowInput(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 p-3.5 font-mono text-xs text-zinc-200 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <button
                type="button"
                disabled={running}
                onClick={runWorkflow}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-xs font-extrabold uppercase tracking-wider text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-60"
              >
                {running ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Executing Multi-Step Pipeline...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Run Live Workflow
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black/70 p-6 font-mono lg:col-span-7">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 text-xs">
                <span className="text-zinc-400">Execution Trace Output</span>
                {workflowResult && (
                  <span className="text-emerald-400">
                    {workflowResult.runId} • {workflowResult.totalLatencyMs}ms total
                  </span>
                )}
              </div>

              {workflowResult ? (
                <div className="mt-4 space-y-3">
                  {workflowResult.steps.map((step) => (
                    <div
                      key={step.node}
                      className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{step.node}</span>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                          {step.status} • {step.latencyMs}ms
                        </span>
                      </div>
                      <p className="mt-1.5 text-zinc-400">{step.output}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-52 flex-col items-center justify-center text-center text-xs text-zinc-500">
                  <Terminal className="mb-2 h-6 w-6 text-zinc-600" />
                  Click &ldquo;Run Live Workflow&rdquo; to execute the serverless pipeline and inspect node traces.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Fixed-Price Sprints */}
      <section id="sprints" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
              Productized Engineering
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Fixed-Scope Rescue &amp; AI Automation Sprints
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                name: "48-Hr Prototype Rescue",
                price: "$750",
                desc: "Fix blocking Lovable/Bolt/Cursor bugs, auth loops, and broken deploys.",
                items: ["Full repo code audit", "Fix TypeScript & build crashes", "Supabase RLS security patch", "Live Vercel deployment"],
              },
              {
                name: "Production SaaS Launch",
                price: "$1,800",
                desc: "Turn your vibe-coded MVP into a paying SaaS with Stripe & Supabase.",
                items: ["Complete Auth + RBAC + RLS", "Stripe Subscriptions + Webhooks", "Transactional email setup", "CI/CD + Custom Domain"],
              },
              {
                name: "Custom AI Workflow App",
                price: "$3,200",
                desc: "Embed production RAG chatbots, tool-calling agents & CRM automations.",
                items: ["Multi-step AI agent pipeline", "Streaming chat UI + guardrails", "pgvector / Webhook integrations", "Usage metering & rate limits"],
              },
            ].map((s) => (
              <div key={s.name} className="flex flex-col justify-between rounded-3xl border border-zinc-800 bg-zinc-900/60 p-7">
                <div>
                  <h3 className="text-lg font-extrabold text-white">{s.name}</h3>
                  <div className="mt-3 text-4xl font-black text-emerald-400">{s.price}</div>
                  <p className="mt-2 text-xs text-zinc-400">{s.desc}</p>
                  <ul className="mt-5 space-y-2 text-xs text-zinc-300">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(true)}
                  className="mt-7 w-full rounded-xl bg-white/10 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-emerald-500 hover:text-zinc-950"
                >
                  Book This Sprint
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-8 text-center font-mono text-xs text-zinc-500">
        © 2026 ShipFix Studio • AI App Rescue, Supabase/Stripe Setup &amp; Workflow Automation
      </footer>

      {/* Floating AI Support Chatbot Widget */}
      <div className="fixed bottom-5 right-5 z-50">
        {chatOpen ? (
          <div className="flex h-[420px] w-80 flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-950 shadow-2xl sm:w-96">
            <div className="flex items-center justify-between bg-emerald-500 px-4 py-3 text-zinc-950">
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <Bot className="h-4 w-4" />
                ShipFix AI Engineer Bot
              </div>
              <button type="button" onClick={() => setChatOpen(false)} aria-label="Close chat">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-emerald-500 text-zinc-950 font-semibold"
                      : "bg-zinc-900 text-zinc-200 ring-1 ring-zinc-800"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleChatSend} className="flex gap-2 border-t border-zinc-800 p-3">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about Supabase, Stripe, pricing..."
                className="flex-1 rounded-xl bg-zinc-900 px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-400"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="rounded-xl bg-emerald-500 px-3 py-2 text-zinc-950 hover:bg-emerald-400"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-extrabold text-zinc-950 shadow-xl shadow-emerald-500/30 transition hover:bg-emerald-400"
          >
            <MessageSquare className="h-4 w-4" />
            Ask AI Rescue Bot
          </button>
        )}
      </div>
    </div>
  );
}
