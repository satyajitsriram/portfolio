---
title: An AI agent over messy patient records
date: 2026-12-09
summary: How the clinical AI agent at Kennar Health turns 45 to 100 messy documents per patient into answers a doctor can check.
blurb: Routing, tools and guardrails at Kennar Health
---

At Kennar Health I architected and led a clinical AI agent that lets doctors chat with a patient's full record. It is built in Python and Django on Azure OpenAI, and it is live across multiple medical practices.

## The records are the hard part

Each patient arrives as 45 to 100 messy documents from a data exchange and EHR APIs (FHIR), and many of them repeat each other. Before a model sees anything, data pipelines normalize those documents into clean, deduplicated records. That work spans 4+ EHR systems and 10K+ patient records.

## Route first, then use tools

An LLM router reads the question and picks the task: Q&A, a summary, a care plan, reasoning or dictation. It also picks a tool plan. Tool-calling loops then run read-only, scoped tools, so the agent can look things up but cannot change the record.

## Search that does not guess

Retrieval runs as deterministic search over a Redis index in 1 to 3 ms. It raised retrieval recall from 72% to 100% with 75% fewer model calls. Prompt caching made indexing 11 to 15x faster and repeat questions 52% cheaper.

## Guardrails

Patient data is sensitive (HIPAA), so the agent has several layers:

- Human-in-the-loop approval for external data pulls
- Name redaction
- A fail-closed egress guard
- Prompt injection screening
- Citations validated in code, not by the model

## Listening to doctors

The chat-first UX and the per-claim source citations came directly from user feedback. The same loop led to pre-visit briefings, follow-up action items and billing suggestions, which run on Azure Container Apps with autoscaling and GitHub Actions CI/CD.

The full breakdown is in the [case study](/projects/clinical-ai-agent).
