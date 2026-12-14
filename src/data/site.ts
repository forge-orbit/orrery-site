// Product copy, version metadata, and links to forge-orbit/orrery live here
// so the landing page stays aligned with shipped releases.

export const repo = 'https://github.com/forge-orbit/orrery';
export const integrationsRepo = 'https://github.com/forge-orbit/orrery-integrations';
export const releases = `${repo}/releases`;
export const version = 'v0.1.6';
export const integrationsVersion = 'v0.1.4';
export const mcpToolCount = 39;
export const restOperationCount = 167;
export const restEndpointCount = 137;
export const issue = (n: number) => `${repo}/issues/${n}`;
export const needDiscussion = `${repo}/labels/need%20discussion`;

export const nav = [
  { label: 'Product', href: '#screenshots' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'Self-hosted', href: '#self-hosted' },
  { label: 'Docs', href: 'docs/' },
];

export interface ScreenshotItem {
  id: string;
  label: string;
  title: string;
  caption: string;
  light: string;
  dark: string;
  width: number;
  height: number;
  alt: string;
}

export const screenshots: ReadonlyArray<ScreenshotItem> = [
  {
    id: 'live-studio',
    label: 'Live Session Studio',
    title: 'Watch local runner sessions stream in real time',
    caption:
      'Delegate an issue to orrery-runner in an isolated git worktree and inspect the agent plan, file edits, test output, host health, and Stop Agent control live.',
    light: 'screenshots/live-session-studio-light.png',
    dark: 'screenshots/live-session-studio-dark.png',
    width: 2880,
    height: 1800,
    alt: 'Orrery Live Session Studio showing an active local runner with Agent Plan progress, file edits, passing tests, and host health.',
  },
  {
    id: 'sidecar',
    label: 'Sidecar inspector',
    title: 'Inspect active claims without leaving the board',
    caption:
      'Open the sidecar drawer from any active card to check lease status, model attribution, token and cost totals, and structured activity blocks.',
    light: 'screenshots/board-sidecar-light.png',
    dark: 'screenshots/board-sidecar-dark.png',
    width: 3124,
    height: 2236,
    alt: 'Orrery Kanban board with the live agent sidecar session inspector drawer open.',
  },
  {
    id: 'issue-detail',
    label: 'Issue detail',
    title: 'Markdown, Mermaid diagrams, and live steering on one page',
    caption:
      'Each issue carries a human assignee, subtasks, acyclic blocked_by dependencies, attachments, Mermaid diagrams, Delegate to Runner, and a Stop agent button.',
    light: 'screenshots/issue-detail-light.png',
    dark: 'screenshots/issue-detail-dark.png',
    width: 3124,
    height: 2236,
    alt: 'Orrery issue detail page showing a Mermaid diagram, issue properties, Delegate to Runner, and Stop agent control.',
  },
  {
    id: 'inbox',
    label: 'Needs-input inbox',
    title: 'Answer blocked agents before they stall',
    caption:
      'Agents open one-hour blocking questions with a proposed fallback. Answer in Markdown from /inbox or inline inside Live Session Studio.',
    light: 'screenshots/needs-input-inbox-light.png',
    dark: 'screenshots/needs-input-inbox-dark.png',
    width: 3124,
    height: 2236,
    alt: 'Orrery Needs-input inbox listing pending agent questions, proposed fallbacks, and Markdown answer composers.',
  },
  {
    id: 'my-work',
    label: 'My work',
    title: 'Every workspace in one daily view',
    caption:
      'Track issues assigned to you, active agent work sessions with input/output token and cost totals, and pending questions across all workspaces.',
    light: 'screenshots/my-work-light.png',
    dark: 'screenshots/my-work-dark.png',
    width: 3124,
    height: 2236,
    alt: 'Orrery My work page showing assigned issues, active agent sessions with token and cost totals, and pending questions.',
  },
  {
    id: 'runs',
    label: 'Runs panel',
    title: 'See every active and finished run across your tools',
    caption:
      'Inspect runs from Claude Code, Codex, Cursor, OpenCode, and other clients with model tracking, durations, and child worker trees.',
    light: 'screenshots/agents-runs-light.png',
    dark: 'screenshots/agents-runs-dark.png',
    width: 3124,
    height: 2236,
    alt: 'Orrery workspace Runs panel listing active sessions across OpenCode, Cursor, Claude Code, and Codex.',
  },
];

