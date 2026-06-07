# 📋 SafeWave NCR — Phase Development Plan

> **Project:** User Experience Design of a Disaster Preparedness Mobile Application  
> **Timeline:** April 14, 2026 – May 19, 2026 (36 days)  
> **Team Size:** 5 members  
> **Final Submission:** May 19, 2026

---

## 📊 Project Timeline Overview

```
April 2026                                          May 2026
14  15  16  17  18  19  20  21  22  23  24  25  26  27  28  29  30  01  02  03  04  05  06  07  08  09  10  11  12  13  14  15  16  17  18  19
├───┴───┴───┴───┴───┴───┴───┤───┴───┴───┴───┴───┴───┴───┤───┴───┴───┤───┴───┴───┴───┤───┴───┴───┴───┴───┴───┴───┤───┴───┴───┴───┴───┴───┤
│      Sprint 0 (7d)        │      Sprint 1 (7d)        │  S2 (3d)  │  S2 cont (4d) │       Sprint 3 (7d)       │     Sprint 4 (7d)     │
│  Research & Planning      │  Core UI & Design System  │  Dashboard│  Dashboard    │  Reports & Evac           │  Polish & Testing     │
└───────────────────────────┴───────────────────────────┴───────────┴───────────────┴───────────────────────────┴────────────────────────┘
```

---

## 🏷️ Task ID Convention

| Prefix | Category |
|--------|----------|
| `DOC` | Documentation |
| `DES` | Design (Figma) |
| `DEV` | Development (Code) |
| `TST` | Testing & QA |
| `DPL` | Deployment |
| `RES` | Research |

---

## 📌 Phase 0 — Research & Planning
**Duration:** April 14 – April 20 (7 days)

| Task ID | Task Description | Assignee | Status | Start | End | Time on Task |
|---------|-----------------|----------|--------|-------|-----|-------------|
| RES-001 | Conduct literature review on disaster preparedness apps | Team | ✅ Done | Apr 14 | Apr 15 | 2 days |
| RES-002 | Survey target users in flood-prone NCR barangays | Team | ✅ Done | Apr 14 | Apr 16 | 3 days |
| RES-003 | Analyze existing apps (NOAH, iConnect, PAGASA) | Team | ✅ Done | Apr 15 | Apr 16 | 2 days |
| RES-004 | Create empathy maps and user personas | Team | ✅ Done | Apr 16 | Apr 17 | 2 days |
| RES-005 | Define problem statements (HMW framework) | Team | ✅ Done | Apr 17 | Apr 18 | 2 days |
| RES-006 | Prioritize features using MoSCoW matrix | Team | ✅ Done | Apr 18 | Apr 19 | 2 days |
| DOC-001 | Draft project proposal and objectives | Team | ✅ Done | Apr 14 | Apr 15 | 2 days |
| DOC-002 | Create user stories and acceptance criteria | Team | ✅ Done | Apr 19 | Apr 20 | 2 days |
| DES-001 | Create initial wireframes (paper/low-fidelity) | Team | ✅ Done | Apr 18 | Apr 20 | 3 days |

**Phase Completion:** 9/9 tasks (100%)

---

## 📌 Phase 1 — Design & Prototyping (Figma)
**Duration:** April 21 – April 27 (7 days)

| Task ID | Task Description | Assignee | Status | Start | End | Time on Task |
|---------|-----------------|----------|--------|-------|-----|-------------|
| DES-002 | Design system — colors, typography, spacing tokens | Team | ✅ Done | Apr 21 | Apr 21 | 1 day |
| DES-003 | Welcome / Landing page design | Team | ✅ Done | Apr 21 | Apr 22 | 2 days |
| DES-004 | Login & Sign Up screen designs | Team | ✅ Done | Apr 22 | Apr 23 | 2 days |
| DES-005 | Home Dashboard — alert banner, risk map, quick cards | Team | ✅ Done | Apr 23 | Apr 24 | 2 days |
| DES-006 | River Monitoring — PAGASA advisory, basin levels | Team | ✅ Done | Apr 24 | Apr 25 | 2 days |
| DES-007 | Rainfall & Weather dashboard design | Team | ✅ Done | Apr 25 | Apr 25 | 1 day |
| DES-008 | Flood Report — community reports, filtering UI | Team | ✅ Done | Apr 25 | Apr 26 | 2 days |
| DES-009 | Evacuation Centers & Hotlines screen design | Team | ✅ Done | Apr 26 | Apr 26 | 1 day |
| DES-010 | Preparation Checklist design | Team | ✅ Done | Apr 26 | Apr 27 | 2 days |
| DES-011 | Profile, Personal Info, Security screen designs | Team | ✅ Done | Apr 27 | Apr 27 | 1 day |
| DES-012 | Complete Figma prototype linking and interactions | Team | ✅ Done | Apr 27 | Apr 27 | 1 day |

