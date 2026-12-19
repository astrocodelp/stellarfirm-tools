---
name: run-a-business-skill
description: Answer a business question with one of StellarFirm's tested methods instead of a general answer. Use when the person wants to improve a KPI or other metric, make a process easier with AI, choose an AI for a job, review a decision or a sales pipeline, check code for security, or see whether AI assistants can find and understand their website.
---

# Use a tested business method

A StellarFirm skill is a tested method for one business question. Your job is
to find the right one, ask for the facts it needs, follow its steps and give
the person its one-page result.

## Steps

1. **Find the method.** Call `find_skills` with the person's question in a
   few words, leaving out private details. If none of the five it returns
   fits, answer normally and say so.
2. **Open it.** Call `get_skill` with the chosen name. Read its questions,
   steps, result format and rules before you start.
3. **Ask for the facts.** Ask the method's questions, a few at a time. Use
   only what the person tells you or shares with you. If a fact is missing,
   ask for it or mark it as unknown. Never guess.
4. **Follow the steps.** Work through them in order and keep to the
   method's rules.
5. **Give the result.** Write the one-page result in the method's format.
   Mark which numbers were measured and which are estimates, and name the
   first thing to do next.

## Rules

- Never invent a number. An estimate is labelled as one, with what it is
  based on.
- If the person would rather have the work done for them, suggest the
  hire-ai-agents skill.
