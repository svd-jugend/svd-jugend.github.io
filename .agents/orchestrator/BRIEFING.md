# BRIEFING — 2026-06-15T17:08:40+02:00

## Mission
Convert the static HTML/CSS website of SV Dettingen/Erms Jugend to a Vite + React + React Router website.

## 🔒 My Identity
- Archetype: teamwork_preview_orchestrator
- Roles: orchestrator, user_liaison, human_reporter, successor
- Working directory: c:\Users\timwi\Documents\Github\svd-jugend.github.io\.agents\orchestrator
- Original parent: main agent
- Original parent conversation ID: f057ca8b-98c9-41f3-bb45-34dc5b080a20

## 🔒 My Workflow
- **Pattern**: Project
- **Scope document**: c:\Users\timwi\Documents\Github\svd-jugend.github.io\PROJECT.md
1. **Decompose**: Decomposed into 5 milestones (Project setup & migration, routing & layout, components & content, custom features like Leaflet & reCAPTCHA, and final validation & build).
2. **Dispatch & Execute** (pick ONE):
   - **Delegate (sub-orchestrator)**: When an item is too large, spawn a sub-orchestrator for it.
3. **On failure** (in this order):
   - Retry: nudge stuck agent or re-send task
   - Replace: spawn fresh agent with partial progress
   - Skip: proceed without (only if non-critical)
   - Redistribute: split stuck agent's remaining work
   - Redesign: re-partition decomposition
   - Escalate: report to parent (sub-orchestrators only, last resort)
4. **Succession**: Succession at 16 spawns, write handoff.md, spawn successor.
- **Work items**:
  1. Decompose & Plan [in-progress]
  2. Project Setup & Legacy Backup [pending]
  3. Routing & Layout Structure [pending]
  4. Pages & Static Content Port [pending]
  5. Interactive Features Port (Leaflet, Form, reCAPTCHA) [pending]
  6. Final E2E Verification & Build [pending]
- **Current phase**: 1
- **Current focus**: Decompose & Plan

## 🔒 Key Constraints
- Never write, modify, or create source code files directly.
- Never run build/test commands yourself — require workers to do so.
- File-editing tools may only be used for metadata/state files (.md) in .agents/ folder.
- Never reuse a subagent after it has delivered its handoff — always spawn fresh.

## Current Parent
- Conversation ID: f057ca8b-98c9-41f3-bb45-34dc5b080a20
- Updated: not yet

## Key Decisions Made
- Chose Project pattern to orchestrate the conversion.

## Team Roster
| Agent | Type | Work Item | Status | Conv ID |
|-------|------|-----------|--------|---------|
| Explorer Setup 1 | teamwork_preview_explorer | Milestone 1 Analysis | completed | db2fa7ae-eec8-4ad2-817b-a8d3204037db |
| Explorer Setup 2 | teamwork_preview_explorer | Milestone 1 Analysis | completed | b75de4c3-c72b-4633-8804-1484246acd1b |
| Explorer Setup 3 | teamwork_preview_explorer | Milestone 1 Analysis | completed | de43ff05-f2af-4da4-95f5-13bcdfb4d584 |
| Setup Worker | teamwork_preview_worker | Milestone 1 Implementation | completed | a74f9a5c-68f5-49dd-8cff-99bf3162d8ac |
| App Developer | teamwork_preview_worker | Milestones 2, 3, 4 Implementation | completed | 9d14d312-4282-4b4e-9582-d10c4a9c3519 |
| Cleanup Worker | teamwork_preview_worker | Legacy HTML clean up | completed | d009ed9c-bf75-4264-be03-fb0191525854 |
| Reviewer 1 | teamwork_preview_reviewer | Code and functionality review | completed | 454dd61a-8b4f-42d5-94f4-bcffe01a096f |
| Reviewer 2 | teamwork_preview_reviewer | Code and functionality review | completed | e58c3706-6fdd-46e7-b2ef-7055002e4f1f |
| Browser Router Worker | teamwork_preview_worker | Switch to BrowserRouter | completed | c155805d-4dd3-40bf-bbb3-284a4d0f6c47 |
| Forensic Auditor | teamwork_preview_auditor | Forensic integrity verification | completed | e96bf892-949e-487b-b89e-08b1f1023170 |

## Succession Status
- Succession required: no
- Spawn count: 10 / 16
- Pending subagents: none
- Predecessor: none
- Successor: not yet spawned

## Active Timers
- Heartbeat cron: stopped (Milestone completed)
- Safety timer: none
- On succession: kill all timers before spawning successor
- On context truncation: run `manage_task(Action="list")` — re-create if missing

## Artifact Index
- c:\Users\timwi\Documents\Github\svd-jugend.github.io\PROJECT.md — Global project and architecture index
- c:\Users\timwi\Documents\Github\svd-jugend.github.io\.agents\orchestrator\plan.md — Detailed plan file requested by user
- c:\Users\timwi\Documents\Github\svd-jugend.github.io\.agents\orchestrator\progress.md — Progress log/heartbeat
- c:\Users\timwi\Documents\Github\svd-jugend.github.io\.agents\orchestrator\context.md — Context log
