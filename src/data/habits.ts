export interface Habit {
  num: string;
  roman: string;
  id: string;
  href: string;
  title: string;
  shortTitle: string;
  category: string;
  blurb: string;
  definition: string;
  summary: string;
  governancePrimitive: string;
  failureModePrevented: string;
  diagnosticQuestions: string[];
}

export const HABITS: Habit[] = [
  {
    num: '01',
    roman: 'I',
    id: 'habit-1',
    href: '/habits/habit-1/',
    title: 'Clearly Bounded Role',
    shortTitle: 'Clearly Bounded Role',
    category: 'Blast Radius & Scope',
    blurb: 'Narrow, well-scoped responsibilities that limit blast radius and set clear expectations.',
    definition: 'Effective agents serve a narrowly defined function within a larger system.',
    summary:
      'They are designed to reduce ambiguity in a specific domain, not to own outcomes end to end. A bounded role limits blast radius, clarifies expectations, and makes failures observable rather than mysterious.',
    governancePrimitive: 'Authority Scope',
    failureModePrevented: 'Implicit end-to-end scope creep',
    diagnosticQuestions: [
      'What narrowly defined responsibility does the agent hold?',
      'What decisions or actions are explicitly out of scope?',
      'If the agent malfunctions, what is its maximum blast radius?',
    ],
  },
  {
    num: '02',
    roman: 'II',
    id: 'habit-2',
    href: '/habits/habit-2/',
    title: 'Embedded in Workflows',
    shortTitle: 'Embedded in Workflows',
    category: 'System Integration',
    blurb: 'Agents work inside existing processes, producing structured signals humans and systems can act on.',
    definition: 'Effective agents operate inside existing workflows rather than above or outside them.',
    summary:
      'They translate unstructured input into structured signals that downstream systems, automation, or humans can act on. They do not replace pipelines, policies, or execution engines.',
    governancePrimitive: 'Workflow Interface',
    failureModePrevented: 'Disconnected shadow automation',
    diagnosticQuestions: [
      'Where in an existing workflow does the agent receive input?',
      'What structured output or handoff occurs immediately after it acts?',
      'Can downstream humans or automation inspect and reject its output?',
    ],
  },
  {
    num: '03',
    roman: 'III',
    id: 'habit-3',
    href: '/habits/habit-3/',
    title: 'Explicit Constraints',
    shortTitle: 'Explicit Constraints',
    category: 'Interface Guardrails',
    blurb: 'Permissions, limits, and escalation paths are part of the interface, not an afterthought.',
    definition: 'Effective agents operate under clearly defined permissions, limitations, and escalation paths.',
    summary:
      'Constraints are part of the interface. They define what the agent may do directly, what requires approval, and what is explicitly forbidden. Without constraints, autonomy becomes ambiguity.',
    governancePrimitive: 'Permission Boundary',
    failureModePrevented: 'Prompt-only unenforceable limits',
    diagnosticQuestions: [
      'Which permissions and limits are enforced in infrastructure, not just prompts?',
      'Which operations are explicitly forbidden or read-only?',
      'How are constraint violations blocked and surfaced?',
    ],
  },
  {
    num: '04',
    roman: 'IV',
    id: 'habit-4',
    href: '/habits/habit-4/',
    title: 'Defers Irreversibility',
    shortTitle: 'Defers Irreversibility',
    category: 'Human-in-the-Loop',
    blurb: 'Agents recommend and explain; irreversible actions require human or policy-controlled approval.',
    definition: 'Effective agents defer irreversible actions when uncertainty or impact is high.',
    summary:
      'They propose, recommend, summarize, and explain while deferring irreversible actions to humans or policy-controlled systems. Deferral is treated as a design feature, not a weakness.',
    governancePrimitive: 'Approval Gate',
    failureModePrevented: 'Unapproved irreversible mutations',
    diagnosticQuestions: [
      'Which actions are classified as irreversible or high-impact?',
      'What conditions trigger a mandatory pause, escalation, or human approval?',
      'Is the fallback behavior fail-safe when an approver is unavailable?',
    ],
  },
  {
    num: '05',
    roman: 'V',
    id: 'habit-5',
    href: '/habits/habit-5/',
    title: 'Optimizes for System Outcomes',
    shortTitle: 'System Outcomes',
    category: 'Reliability & Metrics',
    blurb: 'Success is measured by reliability, reduced cognitive load, and improved handoffs.',
    definition:
      'Effective agents are evaluated on their impact to the system as a whole, not on local intelligence or isolated performance.',
    summary:
      'Success is measured in reduced cognitive load, improved handoffs, faster resolution, and increased reliability. Clever behavior that degrades the system is not progress.',
    governancePrimitive: 'Outcome Telemetry',
    failureModePrevented: 'Local optimization causing system chaos',
    diagnosticQuestions: [
      'Which system-level outcomes measure whether the agent actually helps?',
      'How do you detect local efficiency gains that create downstream rework?',
      'Are human cognitive load and handoff quality tracked over time?',
    ],
  },
  {
    num: '06',
    roman: 'VI',
    id: 'habit-6',
    href: '/habits/habit-6/',
    title: 'Progress Through Structure',
    shortTitle: 'Progress Through Structure',
    category: 'Playbooks & Scaffolding',
    blurb: 'Maturity tightens interfaces and playbooks; structure enables safer capability.',
    definition: 'Effective agentic systems become more structured over time, not more free.',
    summary:
      'Interfaces narrow, permissions tighten, playbooks become explicit, and responsibilities become clearer. Progress looks like predictability, not freedom.',
    governancePrimitive: 'Codified Playbooks',
    failureModePrevented: 'Fragile, ad-hoc agent expansion',
    diagnosticQuestions: [
      'How are schemas, playbooks, and interfaces tightened as the system matures?',
      'Are operational lessons codified into reusable rules or tests rather than tribal knowledge?',
      'Has added capability been matched by clearer boundaries?',
    ],
  },
  {
    num: '07',
    roman: 'VII',
    id: 'habit-7',
    href: '/habits/habit-7/',
    title: 'Visible Accountability',
    shortTitle: 'Visible Accountability',
    category: 'Auditability & Provenance',
    blurb: 'Every meaningful action should show who owned it, why it happened, and what data informed it.',
    definition: 'Effective agentic systems make ownership and decision-making visible rather than implicit.',
    summary:
      'For meaningful actions, it should be possible to understand why a decision was made, what information was used, and who ultimately owned the outcome. When accountability decreases, the system is regressing.',
    governancePrimitive: 'Decision Provenance',
    failureModePrevented: 'Opaque, undiagnosable failures',
    diagnosticQuestions: [
      'Who retains human accountability for actions taken or proposed by the agent?',
      'What logs record why a decision occurred and what data informed it?',
      'Can an incident reviewer reconstruct agent decisions after the fact?',
    ],
  },
];

export function getHabitByNumber(num: number): Habit | undefined {
  return HABITS[num - 1];
}
