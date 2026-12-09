---
title: Clinical AI at Kennar Health
date: 2025-12-09
summary: What I work on as a Software Development Engineer at Kennar Health, drawn from my public resume.
---

I am a Software Development Engineer at Kennar Health, building a clinical AI agent in Python and Django with Azure OpenAI. Doctors can chat with a patient's full record across multiple medical practices.

The agentic architecture uses an LLM router to pick tasks such as Q&A, summaries, care plans, reasoning, and dictation, then runs read-only, scoped tools in tool-calling loops.

Security work includes HIPAA-sensitive handling, human-in-the-loop approval for external data pulls, name redaction, a fail-closed egress guard, prompt injection screening, and code-validated citations.

On the product side, I have helped ship pre-visit briefings, follow-up action items, and billing suggestions on Azure Container Apps with autoscaling and GitHub Actions CI/CD.

Data pipelines ingest dozens of documents per patient from a data exchange and EHR APIs (FHIR), normalized into clean, deduplicated records. Full-stack work spans Next.js, TypeScript, Django, PostgreSQL, and Redis across multiple EHR systems and large patient record volumes.