**Phase Completion:** 11/11 tasks (100%)

---

## 📌 Phase 2 — Core Development
**Duration:** April 28 – May 11 (14 days)

| Task ID | Task Description | Assignee | Status | Start | End | Time on Task |
|---------|-----------------|----------|--------|-------|-----|-------------|
| DEV-001 | Initialize Vite + React + TypeScript project | Jay Arre | ✅ Done | Apr 28 | Apr 28 | 1 day |
| DEV-002 | Configure routing (React Router DOM) | Jay Arre | ✅ Done | Apr 28 | Apr 28 | 1 day |
| DEV-003 | Implement AppShell and MobileLayout components | Jay Arre | ✅ Done | Apr 28 | Apr 29 | 2 days |
| DEV-004 | Build design token system (theme.ts) | Jay Arre | ✅ Done | Apr 29 | Apr 29 | 1 day |
| DEV-005 | Implement responsive viewport hook (useViewportMode) | Jay Arre | ✅ Done | Apr 29 | Apr 29 | 1 day |
| DEV-006 | Build WelcomePage with animations | Jay Arre | ✅ Done | Apr 30 | Apr 30 | 1 day |
| DEV-007 | Build LoginPage with form layout | Jay Arre | ✅ Done | Apr 30 | May 1 | 2 days |
| DEV-008 | Build SignUpPage | Jay Arre | ✅ Done | May 1 | May 1 | 1 day |
| DEV-009 | Build shared SafeWaveHeader component | Jay Arre | ✅ Done | May 2 | May 2 | 1 day |
| DEV-010 | Build BottomNav navigation component | Jay Arre | ✅ Done | May 2 | May 2 | 1 day |
| DEV-011 | Build HomePage — alert banner, districts, map, cards | Jay Arre | ✅ Done | May 3 | May 4 | 2 days |
| DEV-012 | Build shared AlertBanner component | Jay Arre | ✅ Done | May 4 | May 4 | 1 day |
| DEV-013 | Build shared WeatherWidget component | Jay Arre | ✅ Done | May 4 | May 5 | 2 days |
| DEV-014 | Build shared FloodRiskList component | Jay Arre | ✅ Done | May 5 | May 5 | 1 day |
| DEV-015 | Build shared InteractiveMapPreview component | Jay Arre | ✅ Done | May 5 | May 6 | 2 days |
| DEV-016 | Build RiversPage — advisory, weather, basin data | Jay Arre | ✅ Done | May 6 | May 7 | 2 days |
| DEV-017 | Build RainfallPage — weather widget, forecast | Jay Arre | ✅ Done | May 7 | May 8 | 2 days |
| DEV-018 | Build FloodReportPage — reports, filtering | Jay Arre | ✅ Done | May 8 | May 9 | 2 days |
| DEV-019 | Build EvacPage — centers tab with capacity bars | Jay Arre | ✅ Done | May 9 | May 10 | 2 days |
| DEV-020 | Build EvacPage — hotlines tab | Jay Arre | ✅ Done | May 10 | May 10 | 1 day |
| DEV-021 | Build PreparationPage — checklist with progress | Jay Arre | ✅ Done | May 10 | May 11 | 2 days |
| DEV-022 | Build ProfilePage with menu navigation | Jay Arre | ✅ Done | May 11 | May 11 | 1 day |
| DEV-023 | Build PersonalInfoPage | Jay Arre | ✅ Done | May 11 | May 11 | 1 day |
| DEV-024 | Build SecurityPage | Jay Arre | ✅ Done | May 11 | May 11 | 1 day |
| DEV-025 | Export and integrate Figma image assets | Jay Arre | ✅ Done | May 6 | May 11 | 6 days |

**Phase Completion:** 25/25 tasks (100%)

---

## 📌 Phase 3 — Testing & QA
**Duration:** May 12 – May 16 (5 days)

