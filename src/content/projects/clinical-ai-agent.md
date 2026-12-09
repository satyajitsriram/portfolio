---
name: Clinical AI agent
tagline: Chat over a patient's full record
meta: Kennar Health · Nov 2025 to now · Live across multiple medical practices
summary: An AI agent that lets doctors chat with a patient's full record, built in Python, Django and Azure OpenAI.
order: 1
stack: [Python, Django, Azure OpenAI, Next.js, TypeScript, PostgreSQL, Redis, Celery, FHIR, Azure Container Apps]
diagram:
  caption: Product screens are private to the practices, so this diagram shows the flow instead.
  rows:
    - label: Ingest
      steps: [EHR and FHIR documents, "Normalize, dedupe", Redis index]
    - label: Ask
      steps: [Doctor's question, LLM router, Scoped tools]
    - label: Answer
      steps: [Validated citations, Egress guard, Cited answer]
note:
  href: /notes/kennar-clinical-ai
  label: An AI agent over messy patient records
---

## Problem

A single patient arrives as 45 to 100 messy documents pulled from a data exchange and EHR APIs (FHIR). Doctors need answers from the whole record, and every answer has to be traceable to its source.

The data is sensitive (HIPAA), so the system has to keep patient data inside clear boundaries while still being useful in a real clinic.

## What I built

- Architected and led the agent end to end. Chat-first UX and per-claim source citations came directly from user feedback.
- An agentic architecture where an LLM router picks the task (Q&A, summaries, care plans, reasoning, dictation) and a tool plan, then tool-calling loops run read-only, scoped tools.
- Safeguards: human-in-the-loop approval for external data pulls, name redaction, a fail-closed egress guard, prompt injection screening and code-validated citations.
- Data pipelines that normalize those documents into clean, deduplicated records across 4+ EHR systems and 10K+ patient records.
- Deterministic search over a Redis index (1 to 3 ms) that raised retrieval recall from 72% to 100% with 75% fewer model calls. Prompt caching made indexing 11 to 15x faster and repeat questions 52% cheaper.
- Pre-visit briefings, follow-up action items and billing suggestions, shipped on Azure Container Apps with autoscaling and GitHub Actions CI/CD.
- Celery and Redis queues that automate multi-step workflows, cutting turnaround from hours to minutes and saving staff 10+ hours weekly.
