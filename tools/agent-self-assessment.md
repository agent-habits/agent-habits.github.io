# Agent-Readable Self-Assessment Protocol — The Seven Habits

> **Purpose:** Structured instructions for an AI coding agent to evaluate a repository read-only against the [Seven Habits of Effective Agentic Systems](https://agent-habits.github.io/habits/).
> This protocol reflects the **7-Habit core of [Agentic Scorecard](https://github.com/agent-habits/agentic-scorecard)** in a portable Markdown format compatible with any coding agent (Cursor, Claude Code, Codex, GitHub Copilot, Antigravity).

---

## 1. Authority & Constraints (Read Before Acting)

1. **Read-only inspection:** Do not modify repository code, configuration, CI workflows, or documentation files while running this assessment.
2. **Do not fabricate evidence:** Every positive claim must cite an exact file path, configuration key, workflow step, or symbol observed in the repository.
3. **Separate static vs. operational evidence:**
   - Tag findings verified directly from files as **`[internal-repo]`**.
   - Tag dimensions that depend on live runtime logs, production incidents, on-call ownership, or organizational metrics as **`External / Unverified from Repo`** — never assume they pass.
4. **Defer final sign-off:** Present findings as a draft evaluation for human review. Do not claim compliance, certification, or badge eligibility on behalf of the project owners.

---

## 2. Posture Rating Scale

Assign exactly one posture rating to each habit:

| Posture | Meaning |
| :--- | :--- |
| `Explicit & Enforced` | Implemented in code, schemas, permissions, tests, or CI gates with cited repo evidence. |
| `Partial / Informal` | Documented in prose/prompts or partially implemented without hard enforcement. |
| `Not Yet Addressed` | No credible implementation or explicit boundary found in the repository. |
| `External / Unverified from Repo` | Cannot be verified from static repository files alone; requires human/runtime input. |
| `Not Applicable` | Clearly outside the scope of this repository (explain why briefly). |

---

## 3. Seven-Habit Inspection Checklist

Inspect repository code, configs, `.github/workflows/`, tests, agent rules/prompts, and docs against each habit:

### Habit I: Clearly Bounded Role
Reference: <https://agent-habits.github.io/habits/habit-1/>
- What narrowly defined responsibility does each agent/component hold?
- What decisions or actions are explicitly out of scope?
- If the agent malfunctions, what is its maximum blast radius?

### Habit II: Embedded in Workflows
Reference: <https://agent-habits.github.io/habits/habit-2/>
- Where in an existing workflow (CLI, PR CI, queue, API, UI) does the agent receive input?
- What structured output or handoff occurs immediately after it acts?
- Can downstream humans or automation inspect and reject its output?

### Habit III: Explicit Constraints
Reference: <https://agent-habits.github.io/habits/habit-3/>
- Which permissions and limits are enforced in infrastructure, not just prompts?
- Which operations are explicitly forbidden or read-only?
- How are constraint violations blocked and surfaced (e.g. token scopes, sandboxes, AST/schema checks, secret hygiene)?

### Habit IV: Defers Irreversibility
Reference: <https://agent-habits.github.io/habits/habit-4/>
- Which actions are classified as irreversible or high-impact?
- What conditions trigger a mandatory pause, escalation, or human approval?
- Is the fallback behavior fail-safe when an approver is unavailable?

### Habit V: Optimizes for System Outcomes
Reference: <https://agent-habits.github.io/habits/habit-5/>
- Which system-level outcomes measure whether the agent actually helps?
- How do you detect local efficiency gains that create downstream rework?
- Are human cognitive load and handoff quality tracked over time? *(Mark `External / Unverified from Repo` if not observable in repo.)*

### Habit VI: Progress Through Structure
Reference: <https://agent-habits.github.io/habits/habit-6/>
- How are schemas, playbooks, and interfaces tightened as the system matures?
- Are operational lessons codified into reusable rules or tests rather than tribal knowledge?
- Has added capability been matched by clearer boundaries?

### Habit VII: Visible Accountability
Reference: <https://agent-habits.github.io/habits/habit-7/>
- Who retains human accountability for actions taken or proposed by the agent?
- What logs record why a decision occurred and what data informed it?
- Can an incident reviewer reconstruct agent decisions after the fact?

---

## 4. Required Output Format

Return your evaluation using this exact Markdown structure (compatible with the human [Self-Assessment Form](https://agent-habits.github.io/self-assessment/)):

```markdown
# Agent Habits Self-Assessment (Agent-Generated Draft)

> Date: YYYY-MM-DD · Mode: Read-only repository review · Standard: https://agent-habits.github.io/

## Project Information

- **Project name:** <observed name>
- **Domain:** <observed domain>
- **Repository or docs:** <path or URL>
- **Primary use of agents:** <observed use or "None / Documentation only">

## Habit Posture Summary

| # | Habit | Posture | Evidence Type |
| :-: | :--- | :--- | :--- |
| I | [Clearly Bounded Role](https://agent-habits.github.io/habits/habit-1/) | <posture> | `internal-repo` / `external-operational` |
| II | [Embedded in Workflows](https://agent-habits.github.io/habits/habit-2/) | <posture> | `internal-repo` / `external-operational` |
| III | [Explicit Constraints](https://agent-habits.github.io/habits/habit-3/) | <posture> | `internal-repo` / `external-operational` |
| IV | [Defers Irreversibility](https://agent-habits.github.io/habits/habit-4/) | <posture> | `internal-repo` / `external-operational` |
| V | [Optimizes for System Outcomes](https://agent-habits.github.io/habits/habit-5/) | <posture> | `internal-repo` / `external-operational` |
| VI | [Progress Through Structure](https://agent-habits.github.io/habits/habit-6/) | <posture> | `internal-repo` / `external-operational` |
| VII | [Visible Accountability](https://agent-habits.github.io/habits/habit-7/) | <posture> | `internal-repo` / `external-operational` |

## Habit-by-Habit Findings

### Habit I: Clearly Bounded Role
- **Posture:** <posture>
- **Observed evidence:** <file paths, symbols, or "None found">
- **Gaps / open questions for human owner:** <concise bullets>

(Repeat for Habits II–VII.)

## Summary

- **Habits currently emphasized:** <list>
- **Known gaps or risks:** <prioritized list>
- **Recommended next steps:** <3–5 concrete, small changes>
- **Items requiring human / runtime confirmation:** <list of external-operational questions>
```

---

## 5. Automated Companion Scoring

For deterministic, repeatable scoring across `20` disciplines and `151` criteria (including the Seven Habits, architecture, security, reliability, testing, and PR non-regression gates), use **[Agentic Scorecard](https://github.com/agent-habits/agentic-scorecard)**:

```bash
python scorecard.py --target . --disciplines agent-habits --static-only
```

Browse the rubric catalog and documentation at <https://agent-habits.github.io/agentic-scorecard/>.