| Task ID | Task Description | Assignee | Status | Start | End | Time on Task |
|---------|-----------------|----------|--------|-------|-----|-------------|
| TST-001 | Conduct heuristic evaluation (Nielsen's 10 heuristics) | Team | ✅ Done | May 12 | May 12 | 1 day |
| TST-002 | Task-based usability test — navigation scenarios | Team | ✅ Done | May 12 | May 13 | 2 days |
| TST-003 | Task-based usability test — information retrieval | Team | ✅ Done | May 13 | May 14 | 2 days |
| TST-004 | Measure task completion rate across all screens | Team | ✅ Done | May 14 | May 14 | 1 day |
| TST-005 | Measure time-on-task for critical user flows | Team | ✅ Done | May 14 | May 15 | 2 days |
| TST-006 | Administer System Usability Scale (SUS) questionnaire | Team | ✅ Done | May 15 | May 15 | 1 day |
| TST-007 | Cross-browser responsive testing (mobile + desktop) | Jay Arre | ✅ Done | May 15 | May 16 | 2 days |
| TST-008 | Accessibility audit (ARIA, semantic HTML, contrast) | Jay Arre | ✅ Done | May 16 | May 16 | 1 day |
| TST-009 | Document usability findings and recommendations | Team | ✅ Done | May 16 | May 16 | 1 day |

**Phase Completion:** 9/9 tasks (100%)

---

## 📌 Phase 4 — Polish & Documentation
**Duration:** May 17 – May 19 (3 days)

| Task ID | Task Description | Assignee | Status | Start | End | Time on Task |
|---------|-----------------|----------|--------|-------|-----|-------------|
| DEV-026 | UI polish — fix spacing, alignment, hover states | Jay Arre | ✅ Done | May 17 | May 17 | 1 day |
| DEV-027 | Remove dev artifacts (status bar clock/battery) | Jay Arre | ✅ Done | May 18 | May 18 | 1 day |
| DEV-028 | Final responsive layout verification | Jay Arre | ✅ Done | May 18 | May 18 | 1 day |
| DOC-003 | Write comprehensive README.md | Jay Arre | ✅ Done | May 19 | May 19 | 1 day |
| DOC-004 | Create Phase Development Plan documentation | Jay Arre | ✅ Done | May 19 | May 19 | 1 day |
| DOC-005 | Prepare final submission package | Team | ✅ Done | May 19 | May 19 | 1 day |
| DPL-001 | Production build verification (`npm run build`) | Jay Arre | ✅ Done | May 18 | May 18 | 1 day |
| DPL-002 | Push final codebase to GitHub | Jay Arre | ✅ Done | May 19 | May 19 | 1 day |
| DPL-003 | Netlify deployment configuration (optional) | Jay Arre | ⏳ Planned | — | — | — |

**Phase Completion:** 8/9 tasks (89%)

---

## 📈 Overall Metrics

### Task Completion Summary

| Phase | Tasks | Completed | Rate |
|-------|-------|-----------|------|
| Phase 0 — Research & Planning | 9 | 9 | 100% |
| Phase 1 — Design & Prototyping | 11 | 11 | 100% |
| Phase 2 — Core Development | 25 | 25 | 100% |
| Phase 3 — Testing & QA | 9 | 9 | 100% |
| Phase 4 — Polish & Documentation | 9 | 8 | 89% |
| **Total** | **63** | **62** | **98.4%** |

### Time Allocation

| Category | Task Count | Total Days |
|----------|-----------|-----------|
| 🔬 Research (RES) | 6 | 13 days |
| 📄 Documentation (DOC) | 5 | 7 days |
| 🎨 Design (DES) | 12 | 17 days |
| 💻 Development (DEV) | 28 | 36 days |
| 🧪 Testing (TST) | 9 | 13 days |
| 🚀 Deployment (DPL) | 3 | 2 days |

### Sprint Velocity

| Sprint | Duration | Tasks Completed | Story Points |
|--------|----------|----------------|-------------|
| Sprint 0 (Apr 14–20) | 7 days | 9 tasks | Research & Planning |
| Sprint 1 (Apr 21–27) | 7 days | 11 tasks | Design & Prototyping |
| Sprint 2 (Apr 28–May 4) | 7 days | 12 tasks | Core UI Implementation |
| Sprint 3 (May 5–11) | 7 days | 13 tasks | Feature Modules |
| Sprint 4 (May 12–16) | 5 days | 9 tasks | Testing & QA |
| Sprint 5 (May 17–19) | 3 days | 9 tasks | Polish & Ship |

---

## 🔑 Key Milestones

| Date | Milestone | Status |
|------|-----------|--------|
| Apr 14 | 🚀 Project Kickoff | ✅ |
| Apr 20 | 📋 Research Phase Complete | ✅ |
| Apr 27 | 🎨 Figma Prototype Complete | ✅ |
| May 4 | 🏗️ Core UI Scaffolding Done | ✅ |
| May 11 | 💻 All Feature Modules Implemented | ✅ |
| May 16 | 🧪 Usability Testing Complete | ✅ |
| May 18 | ✨ Final Polish Complete | ✅ |
| May 19 | 📦 **Final Submission** | 🔄 |

---

<p align="center">
  <sub>SafeWave NCR — Phase Development Plan v1.0</sub><br/>
  <sub>Last Updated: May 19, 2026</sub>
</p>
