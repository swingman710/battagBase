# Battaglia QA/QC — two-week readiness plan

Owner: David Della Vecchia. Working target: November 12, 2026 (two weeks from October 29). This is a prioritized build and review plan, not a claim that launch approval or automated ongoing work has been scheduled.

## Product requirement
One responsive website. Project managers and the QA/QC manager primarily use desktop management views. iPhone and iPad must support comfortable field inspection and report entry. Preserve Battaglia logos, red company branding, supplied form layouts, project separation, saved records and current access.

## Delivered in this interface pass
- Operational overview with current equipment metrics, draft/deficiency queue, latest-inspection coverage and project progress.
- Click-through equipment status cards, searchable equipment register and inspection/report history filters.
- Field equipment search and stable checklist item numbers with All / Unanswered / Failed filters.
- Save-state indicators, top save controls and navigation/refresh protection for unsaved inspection/report changes.
- Grouped navigation, improved hierarchy, project scope control, refresh feedback, dialog focus handling and responsive layouts.
- Company source report paper layout retained. Existing technical and immutable-record checks retained.

## Week one: October 29–November 4
1. Review this interface with David and QA/QC manager. Use a real project register to walk through equipment lookup, assigned checklist, evidence entry, draft save/resume, submission, history and report export.
2. Run the same workflow on physical iPhone and iPad Safari, in portrait and landscape, with onscreen keyboards, date pickers and a scanned printed QR label.
3. Resolve workflow friction observed in those sessions before expanding the feature set. Validate long project/equipment names, large registers, empty data and failed requests.
4. Define deficiency follow-up explicitly: who owns correction, how evidence is attached, who accepts closure, and how superseding inspections relate to old records. The current queue displays records; it does not implement a formal correction/closure workflow.

## Week two: November 5–11
1. Verify PM, QA/QC manager and field access using the intended accounts and devices. Current access remains owner-only; this pass does not create roles or grant access.
2. Verify data persistence, project separation, simultaneous edits, recovery after lost connectivity, backup/export and retained submitted records. A navigation warning is not offline storage or autosave.
3. Have authorized BEI personnel review equipment checklists, acceptance criteria, references and report interpretation. Technical release remains pending.
4. Run an end-to-end pilot on an actual job, collect defects, resolve launch blockers and repeat only affected checks.

## November 12 release decision
Agree on the audience and operating procedure; complete actual-device and permissions checks; confirm technical approval; verify a recoverable export; resolve any data-loss, cross-project exposure or submission blocker. Document accepted limitations and who supports the pilot. Do not treat UI polish as production readiness.

## Verification for this interface version
TypeScript check; existing checklist, project and source-report checks; added workspace checks for latest-equipment status, reinspection coverage, search and unsaved-content comparison. Browser checks: dashboard drill-down, equipment search/reset, checklist filter counts, local draft save confirmation, queue resume visibility, inspection/report navigation cancellation, phone equipment cards, no document horizontal overflow at 390 and 820 px iframe widths, phone dialog fit and focus containment. Local test draft removed. Actual Safari/device, network interruption and multi-account tests remain outstanding.

## Field workflow correction — optional project basis
David confirmed that project-specific inspection basis belongs in project setup and must not block field personnel. All seven reference fields are optional, including a completely blank basis. Project setup stores defaults; saved inspections retain an independent merged reference snapshot and legacy inspection entries. Field views show a collapsed, read-only reference section. Essential checklist answers and item-specific evidence/Fail/N/A notes remain part of inspection validation. Submitted records are not rewritten.
