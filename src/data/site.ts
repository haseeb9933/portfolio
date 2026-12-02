// All site content lives here. Every figure was checked against the project repositories;
// do not add numbers that cannot be traced to code, git history or a project document.

export const profile = {
  name: 'Haseeb Tariq',
  role: 'AI Engineer',
  positioning: 'I build AI agents and full-stack applications, and ship them to production.',
  url: 'https://haseeb.info',
  email: 'contactbyhaseeb@gmail.com',
  linkedin: 'https://linkedin.com/in/haseeb-tariq099',
  github: 'https://github.com/haseeb9933',
  calendly: 'https://calendly.com/haseeb-tariq/new-meeting',
  footer: 'Haseeb Tariq · AI Engineer · Lahore, Pakistan · GMT+5',
  description:
    'Haseeb Tariq is an AI engineer who builds AI agents and full-stack applications, and ships them to production.',
  // Set to a path under /public (for example '/Haseeb-Tariq-Resume.pdf') to show the download button.
  resume: '',
};

type PipelineFigure = {
  kind: 'pipeline';
  title: string;
  note?: string;
  step?: string;
  caption?: string;
  items: { label?: string; title: string; text: string; gate?: boolean }[];
};
type CoverageFigure = { kind: 'coverage'; title: string; items: (string | { title: string; text: string })[] };
export type Figure = PipelineFigure | CoverageFigure;

