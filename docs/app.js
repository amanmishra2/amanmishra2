/* ==========================================================================
   Aman Mishra — Interactive GTM Portfolio & Client-Side Simulators
   Zero external dependencies; runs offline and on GitHub Pages.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CASE STUDY DATA + CLICKABLE SVG ARCHITECTURE DIAGRAMS
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = [
    {
      id: 'case-affiliate',
      layer: 'Layer 01 · Acquisition & Directory Ops',
      repoName: 'affiliate-profile-agent',
      title: 'Affiliate Profile Agent: Human-Gated Weekly Experiment Loop',
      roles: ['gtm', 'growth', 'analytics'],
      repoUrl: 'https://github.com/amanmishra2/affiliate-profile-agent',
      badge: 'Offline Python Rebuild · 47 pytest tests',
      summary:
        'Weekly optimization loop managing 120 therapist profiles on a major online directory. Reads live profiles and dashboard counters, draws paired-cluster test arms, uses Gemini with enforced JSON schemas to propose edits, and gates every live write behind human approval with read-back and rollback.',
      metrics: [
        { val: '$200K+ ARR', label: 'Channel gross client session payments (2025-10 to 2026-11)' },
        { val: '500+ MOFU', label: 'Mid-funnel inquiries (10% conversion rate)' },
        { val: '150+ Opps', label: 'Qualified opportunities logged in HubSpot' },
        { val: '20+ hrs/wk', label: 'Operator hours saved on extraction & analysis' },
      ],
      demoCmd: 'python -m profile_agent demo',
      nodes: [
        {
          id: 'scrape',
          x: 16, y: 38, w: 122, h: 58,
          title: '1. Scrape & Lock',
          sub: 'Playwright + OS lock',
          gate: false,
          path: 'src/profile_agent/lock.py · playwright_runner.py',
          detail:
            'Acquires an exclusive OS file lock so overlapping runs exit cleanly (status 2). Parses directory "--" counters as 0 (fixing a production bug that hid 73% of inquiries) and checks markup selectors before any write.',
        },
        {
          id: 'design',
          x: 164, y: 38, w: 126, h: 58,
          title: '2. Paired Clusters',
          sub: 'Seeded arm draw',
          gate: false,
          path: 'src/profile_agent/design.py · analyzer.py',
          detail:
            'Clusters profiles by metro and primary specialty, pairs by trailing 4-week inquiries, and assigns test vs. control with a stored seed. Enforces a 1-week washout + 4-week test window with difference-in-differences and sign-flip p-values.',
        },
        {
          id: 'gemini',
          x: 316, y: 38, w: 124, h: 58,
          title: '3. Gemini Propose',
          sub: 'Pydantic JSON schema',
          gate: false,
          path: 'src/profile_agent/models.py · prompts/propose_edits.md',
          detail:
            'Calls Gemini 2.5 Flash with enforced JSON schema and Pydantic validation (1 automatic retry on schema failure) to propose targeted copy edits for test-arm profiles only.',
        },
        {
          id: 'policy',
          x: 466, y: 38, w: 126, h: 58,
          title: '4. Policy + Human',
          sub: 'Hard gate before write',
          gate: true,
          path: 'src/profile_agent/policy.py · approval_cli.py',
          detail:
            'Code-enforced control-arm immutability (never prompt-only), verified specialties only, no links/emails/phones in bios, and per-edit human approve/rewrite/reject with reviewer timestamp logging.',
        },
        {
          id: 'apply',
          x: 618, y: 38, w: 126, h: 58,
          title: '5. Apply & Rollback',
          sub: 'Read-back + SQLite',
          gate: false,
          path: 'src/profile_agent/weekly.py · attribution.py',
          detail:
            'Snapshots live profile values before typing, skips externally edited profiles, verifies every write via fresh-load read-back, supports rollback <run_id>, and links email leads to profile and test arm in SQLite.',
        },
      ],
    },
    {
      id: 'case-routing',
      layer: 'Layer 02 · Enrichment, Scoring & Routing',
      repoName: 'lead-scoring-and-routing',
      title: 'Lead Scoring, Clay Waterfall & Business-Hours Slack SLA Routing',
      roles: ['gtm', 'revops', 'analytics'],
      repoUrl: 'https://github.com/amanmishra2/lead-scoring-and-routing',
      badge: 'Reference n8n Build · 72 pytest tests',
      summary:
        'Migrated CRM from Google Sheets to HubSpot, then built statistical lead scoring, Clay + Claude Code enrichment with HubSpot deduplication, multi-type routing, and 30m/60m business-hour Slack escalations. Initial concept design was done in n8n and then migrated to HubSpot workflows once proven so production was not affected during testing.',
      metrics: [
        { val: '-15 hrs', label: 'Average working-hour lead response time cut' },
        { val: '+34% MQLs', label: 'MQL throughput lift via Clay + Claude Code waterfall' },
        { val: '30m / 60m', label: 'Business-hour Slack reminder & backstop escalation' },
        { val: '72 Tests', label: 'Pytest suite executing exact n8n JS routing logic' },
      ],
      demoCmd: 'python3 -m pytest -q',
      nodes: [
        {
          id: 'ingest',
          x: 16, y: 38, w: 124, h: 58,
          title: '1. HubSpot Lead',
          sub: '3 lead types + score',
          gate: false,
          path: 'hubspot/properties_schema.json · scoring/model_card.md',
          detail:
            'Ingests Therapist, Patient, and Group Practice leads in HubSpot. Predictive likelihood-to-close score orders each rep queue; repo also ships an open logistic-regression benchmark + monthly PSI drift checker.',
        },
        {
          id: 'clay',
          x: 166, y: 38, w: 128, h: 58,
          title: '2. Clay Waterfall',
          sub: 'Zero-patient boundary',
          gate: true,
          path: 'workflows/clay_enrichment_schema.json',
          detail:
            'Multi-source validation and HubSpot deduplication for therapists and group practices (up to 10-minute wait). Strict privacy boundary: patient leads never go to Clay.',
        },
        {
          id: 'decide',
          x: 320, y: 38, w: 126, h: 58,
          title: '3. Pure decide()',
          sub: '8 rules + rep hash',
          gate: false,
          path: 'workflows/src/lead_logic.js · hubspot/routing_rules_matrix.md',
          detail:
            'Idempotent pure function evaluating 8 top-to-bottom rules. Deterministic record-ID hashing assigns the same rep on duplicate webhooks; forward-only SLA stage (new -> alerted -> reminded -> escalated -> contacted).',
        },
        {
          id: 'slack',
          x: 472, y: 38, w: 124, h: 58,
          title: '4. Zero-PII Slack',
          sub: 'Link + type + score',
          gate: true,
          path: 'slack/ · n8n_reads allowlist',
          detail:
            'Reads only allowlisted non-PII HubSpot properties (never name, email, phone, or free text). Disables link unfurling and maps unknown enums to "Other" so raw text never leaks to Slack.',
        },
        {
          id: 'sla',
          x: 622, y: 38, w: 122, h: 58,
          title: '5. 30m/60m SLA',
          sub: 'Business-hr clock',
          gate: false,
          path: 'workflows/src/lead_logic.js (businessMinutesBetween)',
          detail:
            'Clock runs Mon–Fri 09:00–17:00 minus holidays (DST-aware via Intl). Reminds rep at 30 business minutes and calls in a backstop rep at 60 minutes while preserving original rep ownership.',
        },
      ],
    },
    {
      id: 'case-content',
      layer: 'Layer 03 · Lifecycle & Content Automation',
      repoName: 'gtm-content-engine',
      title: 'GTM Content Engine: Competitive Research, GEPA Tuning & Member Newsletters',
      roles: ['gtm', 'growth'],
      repoUrl: 'https://github.com/amanmishra2/gtm-content-engine',
      badge: 'Full Pipeline · Offline Evals & CI',
      summary:
        'Solo-built competitive research and governed drafting pipeline. When Google cracked down on mass-produced AI SEO a week before launch, I pivoted the finished engine to owned member newsletters—cutting research-to-publish time 96% across 50+ published issues for 25,000 members.',
      metrics: [
        { val: '-96% time', label: '4 hrs -> 5 min first draft across 50+ newsletter issues' },
        { val: '25K members', label: '15% open rate, 55% CTOR, 20% click-to-book, 50% paid' },
        { val: '$700 / mo', label: 'Freelance writing spend removed immediately' },
        { val: '20+ hrs/wk', label: 'Operator hours saved across research & drafting' },
      ],
      demoCmd: 'make demo',
      nodes: [
        {
          id: 'scrape-c',
          x: 16, y: 38, w: 124, h: 58,
          title: '1. Competitor Crawl',
          sub: 'BS4 + trafilatura',
          gate: false,
          path: 'src/scraping/ · src/analysis/',
          detail:
            'Discovers sitemaps and blogs, extracts clean article text with scrape-health reports, and uses Gemini to classify topics and rank gaps by competitor coverage, strategic fit, and trend.',
        },
        {
          id: 'brief',
          x: 166, y: 38, w: 124, h: 58,
          title: '2. Evidence Packet',
          sub: 'Approved claims only',
          gate: false,
          path: 'src/drafting/ · src/evidence/',
          detail:
            'Locks reader stage, archetype, required modules (TOC, FAQ, sources, CTA), crisis flags, and approved brand claims (optionally exported from GTM Brain).',
        },
        {
          id: 'draft',
          x: 316, y: 38, w: 124, h: 58,
          title: '3. 18-Field Draft',
          sub: 'Gemini + caching',
          gate: false,
          path: 'src/gemini/ · src/train/gepa_adapter.py',
          detail:
            'Generates drafts from a structured 18-field JSON config (tone, evidence_mode, structure_style, cta_style) rather than opaque raw prompt rewrites, persisted to disk and SQLite.',
        },
        {
          id: 'gepa',
          x: 466, y: 38, w: 126, h: 58,
          title: '4. QA-First GEPA',
          sub: 'Claims hard-block',
          gate: true,
          path: 'src/claims/ · src/train/train_candidate_selector.py',
          detail:
            'Hard claims gate blocks publish-readiness on any unapproved brand number, price, or workflow. GEPA prompt optimization uses qa_first_metrics_sort_key so no style gain can override an unsafe claim.',
        },
        {
          id: 'hubspot-mail',
          x: 618, y: 38, w: 126, h: 58,
          title: '5. Human + HubSpot',
          sub: 'Draft-only handoff',
          gate: true,
          path: 'src/delivery/ · docs/HUBSPOT_HANDOFF.md',
          detail:
            'Automation stops before send. Every issue undergoes human review for clinical accuracy, layout, and cited links before pushing as a HubSpot Email Marketing API draft.',
        },
      ],
    },
    {
      id: 'case-brain',
      layer: 'Layer 04 · GTM Intelligence & Shared Context',
      repoName: 'gtm-brain',
      title: 'GTM Brain v2: Context-as-Code & HIPAA-Safe Intelligence Blueprint',
      roles: ['gtm', 'revops', 'growth'],
      repoUrl: 'https://github.com/amanmishra2/gtm-brain',
      badge: 'Production Context Repo + Zero-Key Demo',
      summary:
        'Proposed and built a governed GTM context repository in production that unified Marketing, Sales, and CX and cut asset creation time 30%. Paired here with a sanitized v2 GCP reference blueprint (Cloud Run, BigQuery, fail-closed Cloud DLP, Vertex AI) running inside existing tools with $0 incremental SaaS.',
      metrics: [
        { val: '-30% time', label: 'Asset creation time cut in production' },
        { val: '$0 SaaS', label: 'Built on existing BAA-covered GCP stack (v2 blueprint)' },
        { val: '5 Workflows', label: 'Briefs, call memory, handoffs, P1 breaker, VoC pulse' },
        { val: 'Fail-Closed', label: 'Cloud DLP (18 Safe Harbor IDs) + >=5 k-anonymity' },
      ],
      demoCmd: 'python3 -m demo.run_demo',
      nodes: [
        {
          id: 'context',
          x: 16, y: 38, w: 124, h: 58,
          title: '1. Context-as-Code',
          sub: 'PR-reviewed truth',
          gate: true,
          path: 'context/ (company_and_icp, rules_and_claims, ...)',
          detail:
            'Four version-controlled files with named owners govern personas, claims, FAQs, and competitor battlecards across Marketing, Sales, and CX—eliminating conflicting Google Docs.',
        },
        {
          id: 'dlp',
          x: 166, y: 38, w: 126, h: 58,
          title: '2. Fail-Closed DLP',
          sub: '18 HIPAA Safe Harbor',
          gate: true,
          path: 'docs/02-b2b2c-patient-data-and-hipaa.md · demo/gates.py',
          detail:
            'Inbound scrub and outbound block via Cloud DLP API plus >=5 k-anonymity SQL views on BigQuery/PostgreSQL so clinical PHI never crosses into commercial GTM surfaces.',
        },
        {
          id: 'cloudrun',
          x: 318, y: 38, w: 124, h: 58,
          title: '3. Cloud Run Core',
          sub: 'FastAPI + Vertex AI',
          gate: false,
          path: 'docs/01-architecture.md · prompts/',
          detail:
            'Single stateless FastAPI service triggered by HubSpot, Freshdesk, and Twilio webhooks. Calls Claude on Vertex AI (zero data retention) with strict JSON output contracts.',
        },
        {
          id: 'breaker',
          x: 468, y: 38, w: 126, h: 58,
          title: '4. Circuit Breaker',
          sub: 'Auto-pause outreach',
          gate: true,
          path: 'demo/gates.py · docs/06-approval-gates-and-safety.md',
          detail:
            'On a P1 Freshdesk ticket or >=3 tickets in 24 hours, writes a yellow Private Note and flips gtm_pause_outreach = TRUE in HubSpot so sales sequences never fire during live incidents.',
        },
        {
          id: 'surfaces',
          x: 620, y: 38, w: 124, h: 58,
          title: '5. Zero-UI Surfaces',
          sub: 'Slack · HS · Gmail',
          gate: false,
          path: 'docs/04-system-outputs-and-templates.md · examples/',
          detail:
            'Delivers pre-call briefs to Slack/HubSpot, stages post-call Gmail drafts (human sends), pushes 1-click Closed-Won dossiers to Freshdesk, and posts weekly VoC PR diffs.',
        },
      ],
    },
  ];

  function renderArrow(x1, y1, x2, y2) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="1.6" marker-end="url(#arrow)" />`;
  }

  function renderCaseStudies() {
    const root = document.getElementById('case-studies-root');
    if (!root) return;

    root.innerHTML = CASE_STUDIES.map((cs) => {
      const arrows = cs.nodes
        .slice(0, -1)
        .map((n, idx) => {
          const next = cs.nodes[idx + 1];
          return renderArrow(n.x + n.w, n.y + n.h / 2, next.x - 4, next.y + next.h / 2);
        })
        .join('');

      const nodesSvg = cs.nodes
        .map((n, idx) => {
          const selected = idx === 0 ? 'selected' : '';
          const gateClass = n.gate ? 'gate' : '';
          const fill = n.gate ? '#fffbeb' : '#ffffff';
          const stroke = n.gate ? '#d97706' : '#cbd5e1';
          const titleFill = '#14181f';
          const subFill = n.gate ? '#b45309' : '#64748b';
          return `
            <g class="svg-node ${gateClass} ${selected}" data-case="${cs.id}" data-node="${n.id}" tabindex="0" role="button" aria-label="${n.title}">
              <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"></rect>
              <text x="${n.x + n.w / 2}" y="${n.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${titleFill}" font-family="-apple-system, BlinkMacSystemFont, sans-serif">${n.title}</text>
              <text x="${n.x + n.w / 2}" y="${n.y + 42}" text-anchor="middle" font-size="10" fill="${subFill}" font-family="ui-monospace, SFMono-Regular, monospace">${n.sub}</text>
            </g>
          `;
        })
        .join('');

      const first = cs.nodes[0];

      return `
        <article class="case-card" id="${cs.id}" data-roles="${cs.roles.join(',')}">
          <div class="case-top">
            <div>
              <div class="case-meta">
                <span class="pill pill-accent">${cs.layer}</span>
                <span class="pill">${cs.badge}</span>
              </div>
              <h3 class="case-title">${cs.title}</h3>
              <p class="case-summary">${cs.summary}</p>
            </div>
            <div class="case-links">
              <a class="btn btn-primary" href="${cs.repoUrl}" target="_blank" rel="noopener">Open Repo ↗</a>
            </div>
          </div>

          <div class="case-metrics">
            ${cs.metrics
              .map(
                (m) => `
              <div class="metric-cell">
                <strong>${m.val}</strong>
                <span>${m.label}</span>
              </div>`
              )
              .join('')}
          </div>

          <div class="case-diagram-wrap">
            <div class="diagram-bar">
              <span class="diagram-hint">Interactive Architecture · Click any node to inspect module &amp; safety gate (amber = human/code gate)</span>
            </div>
            <div class="svg-stage">
              <svg class="arch-svg" viewBox="0 0 760 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${cs.title} architecture diagram">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"></path>
                  </marker>
                </defs>
                ${arrows}
                ${nodesSvg}
              </svg>
            </div>
            <div class="node-inspector ${first.gate ? 'gate-mode' : ''}" id="inspector-${cs.id}">
              <div>
                <div class="inspector-title">${first.title} ${first.gate ? '· Safety / Human Gate' : ''}</div>
                <p class="inspector-body">${first.detail}</p>
              </div>
              <div class="inspector-path">${first.path}</div>
            </div>
          </div>

          <div class="case-footer">
            <span>Run offline verification locally (no API keys required):</span>
            <div class="cmd-chip">
              <code>${cs.demoCmd}</code>
              <button class="copy-btn" data-copy="${cs.demoCmd}">Copy</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach SVG node click / keyboard handlers
    root.querySelectorAll('.svg-node').forEach((nodeEl) => {
      const activate = () => {
        const caseId = nodeEl.getAttribute('data-case');
        const nodeId = nodeEl.getAttribute('data-node');
        const cs = CASE_STUDIES.find((c) => c.id === caseId);
        if (!cs) return;
        const node = cs.nodes.find((n) => n.id === nodeId);
        if (!node) return;

        const card = document.getElementById(caseId);
        card.querySelectorAll('.svg-node').forEach((el) => el.classList.remove('selected'));
        nodeEl.classList.add('selected');

        const insp = document.getElementById(`inspector-${caseId}`);
        insp.className = `node-inspector ${node.gate ? 'gate-mode' : ''}`;
        insp.innerHTML = `
          <div>
            <div class="inspector-title">${node.title}${node.gate ? ' · Safety / Human Gate' : ''}</div>
            <p class="inspector-body">${node.detail}</p>
          </div>
          <div class="inspector-path">${node.path}</div>
        `;
      };

      nodeEl.addEventListener('click', activate);
      nodeEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    // Copy command buttons
    root.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-copy');
        if (navigator.clipboard && cmd) {
          navigator.clipboard.writeText(cmd).then(() => {
            btn.textContent = 'Copied';
            setTimeout(() => {
              btn.textContent = 'Copy';
            }, 1400);
          });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. ROLE LENS FILTERING & STACK STAGE JUMP
     ------------------------------------------------------------------------ */
  function initRoleFilter() {
    const tabs = document.querySelectorAll('#stack-map .role-tab');
    const stages = document.querySelectorAll('.stack-stage');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const role = tab.getAttribute('data-role');
        tabs.forEach((t) => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });

        const cards = document.querySelectorAll('.case-card');
        stages.forEach((s) => {
          const roles = (s.getAttribute('data-roles') || '').split(',');
          const match = role === 'all' || roles.includes(role);
          s.classList.toggle('highlighted', role !== 'all' && match);
          s.classList.toggle('dimmed', !match);
        });

        cards.forEach((c) => {
          const roles = (c.getAttribute('data-roles') || '').split(',');
          const match = role === 'all' || roles.includes(role);
          c.classList.toggle('role-match', role !== 'all' && match);
          c.classList.toggle('role-dim', !match);
        });
      });
    });

    stages.forEach((stage) => {
      stage.addEventListener('click', () => {
        const targetId = stage.getAttribute('data-target');
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. SANDBOX SWITCHER
     ------------------------------------------------------------------------ */
  function initSandboxSwitcher() {
    const tabs = document.querySelectorAll('.sandbox-switcher .role-tab');
    const panels = document.querySelectorAll('.sandbox-panel');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-sandbox');
        tabs.forEach((t) => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        panels.forEach((p) => {
          p.classList.toggle('active', p.id === target);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. SANDBOX 1: LEAD SCORING, ROUTING & BUSINESS-HOURS SLA TESTER
        Direct client-side port of lead-scoring-and-routing/workflows/src/lead_logic.js
     ------------------------------------------------------------------------ */
  const ROUTING_SETTINGS = {
    therapist_multi_platform_min: 2,
    enrichment_wait_minutes: 10,
    sla_minutes: { reminder: 30, escalation: 60 },
    backstop_owner_id: 'rep_gp_01',
    backstop_fallback_owner_id: 'rep_lead_02',
    owners: {
      rep_th_01: { name: 'Maya Chen (Therapist AE)', slack: '@maya.c' },
      rep_th_02: { name: 'Devon Brooks (Therapist AE)', slack: '@devon.b' },
      rep_pt_01: { name: 'Priya Nair (Patient Care)', slack: '@priya.n' },
      rep_pt_02: { name: 'Jordan Lee (Patient Care)', slack: '@jordan.l' },
      rep_gp_01: { name: 'Alex Rivera (Group Practice / Primary Backstop)', slack: '@alex.r' },
      rep_lead_02: { name: 'Samira Patel (Secondary Backstop)', slack: '@samira.p' },
    },
    queues: {
      therapist_major_platform: { label: 'Therapist · Major Platform', owners: ['rep_th_01', 'rep_th_02'] },
      therapist_multi_platform: { label: 'Therapist · Multi-Platform (2+)', owners: ['rep_th_01', 'rep_th_02'] },
      therapist_few_platforms: { label: 'Therapist · Few / Unenriched', owners: ['rep_th_02'] },
      patient_partner: { label: 'Patient · Affiliate / Referral', owners: ['rep_pt_01', 'rep_pt_02'] },
      patient_paid: { label: 'Patient · Paid Acquisition', owners: ['rep_pt_01'] },
      patient_direct: { label: 'Patient · Direct / Organic', owners: ['rep_pt_02'] },
      group_practice: { label: 'Group Practice · Dedicated Rep', owners: ['rep_gp_01'] },
      triage: { label: 'Triage · Fallback Queue', owners: ['rep_lead_02'] },
    },
    tiers: {
      tier_1: { label: 'Very high', pct: 84 },
      tier_2: { label: 'High', pct: 62 },
      tier_3: { label: 'Medium', pct: 38 },
      tier_4: { label: 'Low', pct: 14 },
    },
    channels: {
      affiliate: 'Affiliate channel',
      referral: 'Referral',
      paid_ads: 'Paid ads',
      organic: 'Organic',
      website: 'Website',
      email: 'Email',
      word_of_mouth: 'Word of mouth',
      outbound_email: 'Outbound email',
    },
  };

  function hashPickOwner(queueKey, recordId) {
    const owners = ROUTING_SETTINGS.queues[queueKey].owners;
    let hash = 0;
    for (const ch of String(recordId || 'HS-00001')) {
      hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    }
    return owners[hash % owners.length];
  }

  function evaluateRoutingRule(type, channel, platformCount, onMajor) {
    if (type === 'therapist') {
      if (onMajor) return { rule: 'Rule #1', queue: 'therapist_major_platform', clayPolicy: 'Waits up to 10m for Clay' };
      if (platformCount >= 2) return { rule: 'Rule #2', queue: 'therapist_multi_platform', clayPolicy: 'Waits up to 10m for Clay' };
      return { rule: 'Rule #3', queue: 'therapist_few_platforms', clayPolicy: 'Waits up to 10m for Clay' };
    }
    if (type === 'patient') {
      if (channel === 'affiliate' || channel === 'referral') {
        return { rule: 'Rule #4', queue: 'patient_partner', clayPolicy: 'Never enters Clay (PHI boundary)' };
      }
      if (channel === 'paid_ads') {
        return { rule: 'Rule #5', queue: 'patient_paid', clayPolicy: 'Never enters Clay (PHI boundary)' };
      }
      return { rule: 'Rule #6', queue: 'patient_direct', clayPolicy: 'Never enters Clay (PHI boundary)' };
    }
    if (type === 'group_practice') {
      return { rule: 'Rule #7', queue: 'group_practice', clayPolicy: 'Waits up to 10m for Clay' };
    }
    return { rule: 'Rule #8', queue: 'triage', clayPolicy: 'Never waits (fallback)' };
  }

  function computeSlaTimestamps(arrivalKey) {
    if (arrivalKey === 'weekday') {
      return {
        alert: 'Tue 10:15 PT (Immediate)',
        remind: 'Tue 10:45 PT (+30 bus. min)',
        escalate: 'Tue 11:15 PT (+60 bus. min)',
      };
    }
    if (arrivalKey === 'eod') {
      return {
        alert: 'Fri 16:45 PT (Immediate)',
        remind: 'Mon 09:15 PT (15m Fri + 15m Mon)',
        escalate: 'Mon 09:45 PT (+60 bus. min)',
      };
    }
    return {
      alert: 'Sat 23:00 PT (Immediate)',
      remind: 'Mon 09:30 PT (Clock starts Mon 09:00)',
      escalate: 'Mon 10:00 PT (+60 bus. min)',
    };
  }

  function runRoutingSim() {
    const type = document.getElementById('sim-lead-type').value;
    const channel = document.getElementById('sim-channel').value;
    const recordId = document.getElementById('sim-record-id').value.trim() || 'HS-48219';
    const tierKey = document.getElementById('sim-tier').value;
    const platformCount = Number(document.getElementById('sim-platforms').value);
    const arrivalKey = document.getElementById('sim-arrival').value;
    const elapsed = Number(document.getElementById('sim-elapsed').value);
    const onMajor = document.getElementById('sim-major').checked;
    const clayDone = document.getElementById('sim-clay-done').checked;

    document.getElementById('sim-platforms-val').textContent = String(platformCount);
    document.getElementById('sim-elapsed-val').textContent = `${elapsed} min`;

    const isEnrichedType = type === 'therapist' || type === 'group_practice';
    const waitingForClay = isEnrichedType && !clayDone && elapsed < ROUTING_SETTINGS.enrichment_wait_minutes;

    const match = evaluateRoutingRule(type, channel, platformCount, onMajor);
    const ownerId = hashPickOwner(match.queue, recordId);
    const owner = ROUTING_SETTINGS.owners[ownerId];
    const backstopId =
      ownerId === ROUTING_SETTINGS.backstop_owner_id
        ? ROUTING_SETTINGS.backstop_fallback_owner_id
        : ROUTING_SETTINGS.backstop_owner_id;
    const backstop = ROUTING_SETTINGS.owners[backstopId];
    const slaTimes = computeSlaTimestamps(arrivalKey);
    const tier = ROUTING_SETTINGS.tiers[tierKey];

    let stage = 'alerted';
    let action = 'alert';
    let reason = 'New lead routed and alerted immediately';

    if (waitingForClay) {
      stage = 'new';
      action = 'wait';
      reason = `Waiting for Clay enrichment (${elapsed}/10 min elapsed; will route without Clay at 10m)`;
    } else if (elapsed >= 60) {
      stage = 'escalated';
      action = 'escalate';
      reason = `No outreach after ${elapsed} business minutes — ${backstop.name} called in as backstop; ${owner.name} retains ownership.`;
    } else if (elapsed >= 30) {
      stage = 'reminded';
      action = 'remind';
      reason = `No outreach after ${elapsed} business minutes — 30-minute Slack reminder sent to ${owner.name}.`;
    }

    // Decision badges
    const badgesEl = document.getElementById('sim-badges');
    const stageBadgeClass =
      stage === 'escalated' ? 'badge-danger' : stage === 'reminded' || action === 'wait' ? 'badge-warn' : '';
    badgesEl.innerHTML = `
      <span class="badge-lg">${match.rule}: ${ROUTING_SETTINGS.queues[match.queue].label}</span>
      <span class="badge-lg ${stageBadgeClass}">Action: ${action.toUpperCase()} (${stage})</span>
      <span class="badge-lg">${match.clayPolicy}</span>
    `;

    document.getElementById('sim-explanation').textContent = `${reason} Deterministic hash of ${recordId} assigns ${owner.name}.`;

    // SLA timeline
    document.getElementById('sim-sla-timeline').innerHTML = `
      <div class="sla-step ${stage === 'alerted' ? 'active-step' : ''}">
        <strong>1. Alert (0m)</strong>
        ${slaTimes.alert}
      </div>
      <div class="sla-step ${stage === 'reminded' ? 'active-step' : ''}">
        <strong>2. Reminder (30m)</strong>
        ${slaTimes.remind}
      </div>
      <div class="sla-step ${stage === 'escalated' ? 'escalated-step' : ''}">
        <strong>3. Escalation (60m)</strong>
        ${slaTimes.escalate}
      </div>
    `;

    // Zero-PII Slack Block Kit preview
    const slackEl = document.getElementById('sim-slack-preview');
    slackEl.className = `slack-card ${stage === 'escalated' ? 'escalated' : ''}`;
    if (waitingForClay) {
      slackEl.innerHTML = `
        <div class="slack-header"><span>No Slack message sent yet</span><span>Stage: new (wait)</span></div>
        <div style="color:var(--ink-muted);">Holding up to 10 minutes for Clay enrichment on <code>${recordId}</code>. Next 5-minute sweep will re-evaluate automatically.</div>
      `;
    } else {
      const headline =
        stage === 'escalated'
          ? `SLA Escalation (60m): ${backstop.slack} stepping in for ${owner.slack}`
          : stage === 'reminded'
          ? `30m SLA Reminder for ${owner.slack}`
          : `New ${type.replace('_', ' ')} lead assigned to ${owner.slack}`;

      const detailLabel = isEnrichedType ? 'Platforms (Clay)' : 'Privacy Guard';
      const detailVal = isEnrichedType
        ? clayDone
          ? `${platformCount} listed${onMajor ? ', incl. major platform' : ''}`
          : 'Not enriched (10m timeout)'
        : 'Patient lead — Clay skipped, zero PII in Slack';

      slackEl.innerHTML = `
        <div class="slack-header">
          <span>${headline}</span>
          <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-subtle);">unfurl_links: false</span>
        </div>
        <div class="slack-fields">
          <div><span>HubSpot Record</span><code>${recordId}</code> (link only)</div>
          <div><span>Queue</span>${ROUTING_SETTINGS.queues[match.queue].label}</div>
          <div><span>Entry Channel</span>${ROUTING_SETTINGS.channels[channel] || 'Other'}</div>
          <div><span>Predictive Score</span>${tier.label} (${tier.pct}% likely to close)</div>
          <div><span>${detailLabel}</span>${detailVal}</div>
          <div><span>Owner Retained</span>${owner.name}</div>
        </div>
      `;
    }

    // HubSpot patch payload
    const patch = waitingForClay
      ? { action: 'wait', hubspot_patch: null }
      : {
          record_id: recordId,
          action,
          hubspot_patch: {
            hubspot_owner_id: ownerId,
            lead_queue: match.queue,
            lead_sla_stage: stage,
            ...(stage === 'escalated' ? { escalation_backstop_id: backstopId } : {}),
          },
        };
    document.getElementById('sim-json-patch').textContent = JSON.stringify(patch, null, 2);
  }

  function initRoutingPresets() {
    const presets = {
      'sat-therapist': {
        type: 'therapist', channel: 'organic', id: 'HS-90412', tier: 'tier_1',
        platforms: 3, arrival: 'weekend', elapsed: 35, major: true, clayDone: true,
      },
      'aff-patient': {
        type: 'patient', channel: 'affiliate', id: 'HS-55108', tier: 'tier_1',
        platforms: 0, arrival: 'weekday', elapsed: 10, major: false, clayDone: false,
      },
      'gp-escalate': {
        type: 'group_practice', channel: 'outbound_email', id: 'HS-77301', tier: 'tier_2',
        platforms: 4, arrival: 'eod', elapsed: 65, major: true, clayDone: true,
      },
      'clay-wait': {
        type: 'therapist', channel: 'paid_ads', id: 'HS-61204', tier: 'tier_2',
        platforms: 1, arrival: 'weekday', elapsed: 5, major: false, clayDone: false,
      },
      'unknown-triage': {
        type: 'unknown', channel: 'website', id: 'HS-11029', tier: 'tier_4',
        platforms: 0, arrival: 'weekday', elapsed: 15, major: false, clayDone: false,
      },
    };

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.getAttribute('data-preset')];
        if (!p) return;
        document.getElementById('sim-lead-type').value = p.type;
        document.getElementById('sim-channel').value = p.channel;
        document.getElementById('sim-record-id').value = p.id;
        document.getElementById('sim-tier').value = p.tier;
        document.getElementById('sim-platforms').value = String(p.platforms);
        document.getElementById('sim-arrival').value = p.arrival;
        document.getElementById('sim-elapsed').value = String(p.elapsed);
        document.getElementById('sim-major').checked = p.major;
        document.getElementById('sim-clay-done').checked = p.clayDone;
        runRoutingSim();
      });
    });

    [
      'sim-lead-type', 'sim-channel', 'sim-record-id', 'sim-tier',
      'sim-platforms', 'sim-arrival', 'sim-elapsed', 'sim-major', 'sim-clay-done',
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', runRoutingSim);
        el.addEventListener('change', runRoutingSim);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. SANDBOX 2: SYNTHETIC GTM FUNNEL & CONTENT PIPELINE SIMULATOR
     ------------------------------------------------------------------------ */
  function runFunnelSim() {
    const members = Number(document.getElementById('f-members').value);
    const openRate = Number(document.getElementById('f-open').value);
    const ctor = Number(document.getElementById('f-ctor').value);
    const bookRate = Number(document.getElementById('f-book').value);
    const paidRate = Number(document.getElementById('f-paid').value);
    const issues = Number(document.getElementById('f-issues').value);
    const manualHrs = Number(document.getElementById('f-manual-hrs').value);
    const aiMins = Number(document.getElementById('f-ai-mins').value);

    document.getElementById('f-members-val').textContent = members.toLocaleString();
    document.getElementById('f-open-val').textContent = `${openRate}%`;
    document.getElementById('f-ctor-val').textContent = `${ctor}%`;
    document.getElementById('f-book-val').textContent = `${bookRate}%`;
    document.getElementById('f-paid-val').textContent = `${paidRate}%`;
    document.getElementById('f-issues-val').textContent = String(issues);
    document.getElementById('f-manual-hrs-val').textContent = `${manualHrs.toFixed(1)} hrs`;
    document.getElementById('f-ai-mins-val').textContent = `${aiMins} min`;

    const opens = Math.round(members * (openRate / 100));
    const clicks = Math.round(opens * (ctor / 100));
    const bookings = Math.round(clicks * (bookRate / 100));
    const paid = Math.round(bookings * (paidRate / 100));

    const aiHrs = aiMins / 60;
    const savedPerIssue = Math.max(0, manualHrs - aiHrs);
    const savedPerMonth = savedPerIssue * issues;
    const timeCutPct = manualHrs > 0 ? Math.round((savedPerIssue / manualHrs) * 100) : 0;

    document.getElementById('funnel-kpis').innerHTML = `
      <div class="sim-kpi">
        <strong>${bookings.toLocaleString()}</strong>
        <span>Simulated bookings / issue</span>
      </div>
      <div class="sim-kpi">
        <strong>${paid.toLocaleString()}</strong>
        <span>Simulated paid conversions / issue</span>
      </div>
      <div class="sim-kpi">
        <strong>${savedPerMonth.toFixed(1)} hrs/mo</strong>
        <span>Drafting hours reclaimed (${issues} issues/mo)</span>
      </div>
      <div class="sim-kpi">
        <strong>-${timeCutPct}%</strong>
        <span>First-draft time reduction (${manualHrs.toFixed(1)}h → ${aiMins}m)</span>
      </div>
    `;

    const maxVal = Math.max(1, members);
    const rows = [
      { label: 'Delivered', val: members, pct: 100 },
      { label: `Opened (${openRate}%)`, val: opens, pct: Math.max(4, (opens / maxVal) * 100) },
      { label: `Clicked (${ctor}% CTOR)`, val: clicks, pct: Math.max(3, (clicks / maxVal) * 100) },
      { label: `Booked (${bookRate}%)`, val: bookings, pct: Math.max(2, (bookings / maxVal) * 100) },
      { label: `Paid (${paidRate}%)`, val: paid, pct: Math.max(2, (paid / maxVal) * 100) },
    ];

    document.getElementById('funnel-bars').innerHTML = rows
      .map(
        (r) => `
      <div class="f-bar-row">
        <span>${r.label}</span>
        <div class="f-track"><div class="f-fill" style="width:${r.pct.toFixed(1)}%"></div></div>
        <strong style="text-align:right;font-family:var(--font-mono);">${r.val.toLocaleString()}</strong>
      </div>`
      )
      .join('');
  }

  function initFunnelSim() {
    ['f-members', 'f-open', 'f-ctor', 'f-book', 'f-paid', 'f-issues', 'f-manual-hrs', 'f-ai-mins'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', runFunnelSim);
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderCaseStudies();
    initRoleFilter();
    initSandboxSwitcher();
    initRoutingPresets();
    initFunnelSim();
    runRoutingSim();
    runFunnelSim();
  });
})();
