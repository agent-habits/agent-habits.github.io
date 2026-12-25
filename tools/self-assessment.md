# Agent Habits Self-Evaluation Template

This template is the **7-Habit core of the [Agentic Scorecard](https://github.com/agent-habits/agentic-scorecard)** formatted for manual reflection and design reviews.

- **Interactive web form:** <https://agent-habits.github.io/self-assessment/>
- **Agent-readable protocol:** [`tools/agent-self-assessment.md`](agent-self-assessment.md) (also served at <https://agent-habits.github.io/agent-self-assessment.md>)
- **Automated repository scoring:** `python scorecard.py --target . --disciplines agent-habits` via [Agentic Scorecard](https://github.com/agent-habits/agentic-scorecard)

It is not an audit or a compliance checklist. The goal is clarity, discussion, and incremental improvement.

## How to use this template

Teams typically use this template:

- During design reviews and RFCs
- After incidents or near-misses
- When introducing new agent capabilities
- When preparing to share a project or adopt the Agent Habits badge

Answers do not need to be exhaustive. Concise, honest descriptions with concrete evidence (file paths, configurations, workflows, or known gaps) are preferred.

```markdown

# Project information

- Project name:
- Domain:
- Link to repository or documentation:
- Primary use of agents:

# Habit posture summary

Posture options: `Not Yet Addressed` | `Partial / Informal` | `Explicit & Enforced` | `Not Applicable`

| # | Habit | Posture |
| :-: | :--- | :--- |
| I | [Clearly Bounded Role](https://agent-habits.github.io/habits/habit-1/) | |
| II | [Embedded in Workflows](https://agent-habits.github.io/habits/habit-2/) | |
| III | [Explicit Constraints](https://agent-habits.github.io/habits/habit-3/) | |
| IV | [Defers Irreversibility](https://agent-habits.github.io/habits/habit-4/) | |
| V | [Optimizes for System Outcomes](https://agent-habits.github.io/habits/habit-5/) | |
| VI | [Progress Through Structure](https://agent-habits.github.io/habits/habit-6/) | |
| VII | [Visible Accountability](https://agent-habits.github.io/habits/habit-7/) | |

# Habit-by-habit reflection

## Habit I: Clearly Bounded Role

reference: [Habit I](https://agent-habits.github.io/habits/habit-1/)

- What narrowly defined responsibility does the agent hold?
- What decisions or actions are explicitly out of scope?
- If the agent malfunctions, what is its maximum blast radius?

Posture:
Notes / Evidence:

## Habit II: Embedded in Workflows

reference: [Habit II](https://agent-habits.github.io/habits/habit-2/)

- Where in an existing workflow does the agent receive input?
- What structured output or handoff occurs immediately after it acts?
- Can downstream humans or automation inspect and reject its output?

Posture:
Notes / Evidence:

## Habit III: Explicit Constraints

reference: [Habit III](https://agent-habits.github.io/habits/habit-3/)

- Which permissions and limits are enforced in infrastructure, not just prompts?
- Which operations are explicitly forbidden or read-only?
- How are constraint violations blocked and surfaced?

Posture:
Notes / Evidence:

## Habit IV: Defers Irreversibility

reference: [Habit IV](https://agent-habits.github.io/habits/habit-4/)

- Which actions are classified as irreversible or high-impact?
- What conditions trigger a mandatory pause, escalation, or human approval?
- Is the fallback behavior fail-safe when an approver is unavailable?

Posture:
Notes / Evidence:

## Habit V: Optimizes for System Outcomes

reference: [Habit V](https://agent-habits.github.io/habits/habit-5/)

- Which system-level outcomes measure whether the agent actually helps?
- How do you detect local efficiency gains that create downstream rework?
- Are human cognitive load and handoff quality tracked over time?

Posture:
Notes / Evidence:

## Habit VI: Progress Through Structure

reference: [Habit VI](https://agent-habits.github.io/habits/habit-6/)

- How are schemas, playbooks, and interfaces tightened as the system matures?
- Are operational lessons codified into reusable rules or tests rather than tribal knowledge?
- Has added capability been matched by clearer boundaries?

Posture:
Notes / Evidence:

## Habit VII: Visible Accountability

reference: [Habit VII](https://agent-habits.github.io/habits/habit-7/)

- Who retains human accountability for actions taken or proposed by the agent?
- What logs record why a decision occurred and what data informed it?
- Can an incident reviewer reconstruct agent decisions after the fact?

Posture:
Notes / Evidence:

# Summary

- Habits currently emphasized:
- Known gaps or risks:
- Planned improvements:

```

## Optional sharing

Teams may choose to share:

- This evaluation publicly in their repository
- A summarized version in an RFC or `ARCHITECTURE.md`
- A link to relevant governance documentation

Sharing is encouraged but not required.

## Badge

Teams may choose to display the Agent Habits badge on their project.

![Agent Habits Badge](https://agent-habits.github.io/assets/badges/practices-agent-habits.svg)

reference: [Agent Habits Badge](https://agent-habits.github.io/badge/)

## Closing note

The value of this exercise is not the score. The value is making implicit assumptions explicit.