export type CaseStudy = {
  slug: string;
  org: string;
  year: string;
  name: string;
  tagline: string;
  description: string;
  // home page card
  card: {
    stack: string;
    problem: string;
    built: string;
    hardTitle: string;
    hardText: string;
    resultBig: string;
    resultLine: string;
    resultNote: string;
  };
  // detail page
  link?: { href: string; label: string };
  shot?: { src: string; alt: string; caption: string; width: number; height: number };
  problem: string;
  built: string;
  figure: Figure;
  features?: { title: string; text: string }[];
  connections?: Figure;
  hard: { title: string; text: string; extra?: 'states' | 'bars'; figure?: Figure };
  results: { big: string; text: string }[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'relay',
    org: 'Digital Nexa',
    year: '2026',
    name: 'Relay',
    tagline: 'Autonomous software delivery',
    description:
      'Relay takes a one-line request, has coding agents build and verify it, deploys it to staging and waits for one human approval. About 190 tickets shipped.',
    card: {
      stack: 'TypeScript · Claude Agent SDK · MCP server · Slack Bolt · Playwright · Supabase',
      problem: 'A small team had more internal tool requests than engineers.',
      built:
        'A platform that takes a one-line request from Slack or a dashboard, plans it, has coding agents build it on an isolated branch, verifies it and deploys to staging. A person presses "Push to prod".',
      hardTitle: 'Stopping it from claiming work it had not proven.',
      hardText:
        'Every ticket gets testable assertions graded pass, fail or unknown. Anything never graded is never reported as working.',
      resultBig: '~190',
      resultLine: 'tickets shipped out of about 350, across 8 internal projects',
      resultNote: '100 merged pull requests in 7 repos. About a quarter of tickets fail, and the system records why.',
    },
    link: { href: 'https://github.com/haseeb-tariq0/relay-demo', label: 'Product tour on GitHub' },
    shot: {
      src: '/assets/relay-board.jpg',
      alt: 'Relay ticket board listing tickets with their status and pipeline progress',
      caption: 'The Relay board: every ticket with its live status and pipeline progress.',
      width: 1538,
      height: 784,
    },
    problem: 'A small team had more internal tool requests than engineers.',
    built:
      'A platform that takes a one-line request from Slack or a dashboard, plans it, has coding agents implement it on an isolated branch, reviews and verifies the result, deploys it to staging and waits at one human "Push to prod" gate.',
    figure: {
      kind: 'pipeline',
      title: 'Fig. 1 · Relay pipeline',
      note: 'Input: Slack or dashboard',
      step: '150px',
      caption: 'Steps 01 to 05 run without a person. Nothing reaches production until someone presses "Push to prod".',
      items: [
        { title: 'Request', text: 'One line, from Slack or a dashboard' },
        { title: 'Plan', text: 'Plans the work' },
        { title: 'Build', text: 'Coding agents on an isolated branch' },
        { title: 'Review + verify', text: 'Each assertion graded' },
        { title: 'Staging', text: 'Deployed to staging' },
        { label: 'Human gate', title: 'Push to prod', text: 'One human approval', gate: true },
      ],
    },
    features: [
      {
        title: 'Guardrails on every step',
        text: 'Each agent step gets its own model, tool allow-list and turn budget. Read-only steps cannot write files, every ticket has a cost cap, and agents run in a scrubbed environment so they cannot read the worker\'s secrets.',
      },
      {
        title: 'Eight specialist sub-agents',
        text: 'Cheap read-only explorers scout the codebase and docs, a batch implementer handles repetitive edits, and separate reviewers look for edge cases and security problems.',
      },
      {
        title: 'Failures repair themselves, within limits',
        text: 'When a check fails, the planner adds a repair step and re-verifies. The number of attempts is bounded, so a stuck ticket stops and reports instead of spending forever.',
      },
      {
        title: 'One staging site for everything in flight',
        text: 'All tickets awaiting approval are stacked onto one staging deployment per project, with merge conflicts resolved by an agent, so reviewers see the product as it will ship.',
      },
      {
        title: 'Proof in a real browser',
        text: 'Verification drives the staging site with Playwright and keeps screenshots as evidence against each assertion.',
      },
      {
        title: 'Works from your own editor',
        text: 'An MCP server with 17 tools connects Relay to Claude Code. Work done by hand can be submitted as a ticket and goes through the same review, staging and approval gate.',
      },
      {
        title: 'A gate that cannot be argued with',
        text: 'Production release is a pure rule check: a failed verification or a serious review finding blocks it, automatic release never ships database migrations, and every human override is recorded.',
      },
      {
        title: 'Cost on every ticket',
        text: 'Each ticket records what it cost to run, step by step, so expensive work is visible before it becomes a habit.',
      },
    ],
    connections: {
      kind: 'coverage',
      title: 'Fig. 2 · What Relay is connected to',
      items: [
        { title: 'Slack', text: 'Requests come in and status goes out' },
        { title: 'GitHub', text: 'Branches, pull requests and merges' },
        { title: 'Claude Agent SDK', text: 'Runs the coding agents' },
        { title: 'Playwright', text: 'Browser checks and screenshots' },
        { title: 'Staging host', text: 'One Docker stack per project' },
        { title: 'Supabase', text: 'Mirror of ticket state' },
        { title: 'MCP clients', text: 'Claude Code in a developer\'s editor' },
      ],
    },
    hard: {
      title: 'Stopping the system from claiming work it had not proven',
      text: 'Every ticket gets a checklist of testable assertions. Each is graded pass, fail or unknown, and anything never graded stays "not recorded" and is never reported as working.',
      extra: 'states',
    },
    results: [
      { big: '~350', text: 'tickets processed' },
      { big: '~190', text: 'shipped across 8 internal projects' },
      { big: '100', text: 'merged pull requests across 7 repositories' },
      { big: '~1 in 4', text: 'tickets fail, and the system records why' },
    ],
    stack: [
      'TypeScript',
      'Claude Agent SDK',
      'Custom orchestrator',
      'Slack Bolt',
      'MCP server (17 tools)',
      'Playwright',
      'Supabase',
      'Docker',
      'Render',
    ],
  },
  {
    slug: 'momentum',
    org: 'Digital Nexa',
    year: '2026',
    name: 'Momentum',
    tagline: 'Project and resource planning platform',
    description:
      'Momentum replaced Forecast.it for projects, resourcing and timesheets: about 114,000 lines of TypeScript, with a migration reconciled to within 0.03 hours.',
    card: {
      stack: 'Next.js 14 · Fastify · TypeScript · Supabase Postgres · Turborepo',
      problem: 'The company ran projects, resourcing and timesheets on Forecast.it and wanted its own platform.',
      built:
        'Projects, a resourcing heatmap, timesheets, leave, reports and P&L, with live links to Google Sheets, People HR and Slack, a Data API and an MCP connector for Claude. About 114,000 lines, mostly solo.',
      hardTitle: 'Migrating without losing trust in the numbers.',
      hardText: 'I audited 165,730 records in the old system and built parity tooling for 50 people’s timesheets.',
      resultBig: '0.03 h',
      resultLine: 'timesheets reconciled to within 0.03 hours across 3,514 hours',
      resultNote: 'Load testing at 100 concurrent users found two launch blockers. Both fixed before launch.',
    },
    problem: 'The company ran projects, resourcing and timesheets on Forecast.it and wanted its own platform.',
    built:
      'The platform the company now runs projects on: projects, a resourcing heatmap, timesheets, leave, reports and P&L and a role and permission matrix, connected to the tools the business already used, so finance data, leave bookings, reminders and reports move without anyone copying them by hand.',
    figure: {
      kind: 'coverage',
      title: 'Fig. 1 · What Momentum covers',
      items: [
        'Projects',
        'Resourcing heatmap',
        'Timesheets',
        'Leave',
        'Reports and P&L',
        'Role and permission matrix',
        'Read-only Data API',
        'MCP connector for Claude',
      ],
    },
    features: [
      {
        title: 'Reports that fill themselves in',
        text: 'A monthly report exported on the 1st is wrong within days. I measured it: 1,336 of July\'s 5,401 time entries, a quarter of the month, were logged after July ended. Scheduled syncs re-run the same query and rewrite the Google Sheet, so each month completes itself.',
      },
      {
        title: 'Finance sheet in, reports out',
        text: 'Revenue and software costs are read from the finance team\'s Google Sheet. Any report can be exported to a new sheet in the user\'s own Drive through their Google sign-in.',
      },
      {
        title: 'Leave arrives from People HR',
        text: 'Holidays, absences and custom leave types are pulled from People HR and stored exactly as hand-booked leave is, so capacity, utilisation, the leave page and the timesheet guard all agree. Nobody retypes a booking.',
      },
      {
        title: 'A sync that knows what not to touch',
        text: 'It never edits a locked week or leave someone booked by hand. Leave withdrawn in People HR disappears; leave a person cancelled in Momentum leaves a marker so the next sync does not put it back.',
      },
      {
        title: 'Reminders and alerts on a schedule',
        text: 'Monday timesheet reminders with a Slack summary of who is missing, a weekly team-health digest per department, budget alerts at the warning mark and at 100% checked three times a day, and renewal reminders 45, 30 and 15 days out.',
      },
      {
        title: 'Emails that cannot send twice',
        text: 'Every scheduled email claims its slot in a log before sending, so a server restart on a Monday morning cannot nag the whole company a second time.',
      },
      {
        title: 'A stable Data API',
        text: 'A separate, read-only API for people, clients, projects, time entries, utilisation and client profitability, with scoped tokens and paging that does not drop rows. Management dashboards connect to it without breaking when a screen changes.',
      },
      {
        title: 'Ask Claude about your own data',
        text: 'An MCP connector with sign-in lets someone ask questions of Momentum in plain words. Its six tools contain no queries of their own: each one calls the Data API, so access is decided in exactly one place.',
      },
    ],
    connections: {
      kind: 'coverage',
      title: 'Fig. 2 · What Momentum is connected to',
      items: [
        { title: 'Google Sheets', text: 'Finance data in, scheduled reports out' },
        { title: 'People HR', text: 'Leave bookings, synced into capacity' },
        { title: 'Slack', text: 'Reminders, budget alerts, feedback' },
        { title: 'Email', text: 'Digests, alerts and renewal reminders' },
        { title: 'Google sign-in', text: 'Company-domain accounts and Drive exports' },
        { title: 'Forecast.it', text: 'Incremental sync during the migration' },
        { title: 'Claude', text: 'Questions over MCP, as the signed-in user' },
        { title: 'Data API', text: 'External dashboards and tools' },
      ],
    },
    hard: {
      title: 'Migrating without losing trust in the numbers',
      text: 'I audited 165,730 records in the old system and built parity tooling that reconciled timesheets for 50 people to within 0.03 hours across 3,514 hours.',
      figure: {
        kind: 'pipeline',
        title: 'Fig. 3 · Migration and parity check',
        step: '220px',
        items: [
          { title: 'Forecast.it', text: '165,730 records audited' },
          { title: 'Parity tooling', text: 'Timesheets for 50 people, 3,514 hours' },
          { title: 'Momentum', text: 'Reconciled to within 0.03 hours' },
        ],
      },
    },
    results: [
      { big: '~114,000', text: 'lines of TypeScript, mostly solo' },
      { big: '~330', text: 'API endpoints' },
      { big: '46', text: 'pages' },
      {
        big: '2',
        text: 'launch blockers found by load testing at 100 concurrent users (a shared rate-limit bucket and a save race condition), both fixed before launch',
      },
    ],
    stack: ['Next.js 14', 'React', 'Fastify', 'TypeScript', 'Supabase Postgres', 'Turborepo', 'Render'],
  },
  {
    slug: 'convo-ai',
    org: 'Digital Nexa',
    year: '2026',
    name: 'Convo AI',
    tagline: 'Conversation analytics SaaS',
    description:
      'Convo AI turns client chatbot conversations and marketing data into dashboards with an LLM labelling pipeline. One large query went from 163 seconds to 1.8.',
    card: {
      stack: 'Python · FastAPI · Postgres · React · OpenAI and Claude (switchable)',
      problem: 'Client chatbot conversations and marketing data sat in separate tools with no insight on top.',
      built:
        'Ingestion from chat logs, ad platforms, GA4 and Search Console, an LLM labelling pipeline, white-label client dashboards, and an MCP server so Claude can build a dashboard end to end. Sole engineer.',
      hardTitle: 'Cost and memory at scale.',
      hardText:
        'A per-call token and cost ledger keeps LLM spend attributable per client. I moved aggregation into SQL rollup tables.',
      resultBig: '163 s → 1.8 s',
      resultLine: 'for one large client’s query',
      resultNote: '29 MCP tools, 79 API endpoints, 186 tests, CI on every change.',
    },
    problem: 'Client chatbot conversations and marketing data sat in separate tools with no insight on top.',
    built:
      'Ingestion from chat logs, ad platforms, GA4, Search Console and HubSpot; an LLM pipeline that labels sentiment, topics and intent; a drag-and-drop dashboard editor; tokenised white-label client dashboards; and an MCP server that lets Claude build and edit those dashboards.',
    figure: {
      kind: 'pipeline',
      title: 'Fig. 1 · Convo AI pipeline',
      note: 'Models: OpenAI or Claude, switchable',
      step: '160px',
      items: [
        { title: 'Sources', text: 'Chat logs, GA4, Search Console and others' },
        { title: 'Ingestion', text: 'Every source, one pipeline' },
        { title: 'LLM labelling', text: 'Sentiment, topics, intent. Cost ledger per call' },
        { title: 'SQL rollups', text: 'Aggregation in rollup tables' },
        { title: 'Dashboards', text: 'Drag-and-drop editor, tokenised white-label' },
      ],
    },
    features: [
      {
        title: 'Claude builds the dashboard',
        text: 'An MCP server with 29 tools covers the whole job: create the client, find their ad accounts, wire the data sources, run the sync, design the pages and widgets, set branding, publish links and create client logins. A non-developer can stand up a client dashboard from a conversation.',
      },
      {
        title: 'Drafts, not surprises',
        text: 'A design Claude writes is saved as a draft. A person opens the builder, sees the draft, adjusts it and publishes. Every publish is a version, and any version can be restored without rewriting history.',
      },
      {
        title: 'Claude acts as a real admin',
        text: 'Every tool call signs in with a personal API key, so client scoping, the builder permission and audit logging apply exactly as they do in the web app. The server is a dependency-free implementation of the MCP HTTP transport.',
      },
      {
        title: 'It can explain its own numbers',
        text: 'One tool returns the full lineage of a metric: which source fields feed it per connector, every filter and each currency conversion applied.',
      },
      {
        title: 'It can reconcile against the source',
        text: 'Give it the number a client\'s own report shows and it returns the stored total, the difference, a per-connector breakdown and ranked explanations. Bug reports attach this automatically.',
      },
      {
        title: 'Thirteen widget types and a visual editor',
        text: 'KPIs, line, area, donut and stacked charts, tables, AI insight cards and more, arranged in a drag-and-drop editor and served as white-label dashboards on the client\'s own address.',
      },
      {
        title: 'Client access without sharing passwords',
        text: 'A client login is delivered as a one-time link that shows the credential once and expires after seven days.',
      },
      {
        title: 'LLM labelling with a cost ledger',
        text: 'Conversations are labelled for sentiment, topic and intent in batches, with retry caps and a per-call record of tokens and cost, so spend is attributable to each client.',
      },
    ],
    connections: {
      kind: 'coverage',
      title: 'Fig. 2 · What Convo AI is connected to',
      items: [
        { title: 'Chat logs', text: 'Chatbot conversations from Sheets and Chipp' },
        { title: 'Ad platforms', text: 'Facebook, Google Ads, LinkedIn and others through Windsor.ai' },
        { title: 'GA4', text: 'Website analytics' },
        { title: 'Search Console', text: 'Search performance' },
        { title: 'HubSpot', text: 'CRM data' },
        { title: 'OpenAI and Claude', text: 'Labelling and insight, switchable' },
        { title: 'Claude over MCP', text: 'Builds and edits dashboards' },
      ],
    },
    hard: {
      title: 'Cost and memory at scale',
      text: 'Batching, retry caps and a per-call token and cost ledger keep LLM spend attributable per client. Moving aggregation into SQL rollup tables took one large client’s query from 163 seconds to 1.8 seconds.',
      extra: 'bars',
    },
    results: [
      { big: 'Solo', text: 'sole engineer' },
      { big: '29', text: 'MCP tools, covering a dashboard build from start to finish' },
      { big: '79', text: 'API endpoints' },
      { big: '186', text: 'tests' },
      { big: 'CI', text: 'on every change' },
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Postgres', 'React', 'Vite', 'OpenAI and Claude (switchable)'],
  },
  {
    slug: 'nexa-eos',
    org: 'Digital Nexa',
    year: '2026',
    name: 'NEXA EOS',
    tagline: 'Weekly leadership meeting tool',
    description:
      'NEXA EOS replaced a paid meeting-management subscription with an in-house tool, in production since late 2026 with about 2,800 automated test cases.',
    card: {
      stack: 'Next.js 15 · React 19 · Drizzle · Postgres · Playwright · Vercel',
      problem: 'The team paid for a meeting-management subscription that did not fit how they ran meetings.',
      built:
        'An in-house replacement: the seven-stage weekly meeting, goals, to-dos, issues, scorecards, reports, and an import and sync engine from the old tool.',
      hardTitle: 'Keeping a live meeting in sync without websockets.',
      hardText: 'Everyone stays in sync through a lightweight change-token poll.',
      resultBig: 'In production',
      resultLine: 'since late 2026',
      resultNote: 'About 2,800 automated test cases across 21 database tables.',
    },
    problem: 'The team paid for a meeting-management subscription that did not fit how they ran meetings.',
    built:
      'An in-house replacement covering the seven-stage weekly meeting, goals, to-dos, issues, scorecards, reports and an import and sync engine from the old tool.',
    figure: {
      kind: 'coverage',
      title: 'Fig. 1 · What NEXA EOS covers',
      items: [
        'Seven-stage weekly meeting',
        'Goals',
        'To-dos',
        'Issues',
        'Scorecards',
        'Reports',
        'Import and sync engine',
      ],
    },
    features: [
      {
        title: 'The whole weekly meeting, in order',
        text: 'A lobby, the seven stages of the meeting run in order, and a recap at the end, so the meeting is run from the tool instead of beside it.',
      },
      {
        title: 'Everything the meeting tracks',
        text: 'Quarterly goals, to-dos, issues, headlines and a weekly scorecard, with four reports on team health, goal progress, accountability and vision.',
      },
      {
        title: 'A migration path from the old tool',
        text: 'An import and sync engine brings existing data across. The old tool\'s credentials are stored encrypted with AES-256-GCM.',
      },
      {
        title: 'Tested like a product',
        text: 'About 2,800 automated test cases. Tests and local development run against an in-process Postgres, so nothing depends on a shared database.',
      },
      {
        title: 'Faster after a performance pass',
        text: 'My performance notes record database queries across 32 routes cut from 344 to 163, and the home page shipping 38% less JavaScript.',
      },
      {
        title: 'Company sign-in only',
        text: 'Google sign-in restricted to the company domain, with roles, invites and an admin area for people and measurables.',
      },
    ],
    hard: {
      title: 'Keeping everyone in a live meeting in sync without websockets',
      text: 'Everyone in the meeting stays in sync through a lightweight change-token poll, with no websockets.',
    },
    results: [
      { big: 'Late 2026', text: 'in production since' },
      { big: '21', text: 'database tables' },
      { big: '~2,800', text: 'automated test cases' },
    ],
    stack: ['Next.js 15', 'React 19', 'Drizzle', 'Postgres', 'Auth.js', 'Vitest', 'Playwright', 'Vercel'],
  },
  {
    slug: 'ops-handbook',
    org: 'Digital Nexa',
    year: '2026',
    name: 'Ops Handbook',
    tagline: 'Authenticated company handbook',
    description:
      'An internal handbook for the whole company on Next.js and Supabase: row-level security on all 22 tables, three roles and an audit log, live since August 2026.',
    card: {
      stack: 'Next.js 15 · React 19 · Supabase · Postgres RLS · Zod · Chrome MV3',
      problem: 'Processes, onboarding and the team directory lived in scattered documents.',
      built:
        'One signed-in handbook: SOPs, documents, departments, a team directory, onboarding checklists, announcements, an admin area and an audit log.',
      hardTitle: 'Keeping the database honest across environments.',
      hardText:
        'After two schema-drift incidents I wrote a migration runner, and put row-level security on every table.',
      resultBig: '22 tables',
      resultLine: 'all behind row-level security, with 65 policies',
      resultNote: 'Live on a company subdomain since August 2026. 35 migrations, 63 pages.',
    },
    problem: 'Company processes, onboarding and the team directory lived in scattered documents.',
    built:
      'A signed-in handbook for the whole company: SOPs, documents, departments, a team directory, an onboarding checklist, a media library, announcements, admin screens for about 16 kinds of record, an audit log and a command palette. Sign-in is Google, restricted to the company domain, with three roles.',
    figure: {
      kind: 'coverage',
      title: 'Fig. 1 · What the handbook covers',
      items: [
        'SOPs and documents',
        'Departments',
        'Team directory',
        'Onboarding checklist',
        'Media library',
        'Announcements',
        'Admin and audit log',
        'Command palette',
      ],
    },
    features: [
      {
        title: 'One place to look',
        text: 'A global search and a command palette reach every SOP, document, person and department from the keyboard.',
      },
      {
        title: 'Every change leaves a trace',
        text: 'Admin screens cover about 16 kinds of record, and each admin action is written to an audit log.',
      },
      {
        title: 'Security at the database',
        text: 'Access rules live in Postgres as 65 row-level security policies across 22 tables, so a bug in the app cannot expose another role\'s data.',
      },
      {
        title: 'Three roles, one sign-in',
        text: 'Google sign-in restricted to the company domain, with three roles deciding what each person can see and edit.',
      },
      {
        title: 'Onboarding built in',
        text: "An onboarding checklist, the team directory and each department's documents sit in one place.",
      },
      {
        title: 'Content that refreshes itself',
        text: 'The social feed is refreshed by a scheduled job inside the database.',
      },
    ],
    hard: {
      title: 'Keeping the database honest across environments',
      text: 'Two production incidents came from the schema drifting between environments. I wrote a migration runner so every change is applied in order and recorded, put row-level security on every table, and cleared the security warnings Supabase raised.',
      figure: {
        kind: 'pipeline',
        title: 'Fig. 2 · How a schema change reaches production',
        step: '220px',
        items: [
          { title: 'Migration file', text: 'One numbered SQL file per change' },
          { title: 'Migration runner', text: 'Applies pending files in order and records them' },
          { title: 'Policies', text: 'Row-level security on every table' },
        ],
      },
    },
    results: [
      { big: 'Aug 2026', text: 'live on a company subdomain since' },
      { big: '22', text: 'tables, all behind row-level security' },
      { big: '65', text: 'security policies' },
      { big: '35', text: 'database migrations' },
      { big: '63', text: 'pages' },
    ],
    stack: ['Next.js 15', 'React 19', 'Supabase', 'Postgres RLS', 'Zod', 'Tailwind', 'Chrome MV3 extension'],
  },
  {
    slug: 'ops-hub',
    org: 'Schmoozzer',
    year: '2025–26',
    name: 'Ops Hub',
    tagline: 'Internal operations platform',
    description:
      'An internal operations platform built at Schmoozzer: tasks, realtime chat, voice calls, invoicing, and a multi-agent pipeline that turns meeting notes into tasks.',
    card: {
      stack: 'FastAPI · React · Supabase · WebRTC · GPT-4o · nginx',
      problem: 'A remote team ran tasks, chat, calls and invoicing in separate tools.',
      built:
        'One platform for all of it: tasks, channel and direct-message chat, voice calls, invoicing, and an AI pipeline that turns meeting notes into tasks.',
      hardTitle: 'Turning messy meeting notes into a clean task list.',
      hardText:
        'Three extractor agents read the notes, then a governor pass merges, deduplicates and caps what they found.',
      resultBig: '3 + 1 agents',
      resultLine: 'three extractors and one governor produce a single task list',
      resultNote: 'About 18,000 lines, deployed for the internal team behind nginx.',
    },
    problem: 'A remote team ran tasks, chat, calls and invoicing in separate tools.',
    built:
      'A FastAPI backend with 10 routers and a React app covering tasks, channel and direct-message chat, WebRTC voice calls, invoicing and Google Meet, plus an AI pipeline that turns meeting notes into tasks.',
    figure: {
      kind: 'pipeline',
      title: 'Fig. 1 · From meeting notes to tasks',
      note: 'Model: GPT-4o',
      step: '170px',
      items: [
        { title: 'Meeting notes', text: 'Raw notes from a call' },
        { title: 'Three extractors', text: 'Automation, CRM and human-task agents read the same notes' },
        { title: 'Governor', text: 'Merges the three lists, removes near-duplicates, caps the count' },
        { title: 'Task list', text: 'One list, saved to the task board' },
      ],
    },
    features: [
      {
        title: 'Chat that replaces a second app',
        text: 'Channels and direct messages in real time, with voice messages, emoji and GIFs.',
      },
      {
        title: 'Voice calls in the browser',
        text: 'One-to-one calls over WebRTC, with an in-app ringtone and call logs written into the conversation.',
      },
      {
        title: 'Tasks from meetings',
        text: 'Paste the notes from a call and the agent pipeline returns a deduplicated task list on the board.',
      },
      {
        title: 'Invoicing and admin',
        text: 'Billing screens and a role-based admin panel sit beside the work they relate to.',
      },
      {
        title: 'Deployed like a real service',
        text: 'Runs on Ubuntu behind nginx as a systemd service, with a deploy script and background schedulers.',
      },
    ],
    hard: {
      title: 'Turning messy meeting notes into a clean task list',
      text: 'One model asked for "the tasks" returns a different list every time. Three narrow extractor agents each look for one kind of work, and a governor pass consolidates their output, drops near-duplicates by text similarity and caps the number of tasks.',
    },
    results: [
      { big: '~18,000', text: 'lines across backend and frontend' },
      { big: '10', text: 'API routers' },
      { big: '3 + 1', text: 'extractor agents and a governor' },
      { big: 'Deployed', text: 'for the internal team on Ubuntu behind nginx and systemd' },
    ],
    stack: ['FastAPI', 'React', 'Vite', 'Supabase', 'WebRTC', 'OpenAI GPT-4o', 'nginx'],
  },
];

export const projectGroups = ['Employer work', 'Personal'] as const;

export const otherWork: {
  name: string;
  note: string;
  group: (typeof projectGroups)[number];
  what: string;
  stack: string;
}[] = [
  {
    name: 'AI voice and chat receptionist',
    note: 'Schmoozzer',
    group: 'Employer work',
    what: 'Answers calls and chat, qualifies leads and books appointments.',
    stack: 'Twilio, ElevenLabs, OpenAI, n8n',
  },
  {
    name: 'Assurance engine deployment',
    note: 'Digital Nexa',
    group: 'Employer work',
    what: 'Runs a document-assurance engine on a VPS: a token-gated HTTP wrapper, a retention job with a hash-chained deletion ledger, and a signed-in web UI.',
    stack: 'Python, Next.js, Auth.js, systemd',
  },
  {
    name: 'Axon Bridge',
    note: 'Schmoozzer · prototype',
    group: 'Employer work',
    what: 'Console that runs n8n workflows, diagnoses failures with an LLM and applies gated fixes.',
    stack: 'FastAPI, React, Selenium',
  },
  {
    name: 'NOVA',
    note: 'Schmoozzer · prototype',
    group: 'Employer work',
    what: 'Chrome sidecar for n8n engineers that captures editor errors and their fixes into a knowledge base, and answers from it.',
    stack: 'Chrome MV3, Supabase, OpenAI, n8n',
  },
  {
    name: 'Rubber Band bot',
    note: 'Strategy prototype',
    group: 'Employer work',
    what: 'Binance Futures bot with a staged martingale strategy, order-fill webhooks and backtests. Ran at small size.',
    stack: 'Python, FastAPI, WebSocket, n8n',
  },
  {
    name: 'openkvm',
    note: 'Work in progress',
    group: 'Personal',
    what: 'Keyboard and mouse sharing between Windows and macOS with an encrypted wire protocol.',
    stack: 'Rust',
  },
  {
    name: 'Vault',
    note: 'Personal tool',
    group: 'Personal',
    what: 'Zero-knowledge password manager: an encrypted vault, 2FA codes, autofill and encrypted sync across browser profiles.',
    stack: 'Chrome MV3, WebCrypto, Supabase',
  },
  {
    name: 'SnipPath',
    note: 'Personal tool',
    group: 'Personal',
    what: 'Windows utility that turns a screenshot into a file path on the clipboard.',
    stack: 'Python, PySide6',
  },
  {
    name: 'Video pipeline',
    note: 'Personal tool',
    group: 'Personal',
    what: 'Browser extension and local pipeline that assembles narrated, captioned videos from a script.',
    stack: 'Chrome MV3, Python, ffmpeg, n8n',
  },
];

export const experience = [
  { when: 'May to Jul 2025', company: 'CodAgentic', role: 'AI Intern' },
  { when: 'Jul to Sep 2025', company: 'EnlightSystems', role: 'AI Intern' },
  { when: 'Sep 2025 to Mar 2026', company: 'Schmoozzer', role: 'AI Engineer · Remote' },
  { when: 'Mar 2026 to present', company: 'Digital Nexa', role: 'AI Engineer · Remote (Dubai)', current: true },
];

export const education = {
  when: 'Education · 2021 to 2025',
  degree: 'B.Sc. Computer Science',
  school: 'Arid Agriculture University, Rawalpindi',
};

// Each tool lists the work it was used on, so the stack is a record and not a wish list.
// `icon` is a Simple Icons export name; leave it out when the set has no mark for the tool.
export const stack: { group: string; note: string; tools: { name: string; icon?: string; usedIn: string }[] }[] = [
  {
    group: 'AI',
    note: 'Agents, model APIs and the plumbing between them',
    tools: [
      { name: 'Claude Agent SDK', icon: 'siClaude', usedIn: 'Relay' },
      { name: 'Claude API', icon: 'siAnthropic', usedIn: 'Convo AI' },
      { name: 'OpenAI API', icon: 'openai', usedIn: 'Convo AI, Ops Hub' },
      { name: 'Gemini', icon: 'siGooglegemini', usedIn: 'Axon Bridge, lead outreach pipeline' },
      { name: 'Local LLMs (Ollama)', icon: 'siOllama', usedIn: 'Video pipeline' },
      { name: 'MCP servers', icon: 'siModelcontextprotocol', usedIn: 'Relay, Momentum, Convo AI' },
      { name: 'LLM pipelines', usedIn: 'Convo AI' },
      { name: 'Voice agents', icon: 'siElevenlabs', usedIn: 'AI receptionist' },
    ],
  },
  {
    group: 'Backend',
    note: 'APIs, data and background jobs',
    tools: [
      { name: 'TypeScript', icon: 'siTypescript', usedIn: 'Relay, Momentum, NEXA EOS' },
      { name: 'Python', icon: 'siPython', usedIn: 'Convo AI, Ops Hub' },
      { name: 'Node.js', icon: 'siNodedotjs', usedIn: 'Relay, Momentum' },
      { name: 'Fastify', icon: 'siFastify', usedIn: 'Momentum' },
      { name: 'FastAPI', icon: 'siFastapi', usedIn: 'Convo AI, Ops Hub' },
      { name: 'PostgreSQL', icon: 'siPostgresql', usedIn: 'Momentum, Convo AI, NEXA EOS' },
      { name: 'Supabase', icon: 'siSupabase', usedIn: 'Momentum, Ops Handbook, Ops Hub' },
    ],
  },
  {
    group: 'Frontend',
    note: 'Interfaces people use every day',
    tools: [
      { name: 'React', icon: 'siReact', usedIn: 'Convo AI, Ops Hub' },
      { name: 'Next.js', icon: 'siNextdotjs', usedIn: 'Momentum, NEXA EOS, Ops Handbook' },
      { name: 'Tailwind CSS', icon: 'siTailwindcss', usedIn: 'NEXA EOS, Ops Handbook' },
    ],
  },
  {
    group: 'Automation and infra',
    note: 'Workflows, browser automation and hosting',
    tools: [
      { name: 'n8n', icon: 'siN8n', usedIn: 'AI receptionist, NOVA' },
      { name: 'Playwright', icon: 'playwright', usedIn: 'Relay, NEXA EOS' },
      { name: 'Selenium', icon: 'siSelenium', usedIn: 'Axon Bridge' },
      { name: 'Docker', icon: 'siDocker', usedIn: 'Relay' },
      { name: 'Render', icon: 'siRender', usedIn: 'Momentum, Convo AI, Relay' },
      { name: 'Vercel', icon: 'siVercel', usedIn: 'NEXA EOS, Ops Handbook' },
      { name: 'GitHub Actions', icon: 'siGithubactions', usedIn: 'Convo AI, Relay' },
    ],
  },
];