export const integrationsList: ReadonlyArray<{
  name: string;
  kind: string;
  how: string;
  doc: string;
}> = [
  {
    name: 'Claude Code',
    kind: 'Bridge',
    how: 'Installer TUI or plugin marketplace (orrery@forge-orbit)',
    doc: 'docs/integrations/claude-code/',
  },
  {
    name: 'Codex CLI',
    kind: 'Bridge',
    how: 'Installer TUI or repo plugin marketplace (orrery@forge-orbit)',
    doc: 'docs/integrations/codex/',
  },
  {
    name: 'Cursor (Grok Build)',
    kind: 'Bridge',
    how: 'Installer TUI or Cursor plugin marketplace',
    doc: 'docs/integrations/cursor/',
  },
  {
    name: 'Devin CLI & Desktop',
    kind: 'Bridge',
    how: 'Installer TUI or devin plugins install',
    doc: 'docs/integrations/devin/',
  },
  {
    name: 'Gemini CLI',
    kind: 'Bridge',
    how: 'Installer TUI or gemini extensions install',
    doc: 'docs/integrations/gemini-cli/',
  },
  {
    name: 'Google Antigravity',
    kind: 'Bridge',
    how: 'Installer TUI or agy plugin install',
    doc: 'docs/integrations/antigravity/',
  },
  {
    name: 'Devin Cloud',
    kind: 'Cloud MCP',
    how: 'Devin Customize remote /mcp + orrery-workflow skill',
    doc: 'docs/integrations/devin/#devin-cloud',
  },
  {
    name: 'Pi',
    kind: 'In-process',
    how: 'npm (@forge-orbit/pi-orrery) or pi install',
    doc: 'docs/integrations/pi/',
  },
  {
    name: 'OpenCode (V2)',
    kind: 'In-process',
    how: 'npm (@forge-orbit/opencode-orrery) or opencode plugin add',
    doc: 'docs/integrations/opencode/',
  },
  {
    name: 'Hermes Agent',
    kind: 'In-process',
    how: 'hermes plugins install (Python 3.10+, stdlib only)',
    doc: 'docs/integrations/hermes/',
  },
];

export const integrationGuarantees = [
  {
    title: 'Allowlisted metadata only',
    body: 'Lifecycle hooks transmit only event names, session and subagent IDs, timestamps, and model or version strings. Prompts, transcripts, and tool output never leave the laptop.',
  },
  {
    title: 'Non-blocking by design',
    body: 'Hooks exit 0 and swallow network or timeout errors. An unreachable Orrery server never interrupts a coding session.',
  },
  {
    title: 'Live inbox waiting',
    body: 'After ask_for_input, orrery_wait_for_input polls for a human reply while renewing the active five-minute claim lease automatically.',
  },
];

export const loop = [
  {
    tool: 'claim_issue / dispatch',
    title: 'Claim or delegate an issue',
    body: 'An agent pulls ready work over /mcp or accepts a board dispatch through orrery-runner. Postgres enforces one active five-minute claim lease per issue.',
  },
  {
    tool: 'report_progress',
    title: 'Stream progress and telemetry',
    body: 'The agent renews its lease, reports token and cost totals, and streams structured activity to the sidecar inspector or Live Session Studio. Any contributor can raise a stop signal.',
  },
  {
    tool: 'ask_for_input',
    title: 'Ask when blocked',
    body: 'Questions land in the Needs-input inbox with a proposed fallback. If nobody answers within one hour, project policy pauses the issue or authorizes the fallback.',
  },
  {
    tool: 'stop_session',
    title: 'Hand off for review',
    body: 'The agent ends its session with a handoff summary and PR or commit links. The accountable human reviews the result and moves it to Done or sends it back.',
  },
];

