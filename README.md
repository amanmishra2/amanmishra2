# Aman Mishra — GTM Engineer & Growth Systems Builder

I build AI-native go-to-market systems—spanning acquisition automation, Clay enrichment waterfalls, HubSpot scoring and routing, governed lifecycle content pipelines, and HIPAA-safe GTM knowledge operations—for **GTM Engineering, Growth/Lifecycle, Revenue Operations, and Analytics** teams.

**[Live Interactive Portfolio & Simulators →](https://amanmishra2.vercel.app)** *(zero-backend static site in [`docs/`](docs/index.html))*

---

## Verified Production Outcomes

| Metric | Production System | Context |
|---|---|---|
| **$200K+ ARR** | [Affiliate Profile Agent](https://github.com/amanmishra2/affiliate-profile-agent) | 500+ MOFU inquiries (10% conversion), 150+ qualified opportunities across 120 managed provider profiles; saved 20+ hrs/week |
| **-15 hrs response time** | [Lead Scoring & Routing](https://github.com/amanmishra2/lead-scoring-and-routing) | Average working-hour response cut via HubSpot scoring and routing (initial concept design in n8n, migrated to HubSpot) |
| **+34% MQL throughput** | [Lead Scoring & Routing](https://github.com/amanmishra2/lead-scoring-and-routing) | Clay + Claude Code enrichment waterfall with multi-source validation and HubSpot deduplication |
| **-96% research-to-publish** | [GTM Content Engine](https://github.com/amanmishra2/gtm-content-engine) | 4 hours → 5 minutes per first draft across 50+ newsletter issues; saved 20+ hrs/week and $700/mo freelance spend across 25,000 members |
| **-30% asset creation time** | [GTM Brain](https://github.com/amanmishra2/gtm-brain) | Unified Marketing, Sales, and CX around one PR-reviewed Context-as-Code repository |

---

## End-to-End AI-Native GTM Stack

Each public repository is a modular layer of one connected revenue architecture—from directory acquisition and enrichment through CRM routing, lifecycle retention, and shared GTM intelligence.

```mermaid
flowchart LR
    subgraph L1["1. Acquisition & Directory Ops"]
        A["affiliate-profile-agent<br/>120 directory profiles<br/>Weekly Gemini loop + human gate"]
    end

    subgraph L2["2. Enrichment, Scoring & Routing"]
        B["lead-scoring-and-routing<br/>Clay waterfall + HubSpot scoring<br/>30m / 60m Slack SLA escalations"]
    end

    subgraph L3["3. Lifecycle & Content Automation"]
        C["gtm-content-engine<br/>Competitive scrape + GEPA tuning<br/>QA-first claims gate -> HubSpot email"]
    end

    subgraph L4["4. GTM Intelligence & Shared Context"]
        D["gtm-brain<br/>Context-as-Code + GCP/DLP blueprint<br/>Briefs, call memory, P1 circuit breaker"]
    end

    A -->|"Affiliate patient leads<br/>(500+ MOFU inquiries)"| B
    B -->|"50K+ HubSpot CRM<br/>(25K members, ~8K outbound)"| C
    D -->|"Approved claims &<br/>product context"| C
    B -->|"Deal & activity signals"| D
    C -->|"Member engagement &<br/>retention bookings"| D
```

### System Map & Repository Directory

| Stack Layer | Repository | Architecture & Key Modules | Demo / Walkthrough | Verified Outcome |
|---|---|---|---|---|
| **1. Acquisition & Optimization** | [Affiliate Profile Agent](https://github.com/amanmishra2/affiliate-profile-agent) | Weekly loop, SQLite `schema.sql`, `design.py` paired clusters, `policy.py` safety gate | `python -m profile_agent demo` · 47 offline tests · `examples/sample_weekly_report.md` | **$200K+ ARR**, 500+ MOFU inquiries, 150+ qualified opps, 20+ hrs/wk saved |
| **2. Scoring, Enrichment & Routing** | [Lead Scoring & Routing](https://github.com/amanmishra2/lead-scoring-and-routing) | `hubspot/routing_rules_matrix.md`, `workflows/src/lead_logic.js`, `scoring/model_card.md`, `clay_enrichment_schema.json` | `pytest -q` (72 tests on exact n8n JS) · [Live Routing Simulator](https://amanmishra2.vercel.app) | **-15 working hrs** lead response, **+34%** MQL throughput, 30m/60m Slack SLA |
| **3. Lifecycle & Content Engine** | [GTM Content Engine](https://github.com/amanmishra2/gtm-content-engine) | `ARCHITECTURE.md`, `docs/CASE_STUDY.md`, `docs/HUBSPOT_HANDOFF.md`, GEPA `qa_first_metrics_sort_key` | `make demo` · `examples/` real GEPA runs · `outputs/newsletters/2026-05-patient/` | **-96%** research-to-publish, **50+** newsletter issues, **25K** members (15% open, 55% CTOR), **$700/mo** saved |
| **4. GTM Intelligence & Knowledge Ops** | [GTM Brain](https://github.com/amanmishra2/gtm-brain) | `docs/01-architecture.md`, `docs/02-b2b2c-patient-data-and-hipaa.md`, `docs/06-approval-gates-and-safety.md`, `context/` | `python3 -m demo.run_demo` · `unittest` CI suite · `examples/` Slack/HubSpot payloads | **-30%** asset creation time (production); **$0** incremental SaaS (v2 GCP blueprint) |

> **Transparency note:** Production systems ran inside private company CRM, Slack, and cloud environments. Each public repo is a sanitized, offline-runnable rebuild or reference blueprint using synthetic data—with production vs. reference differences documented explicitly in every README.

---

## Impact by Role Lens

- **GTM Engineering:** Built 100+ Python pipelines, prompt agents, and MCPs; built a prospecting pipeline sourcing 2K prospects/month that cut cost per lead 66% from $0.25; built a hiring-signal ETL tracker that generated 25 SQLs in 60 days; built HubSpot integrations with Twilio and Freshdesk.
- **Growth & Lifecycle:** Scaled paid acquisition on Google and Meta from $0 to $50K+/year while cutting CAC 25% (3x pipeline ROI, 1.25x revenue ROI); lifted MQL conversion 10 percentage points with an A/B-tested nurture journey; grew daily active users 400% and lifted trial-to-paid conversion 35% at SheetWhiz; lifted organic inbound ~20% via technical SEO fixes.
- **Revenue Operations:** Migrated CRM from Google Sheets to HubSpot (50K+ contacts: ~8K outbound, 25K members in retention); managed HubSpot multi-touch attribution reports alongside GA4 traffic and UTM-tagged event tracking; cut triage from 7 days to <48 hrs across 200 monthly requests at ServiceNow.
- **Analytics & Retention:** Built a flight-risk signal from sentiment and platform activity that raised retention 23% among contacted at-risk clients; built an Excel CLTV model on a 200,000-row (40M data point) dataset; automated weekly funnel analytics in Python, saving 3 hours/week.

---

## How I Build Production GTM Systems

1. **Human-gated autonomy:** Agents prepare reports, diffs, briefs, and drafts; humans approve live profile edits, newsletter sends, and outbound customer messages.
2. **Code-enforced boundaries, not prompt wishes:** Control-arm immutability (`policy.py`), claims-blocking QA gates (`qa_first_metrics_sort_key`), patient-data routing filters (`n8n_reads`), and fail-closed HIPAA DLP checks are enforced in deterministic code and verified in CI.
3. **Safe rollout discipline:** Prototype and prove logic off-production (such as designing lead routing as an initial concept in n8n before migrating to HubSpot workflows), persist state at every stage, and support clean rollbacks.

---

## Production Stack

| Domain | Tools |
|---|---|
| **AI & Agents** | Claude / Claude Code · Gemini API · Vertex AI · GEPA · MCPs · Prompt Evals |
| **CRM, Enrichment & Routing** | HubSpot · Clay · n8n · Instantly · Apollo · Zapier · Make · Slack · Twilio · Freshdesk |
| **Engineering & Data** | Python · Playwright · Pydantic · SQL · PostgreSQL · BigQuery · SQLite · GitHub Actions |
| **Analytics & Attribution** | GA4 · Mixpanel · Looker Studio · Power BI · Excel · Google / Meta / LinkedIn Ads |
