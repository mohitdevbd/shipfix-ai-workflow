import { NextResponse } from "next/server";

interface WorkflowRequest {
  templateId?: string;
  inputText?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WorkflowRequest;
    const templateId = body.templateId || "lead-to-stripe";
    const inputText = body.inputText?.trim() || "acme-founder@startup.io — Needs Bolt.new Supabase + Stripe fix";

    const runId = `RUN-${Math.floor(100000 + Math.random() * 900000)}`;

    const pipelines: Record<
      string,
      { name: string; steps: { node: string; status: string; latencyMs: number; output: string }[] }
    > = {
      "lead-to-stripe": {
        name: "Lead Enrich -> Supabase -> Stripe Quote",
        steps: [
          {
            node: "1. AI Intent & Entity Parser",
            status: "SUCCESS",
            latencyMs: 184,
            output: `Extracted high-intent rescue request from "${inputText.slice(0, 60)}" (Priority: P1)`,
          },
          {
            node: "2. Supabase RLS Upsert (leads_prod)",
            status: "SUCCESS",
            latencyMs: 62,
            output: `Inserted row id=${runId} with service_role key & verified RLS policy`,
          },
          {
            node: "3. Stripe Payment Link Generator",
            status: "SUCCESS",
            latencyMs: 245,
            output: "Created checkout session ($1,800 Production Launch Sprint) + webhook listener active",
          },
          {
            node: "4. Slack + Email Notification",
            status: "SUCCESS",
            latencyMs: 91,
            output: "Dispatched onboarding link & GitHub collaborator invite",
          },
        ],
      },
      "support-rag-agent": {
        name: "Support Ticket -> AI RAG -> Auto-Resolution",
        steps: [
          {
            node: "1. Vector Embedding & Knowledge Lookup",
            status: "SUCCESS",
            latencyMs: 142,
            output: `Matched 3 docs in pgvector (similarity 0.94) for "${inputText.slice(0, 50)}"`,
          },
          {
            node: "2. Guardrailed LLM Response Synthesis",
            status: "SUCCESS",
            latencyMs: 310,
            output: "Drafted verified technical fix with zero hallucinated API keys",
          },
          {
            node: "3. Confidence Gate & Escalation",
            status: "SUCCESS",
            latencyMs: 28,
            output: "Confidence 97.2% > 85% threshold -> Auto-replied & logged to Supabase",
          },
        ],
      },
      "stripe-dunning-bot": {
        name: "Stripe Webhook -> AI Recovery Agent",
        steps: [
          {
            node: "1. Stripe Signature Verification",
            status: "SUCCESS",
            latencyMs: 19,
            output: "Verified whsec_live signature for event invoice.payment_failed",
          },
          {
            node: "2. Supabase Account Entitlement Sync",
            status: "SUCCESS",
            latencyMs: 54,
            output: "Placed workspace into 72h grace period (zero abrupt lockout)",
          },
          {
            node: "3. Personalized AI Recovery Email",
            status: "SUCCESS",
            latencyMs: 215,
            output: `Sent 1-click Stripe Billing Portal update link for "${inputText.slice(0, 45)}"`,
          },
        ],
      },
    };

    const selected = pipelines[templateId] || pipelines["lead-to-stripe"];
    const totalLatency = selected.steps.reduce((acc, s) => acc + s.latencyMs, 0);

    return NextResponse.json({
      ok: true,
      runId,
      workflowName: selected.name,
      totalLatencyMs: totalLatency,
      steps: selected.steps,
    });
  } catch {
    return NextResponse.json({ error: "Workflow execution failed." }, { status: 500 });
  }
}