export const features = [
  {
    title: 'Local runner and Live Session Studio',
    body: 'Run orrery-runner in isolated git worktrees with short-lived single-issue dispatch tokens, label-gated auto-claim, and real-time streaming of plans, file edits, and test runs.',
  },
  {
    title: 'Human assignees and agent claims',
    body: 'Every issue stays assigned to a human or remains unassigned while agents execute through five-minute atomic claims, workspace-scoped API keys, and per-session token and cost totals.',
  },
  {
    title: 'Sidecar inspector and Needs-input inbox',
    body: 'Inspect active leases and structured activity right on the board, send stop signals at any time, and answer one-hour blocking questions in /inbox or inline in Live Session Studio.',
  },
  {
    title: 'My work and proactive notifications',
    body: 'View assigned issues, active agent sessions, review handoffs, and unread alerts across all Personal and Shared workspaces. A background sweeper resolves expired leases and deadlines every minute.',
  },
  {
    title: 'Markdown, attachments, and object storage',
    body: 'Six-column Kanban board, one-level subtasks with close guards, acyclic blocked_by dependencies, Mermaid diagrams, project knowledge, 30-day Trash, and avatars or attachments on local disk or S3/RustFS.',
  },
  {
    title: 'Access control, webhooks, and audit trails',
    body: 'Per-project Read, Contribute, and Manage grants, HMAC-signed outgoing webhooks backed by a Postgres outbox with DNS-pinned SSRF checks, and actor-attributed audit logs.',
  },
];

export const toolGroups = [
  {
    group: 'Projects',
    tools: ['list_projects', 'get_project', 'list_knowledge', 'get_knowledge', 'create_knowledge', 'update_knowledge'],
  },
  {
    group: 'Issues',
    tools: ['list_issues', 'get_issue', 'create_issue', 'update_issue', 'list_labels', 'add_blocked_by', 'create_comment', 'add_issue_link'],
  },
  {
    group: 'Sessions',
    tools: ['ready_work', 'claim_issue', 'renew_claim', 'report_progress', 'log_session_activity', 'reacquire_issue', 'stop_session'],
  },
  {
    group: 'Inbox & runs',
    tools: ['ask_for_input', 'list_issue_questions', 'orrery_run_checkin', 'list_activity'],
  },
];

export const recentReleases: ReadonlyArray<{
  tag: string;
  title: string;
  detail: string;
}> = [
  {
    tag: 'v0.1.6',
    title: 'XDG runner layout, agent and workspace management, and Spock verification',
    detail:
      'Moved runner credentials, repos.json, stream spools, and caches to XDG paths. Added agent rename and soft-delete, shared workspace rename, and Spock formal verification alongside TLA+.',
  },
  {
    tag: 'v0.1.5',
    title: 'Local agent runner, Live Session Studio, and human-only assignees',
    detail:
      'Shipped @forge-orbit/orrery-runner with isolated git worktrees, multi-client ACP presets, label-routed auto-claim, /device approval, Live Session Studio streaming, and human-only issue assignees.',
  },
  {
    tag: 'v0.1.4',
    title: 'Redesigned UI, object storage, avatars, and Markdown attachments',
    detail:
      'Rebuilt the web interface in crisp light and dark palettes, added a Write/Preview Markdown editor, human avatars, project-scoped file attachments, and pluggable local or S3/RustFS storage.',
  },
];

export const upcoming = [
  { label: 'Command palette and keyboard navigation', href: needDiscussion },
  { label: 'Dense list view and saved filters', href: issue(15) },
  { label: 'Per-API-key rate limits and request logs', href: needDiscussion },
  { label: 'OAuth and OIDC sign-in', href: needDiscussion },
  { label: 'Agent-memory upgrades (FTS and doc links)', href: issue(140) },
  { label: 'Plugin system', href: issue(14) },
];
