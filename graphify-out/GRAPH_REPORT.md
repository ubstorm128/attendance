# Graph Report - attendance  (2026-12-30)

## Corpus Check
- 75 files · ~85,407 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 30 file(s) not represented in the graph (top: .css 14, .log 13, (none) 3)

## Summary
- 812 nodes · 1072 edges · 79 communities (56 shown, 23 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `05c4aa34`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MockElement
- teacher/dashboard.js
- server.js
- student/dashboard.js
- profile.js
- attendance-admin/dashboard.js
- Design System: Cupertino Academic Command Center
- Handoff Report: Backend & Data Flow Dependencies for Teacher QR Code Generation
- Independent Review & Adversarial Quality Assessment Report
- 1. Observation
- Review & Adversarial Critique Report: Teacher QR Code Display Fix & CodeRabbit Review
- Handoff Report: Teacher QR Code Bug Fix & CodeRabbit Code Review
- loadCoordinatorData
- escapeHtml
- BRIEFING — 2026-11-09T17:54:40Z
- BRIEFING — 2026-11-09T17:50:00Z
- renderQr
- Handoff Report: Teacher Interface QR Code Display Bug Investigation
- Handoff Report: CodeRabbit Setup, Test Infrastructure, and Verification Harness
- BRIEFING — 2026-11-09T17:44:00Z
- BRIEFING — 2026-11-09T17:58:00Z
- Product
- initApp
- BRIEFING — 2026-11-09T17:59:30Z
- BRIEFING — 2026-11-09T17:50:00Z
- BRIEFING — 2026-11-09T17:53:30Z
- BRIEFING — 2026-11-09T17:52:00Z
- BRIEFING — 2026-11-09T17:50:00Z
- Handoff Report: Adversarial Lifecycle, Concurrency & CSS Stress Testing
- Handoff Report: Independent Post-Victory Audit
- Teacher Dashboard Design Brief
- login.js
- Dispatch Log
- Original User Request
- Challenger Handoff Report: Adversarial Stress Testing of Teacher QR Fix
- BRIEFING — 2026-11-09T17:35:00Z
- BRIEFING — 2026-11-09T17:38:00Z
- BRIEFING — 2026-11-09T17:35:00Z
- Teacher Dashboard Design Brief
- Orchestrator Handoff Report
- Acceptance Criteria
- Handoff Report: Teacher Interface QR Code Bug Fix & Code Review
- Student Mobile Experience Design Brief
- Scope: Fix Teacher QR Code Display & Automated Code Review
- register.js
- reset-password.js
- Progress Log
- 4. Conclusion
- renderRosterList
- GATE STATUS — Iteration 1
- callback.js
- handleRegister
- showRegistrationForm
- teamwork_auditor_1/DISPATCH.md
- teamwork_auditor_1/progress.md
- teamwork_challenger_1/progress.md
- teamwork_challenger_2/DISPATCH.md
- teamwork_challenger_2/progress.md
- teamwork_explorer_1/DISPATCH.md
- teamwork_explorer_2/DISPATCH.md
- teamwork_explorer_2/progress.md
- teamwork_explorer_3/DISPATCH.md
- teamwork_explorer_3/progress.md
- teamwork_reviewer_1/DISPATCH.md
- teamwork_reviewer_1/progress.md
- teamwork_reviewer_2/DISPATCH.md
- teamwork_reviewer_2/progress.md
- teamwork_worker_1/DISPATCH.md
- teamwork_worker_1/progress.md
- victory_auditor_1/DISPATCH.md
- victory_auditor_1/progress.md
- checkEmail
- saveSemester
- test_qr_verification.mjs
- stress_test.mjs
- MockClassList
- lifecycle_stress_test.mjs
- dependencies
- $

## God Nodes (most connected - your core abstractions)
1. `renderQr()` - 27 edges
2. `apiFetch()` - 17 edges
3. `server` - 17 edges
4. `MockElement` - 16 edges
5. `loadSubjects()` - 16 edges
6. `closeModal()` - 12 edges
7. `adminApiFetch()` - 11 edges
8. `esc()` - 11 edges
9. `BRIEFING — 2026-11-09T17:54:40Z` - 11 edges
10. `BRIEFING — 2026-11-09T17:50:00Z` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Attack Surface` --references--> `stopSessionTimer()`  [INFERRED]
  .agents/teamwork/teamwork_reviewer_2/BRIEFING.md → public/scripts/teacher/dashboard.js
- `2. Logic Chain` --references--> `renderQr()`  [INFERRED]
  .agents/teamwork/teamwork_auditor_1/handoff.md → public/scripts/teacher/dashboard.js
- `Key Decisions Made` --references--> `renderQr()`  [INFERRED]
  .agents/teamwork/teamwork_challenger_1/BRIEFING.md → public/scripts/teacher/dashboard.js
- `Mission` --references--> `renderQr()`  [INFERRED]
  .agents/teamwork/teamwork_challenger_1/BRIEFING.md → public/scripts/teacher/dashboard.js
- `2. Logic Chain` --references--> `renderQr()`  [INFERRED]
  .agents/teamwork/teamwork_challenger_1/handoff.md → public/scripts/teacher/dashboard.js

## Import Cycles
- None detected.

## Communities (79 total, 23 thin omitted)

### Community 0 - "MockElement"
Cohesion: 0.16
Nodes (5): createTestEnvironment(), getOrCreate(), FragileQRCode, MockElement, MockQRCode

### Community 1 - "teacher/dashboard.js"
Cohesion: 0.07
Nodes (57): 1.2 JavaScript Implementation, addRow(), apiFetch(), buildSemesterChoices(), closeModal(), closeProjectorModal(), closeSession(), confirmDelete() (+49 more)

### Community 2 - "server.js"
Cohesion: 0.07
Nodes (44): 4. Caveats, scripts, dev, start, test, bcryptjs, jsonwebtoken, pg (+36 more)

### Community 3 - "student/dashboard.js"
Cohesion: 0.04
Nodes (48): authView, chipAvatar, chipName, detectedSubjectText, detectedTeacherText, emailAuthView, emailInput, emailInputGroup (+40 more)

### Community 4 - "profile.js"
Cohesion: 0.05
Nodes (36): aboutEditBlock, aboutTextDisplay, aboutTextInput, avatarFileInput, cancelEditAbout(), chipAvatar, chipName, coordStudentsList (+28 more)

### Community 5 - "attendance-admin/dashboard.js"
Cohesion: 0.14
Nodes (27): addStudent(), addTeacher(), adminApiFetch(), adminDataStr, adminToken, changeAdminPassword(), escapeHtml(), filterStudents() (+19 more)

### Community 6 - "Design System: Cupertino Academic Command Center"
Cohesion: 0.10
Nodes (19): 1. System Vision & Philosophy, 2. Color System & Contrast Standards, 3. Typography & Hierarchy, 4. Layout & Spacing Principles, 5.1 Cupertino Segmented Pill Control (`.tabs`, `.segmented-control`), 5.2 Floating Label Form Fields (`.floating-field`, `.password-wrap`), 5.3 Frosted Glass Modal Dialogs (`.modal-overlay`, `.modal-dialog`), 5.4 Course Subject Cards (`.card` in Teacher Grid) (+11 more)

### Community 7 - "Handoff Report: Backend & Data Flow Dependencies for Teacher QR Code Generation"
Cohesion: 0.11
Nodes (18): 1.1 Backend Architecture & Database Schema, 1.2 QR Code Token Generation & Endpoints, 1.3 Client Consumption in `public/scripts/teacher/dashboard.js`, 1.4 The Root Cause of QR Display Failure, 1. Observation, 2. Logic Chain, 3. Schema & Interface Contract Compatibility Audit, 5. Conclusion (+10 more)

### Community 8 - "Independent Review & Adversarial Quality Assessment Report"
Cohesion: 0.12
Nodes (16): 1.1 Git Diff Inspection, 1.2 Syntax Validation, 1.3 Automated Test Suite Execution, 1.4 CodeRabbit CLI Verification, 1. Observation, 2. Logic Chain, 3.1 Integrity Checks (Anti-Cheating Audit), 3. Adversarial Stress-Testing & Integrity Checks (+8 more)

### Community 9 - "1. Observation"
Cohesion: 0.13
Nodes (14): 1.1 Scope & Working Tree State, 1.2 Inspection of Git Diffs, 1.3 Test Harness Modification Audit, 1.4 Independent Syntax Verification, 1.5 Independent Test Suite Execution, 1.6 CodeRabbit CLI State Verification, 1. Observation, 2. Logic Chain (+6 more)

### Community 10 - "Review & Adversarial Critique Report: Teacher QR Code Display Fix & CodeRabbit Review"
Cohesion: 0.15
Nodes (12): 1.1 Git Status and Diff, 1.2 Independent Test Suite Verification, 1.3 Node Syntax Verification, 1.4 CodeRabbit CLI Evaluation (ORIGINAL_REQUEST § R2), 1. Observation, 2. Logic Chain, 4. Caveats, 5. Conclusion & Verdict (+4 more)

### Community 11 - "Handoff Report: Teacher QR Code Bug Fix & CodeRabbit Code Review"
Cohesion: 0.15
Nodes (12): 1.1 Baseline Defect Reproduction, 1.2 Implemented Changes, 1.3 Post-Fix Verification Outputs, 1.4 CodeRabbit CLI Code Review Execution, 1. Observation, 2. Logic Chain, 3. Caveats, 4. Conclusion (+4 more)

### Community 12 - "loadCoordinatorData"
Cohesion: 0.24
Nodes (13): applyMonthFilter(), closeCoordRosterModal(), closeCoordSubjectModal(), closeCoordUploadModal(), coordinatorApiFetch(), deleteSubject(), loadCoordinatorData(), loadStudentAttendanceAndProfile() (+5 more)

### Community 13 - "escapeHtml"
Cohesion: 0.27
Nodes (13): clearAvatarFromServer(), escapeHtml(), getLocalAvatar(), handleAvatarFileSelected(), initPortal(), populateTeacherSelect(), removeAvatarPhoto(), renderAttendanceDashboard() (+5 more)

### Community 14 - "BRIEFING — 2026-11-09T17:54:40Z"
Cohesion: 0.17
Nodes (11): Active Timers, Artifact Index, BRIEFING — 2026-11-09T17:54:40Z, Current Parent, 🔒 Key Constraints, Key Decisions Made, Mission, 🔒 My Identity (+3 more)

### Community 15 - "BRIEFING — 2026-11-09T17:50:00Z"
Cohesion: 0.17
Nodes (11): Artifact Index, Attack Surface, Audit Progress, Audit Scope, BRIEFING — 2026-11-09T17:50:00Z, Current Parent, 🔒 Key Constraints, Key Decisions Made (+3 more)

### Community 16 - "renderQr"
Cohesion: 0.23
Nodes (10): 2026-11-09T17:45:49Z, 1.2 Adversarial Test Scenarios Designed, Progress — teamwork_explorer_1, 3.2 Adversarial Scenarios Tested, 3.1 Security / Injection Analysis (XSS), 3.2 Resource Leaks, Event Listeners, and Timers, 3.3 Backward Compatibility & Error Paths, 3. Adversarial Critique & Stress-Testing (+2 more)

### Community 17 - "Handoff Report: Teacher Interface QR Code Display Bug Investigation"
Cohesion: 0.17
Nodes (11): 1.1 Responsible Files and DOM Structure, 1.3 Stylesheet Rules, 1.4 Git Commit History, 1. Observation, 2. Logic Chain, 3. Caveats, 5.1 Verification Commands, 5.2 Verification Criteria (+3 more)

### Community 18 - "Handoff Report: CodeRabbit Setup, Test Infrastructure, and Verification Harness"
Cohesion: 0.17
Nodes (11): 1.1 Local CodeRabbit CLI Setup, 1.2 Test and Build Infrastructure, 1.3 Teacher QR Code Bug Observations, 1. Observation, 2. Logic Chain, 3. Caveats, 4. Conclusion, 5.1 Verification Commands for Worker & Reviewer (+3 more)

### Community 19 - "BRIEFING — 2026-11-09T17:44:00Z"
Cohesion: 0.17
Nodes (11): Artifact Index, BRIEFING — 2026-11-09T17:44:00Z, Change Tracker, Current Parent, 🔒 Key Constraints, Key Decisions Made, Loaded Skills, Mission (+3 more)

### Community 20 - "BRIEFING — 2026-11-09T17:58:00Z"
Cohesion: 0.17
Nodes (11): Artifact Index, Attack Surface, Audit Progress, Audit Scope, BRIEFING — 2026-11-09T17:58:00Z, Current Parent, 🔒 Key Constraints, Key Decisions Made (+3 more)

### Community 21 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 22 - "initApp"
Cohesion: 0.26
Nodes (12): checkUrlToken(), finishRegistration(), handleLogin(), handleSwitchProfile(), initApp(), processMarkAttendance(), renderProfileChip(), showReceipt() (+4 more)

### Community 23 - "BRIEFING — 2026-11-09T17:59:30Z"
Cohesion: 0.18
Nodes (10): Active Orchestrator, Artifact Index, BRIEFING — 2026-11-09T17:59:30Z, 🔒 Key Constraints, Mission, 🔒 My Identity, Project Status, Routing Decision (+2 more)

### Community 24 - "BRIEFING — 2026-11-09T17:50:00Z"
Cohesion: 0.18
Nodes (10): Artifact Index, Attack Surface, BRIEFING — 2026-11-09T17:50:00Z, Current Parent, 🔒 Key Constraints, Key Decisions Made, Loaded Skills, Mission (+2 more)

### Community 25 - "BRIEFING — 2026-11-09T17:53:30Z"
Cohesion: 0.18
Nodes (10): Artifact Index, Attack Surface, BRIEFING — 2026-11-09T17:53:30Z, Current Parent, 🔒 Key Constraints, Key Decisions Made, Loaded Skills, Mission (+2 more)

### Community 26 - "BRIEFING — 2026-11-09T17:52:00Z"
Cohesion: 0.18
Nodes (10): Artifact Index, Attack Surface, BRIEFING — 2026-11-09T17:52:00Z, Current Parent, 🔒 Key Constraints, Key Decisions Made, Mission, 🔒 My Identity (+2 more)

### Community 27 - "BRIEFING — 2026-11-09T17:50:00Z"
Cohesion: 0.18
Nodes (10): Artifact Index, Attack Surface, BRIEFING — 2026-11-09T17:50:00Z, Current Parent, 🔒 Key Constraints, Key Decisions Made, Mission, 🔒 My Identity (+2 more)

### Community 28 - "Handoff Report: Adversarial Lifecycle, Concurrency & CSS Stress Testing"
Cohesion: 0.20
Nodes (9): 1.1 Scope & Codebase Verification, 1.2 Adversarial Test Scenarios Designed, 1.3 Raw Test Execution Output, 1. Observation, 2. Logic Chain, 3. Caveats, 4. Conclusion, 5. Verification Method (+1 more)

### Community 29 - "Handoff Report: Independent Post-Victory Audit"
Cohesion: 0.20
Nodes (9): 1.1 Timeline & Provenance Audit (Phase A), 1.2 Integrity Forensics Audit (Phase B), 1.3 Independent Execution Audit (Phase C), 1. Observation, 2. Logic Chain, 3. Caveats, 4. Conclusion, 5. Verification Method (+1 more)

### Community 30 - "Teacher Dashboard Design Brief"
Cohesion: 0.20
Nodes (9): Constraints and Implementation Notes, Direction contract, Interaction and Layout, Job and Audience, Outcome and Proof, Scope and Boundaries, Selected Direction, States and Ranges (+1 more)

### Community 31 - "login.js"
Cohesion: 0.27
Nodes (6): currentRole, loginStaff(), loginStudent(), loginWithGoogle(), showMsg(), urlParams

### Community 32 - "Dispatch Log"
Cohesion: 0.22
Nodes (8): 2026-11-09T17:25:39Z, Acceptance Criteria, Code Review, Dispatch Log, QR Code Display and Generation, R1. Fix Teacher QR Code Display, R2. Code Review with CodeRabbit, Requirements

### Community 33 - "Original User Request"
Cohesion: 0.22
Nodes (8): Acceptance Criteria, Code Review, Initial Request — 2026-11-09T17:25:06Z, Original User Request, QR Code Display and Generation, R1. Fix Teacher QR Code Display, R2. Code Review with CodeRabbit, Requirements

### Community 34 - "Challenger Handoff Report: Adversarial Stress Testing of Teacher QR Fix"
Cohesion: 0.22
Nodes (8): 1.1 Scope and Code Under Test, 1.3 Raw Test Execution Output, 1. Observation, 2. Logic Chain, 3. Caveats, 4. Conclusion, 5. Verification Method, Challenger Handoff Report: Adversarial Stress Testing of Teacher QR Fix

### Community 35 - "BRIEFING — 2026-11-09T17:35:00Z"
Cohesion: 0.22
Nodes (8): Artifact Index, BRIEFING — 2026-11-09T17:35:00Z, Current Parent, Investigation State, 🔒 Key Constraints, Key Decisions Made, Mission, 🔒 My Identity

### Community 36 - "BRIEFING — 2026-11-09T17:38:00Z"
Cohesion: 0.22
Nodes (8): Artifact Index, BRIEFING — 2026-11-09T17:38:00Z, Current Parent, Investigation State, 🔒 Key Constraints, Key Decisions Made, Mission, 🔒 My Identity

### Community 37 - "BRIEFING — 2026-11-09T17:35:00Z"
Cohesion: 0.22
Nodes (8): Artifact Index, BRIEFING — 2026-11-09T17:35:00Z, Current Parent, Investigation State, 🔒 Key Constraints, Key Decisions Made, Mission, 🔒 My Identity

### Community 38 - "Teacher Dashboard Design Brief"
Cohesion: 0.22
Nodes (8): Constraints and Implementation Notes, Interaction and Layout, Job and Audience, Outcome and Proof, Scope and Boundaries, Selected Direction, States and Ranges, Teacher Dashboard Design Brief

### Community 39 - "Orchestrator Handoff Report"
Cohesion: 0.25
Nodes (7): 1. Milestone State, 2. Gate Verification Summary, 3. Active Subagents, 4. Pending Decisions, 5. Remaining Work, 6. Key Artifacts, Orchestrator Handoff Report

### Community 40 - "Acceptance Criteria"
Cohesion: 0.29
Nodes (6): Acceptance Criteria, Code Review, QR Code Display and Generation, R1. Fix Teacher QR Code Display, R2. Code Review with CodeRabbit, Requirements

### Community 41 - "Handoff Report: Teacher Interface QR Code Bug Fix & Code Review"
Cohesion: 0.29
Nodes (6): 1. Observation, 2. Logic Chain, 3. Caveats, 4. Conclusion, 5. Verification Method, Handoff Report: Teacher Interface QR Code Bug Fix & Code Review

### Community 42 - "Student Mobile Experience Design Brief"
Cohesion: 0.29
Nodes (6): Job and Audience, Outcome and Proof, Scope and Boundaries, Selected Direction, States and Ranges, Student Mobile Experience Design Brief

### Community 43 - "Scope: Fix Teacher QR Code Display & Automated Code Review"
Cohesion: 0.33
Nodes (5): Architecture & Background, Feature Inventory, Interface Contracts, Milestones, Scope: Fix Teacher QR Code Display & Automated Code Review

### Community 44 - "register.js"
Cohesion: 0.47
Nodes (3): registerStudent(), registerTeacher(), showMsg()

### Community 45 - "reset-password.js"
Cohesion: 0.60
Nodes (3): clearError(), showError(), submitReset()

### Community 46 - "Progress Log"
Cohesion: 0.50
Nodes (3): Current Status, Iteration Status, Progress Log

### Community 47 - "4. Conclusion"
Cohesion: 0.50
Nodes (4): 1. In `public/scripts/teacher/dashboard.js`:, 2. In `public/styles/shared/domain.css`:, 4. Conclusion, Proposed Fix Strategy

### Community 48 - "renderRosterList"
Cohesion: 0.50
Nodes (4): openElectiveRosterModal(), renderRosterList(), selectAllRoster(), updateRosterCount()

### Community 51 - "handleRegister"
Cohesion: 0.67
Nodes (3): clearError(), handleRegister(), showError()

### Community 52 - "showRegistrationForm"
Cohesion: 0.67
Nodes (3): loadSessionInfo(), showRegistrationForm(), verifyOtp()

### Community 73 - "test_qr_verification.mjs"
Cohesion: 0.17
Nodes (4): CSS_PATH, HTML_PATH, JS_PATH, ROOT_DIR

### Community 74 - "stress_test.mjs"
Cohesion: 0.25
Nodes (6): createMockEnvironment(), CSS_PATH, getRenderQrFunctionCode(), HTML_PATH, JS_PATH, ROOT_DIR

### Community 76 - "lifecycle_stress_test.mjs"
Cohesion: 0.33
Nodes (5): CSS_PATH, getFiles(), HTML_PATH, JS_PATH, ROOT_DIR

### Community 77 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, bcryptjs, cheerio, jsonwebtoken, pg, @supabase/supabase-js

### Community 78 - "$"
Cohesion: 0.50
Nodes (3): $, html, cheerio

## Knowledge Gaps
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `renderQr()` connect `renderQr` to `teacher/dashboard.js`, `Challenger Handoff Report: Adversarial Stress Testing of Teacher QR Fix`, `BRIEFING — 2026-11-09T17:35:00Z`, `Handoff Report: Backend & Data Flow Dependencies for Teacher QR Code Generation`, `1. Observation`, `4. Conclusion`, `Handoff Report: Teacher Interface QR Code Display Bug Investigation`, `Handoff Report: CodeRabbit Setup, Test Infrastructure, and Verification Harness`, `BRIEFING — 2026-11-09T17:50:00Z`, `BRIEFING — 2026-11-09T17:52:00Z`, `BRIEFING — 2026-11-09T17:50:00Z`, `Handoff Report: Adversarial Lifecycle, Concurrency & CSS Stress Testing`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Are the 22 inferred relationships involving `renderQr()` (e.g. with `2. Logic Chain` and `Key Decisions Made`) actually correct?**
  _`renderQr()` has 22 INFERRED edges - model-reasoned connections that need verification._
- **Should `teacher/dashboard.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07418788410886742 - nodes in this community are weakly interconnected._
- **Why does `Handoff Report: Backend & Data Flow Dependencies for Teacher QR Code Generation` connect `Handoff Report: Backend & Data Flow Dependencies for Teacher QR Code Generation` to `server.js`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `server.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06821480406386067 - nodes in this community are weakly interconnected._
- **Why does `2. Logic Chain` connect `Handoff Report: Backend & Data Flow Dependencies for Teacher QR Code Generation` to `renderQr`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `student/dashboard.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03773584905660377 - nodes in this community are weakly interconnected._