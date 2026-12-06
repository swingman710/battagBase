# BEI QA/QC — report export and company-file handoff

## Current capabilities
Submitted project reports (Complete or Deficiencies) offer a direct PDF attachment download, full-fidelity JSON download, native device sharing when supported, protected report links, and email-link composition. Drafts are excluded from these delivery controls. Existing branded paper forms remain available through Print / Save PDF; the direct PDF is a paginated record export with the company logo, all saved fields, results, notes and typed signatures. Links do not grant access. A downloaded file can be forwarded independently of application access.

The application remains hosted through Sites with its current private access policy and Cloudflare D1 database. This release does NOT migrate hosting/data, add Microsoft sign-in, grant SharePoint permissions, or establish a connection to a company folder. App viewers currently share the existing project workspace; this is not a PM/field/reviewer permission model.

## Optional archive connector
The Send to company files action is explicit and independent of submission. It is disabled until both server-only runtime values exist:
- QAQC_ARCHIVE_URL: full HTTPS URL of IT's approved receiver (for example, the /archive route on a company-controlled service).
- QAQC_ARCHIVE_TOKEN: long random bearer secret shared with that receiver.
Configure through Sites runtime environment-variable settings, never browser JavaScript, project setup inputs or tracked files. Do not use a local file path or UNC path as the URL. The app's cloud runtime cannot directly write to a company mapped drive or use raw SMB connections.

Status: GET /api/report-archive returns only configured true/false. POST /api/report-archive accepts {"reportId":"saved-report-id"}. It requires a signed-in visitor and same-origin request, rereads the submitted server record, and sends a PDF plus JSON envelope. All currently authorized site visitors can invoke this action when configured; enforce narrower operator roles before expanding company-wide access if required.

Delivery is synchronous with a 20-second timeout. The receiver must return HTTP 200 and {"accepted":true,"deliveryId":"durable-receipt-id"} ONLY after both files are stored durably. An HTTP 202 or queued acknowledgement is not a storage confirmation; an asynchronous integration needs a job/status extension before use. Retries reuse the Idempotency-Key header (SHA-256 of report ID and stored update timestamp). Receiver-side deduplication is mandatory for timeouts and simultaneous requests. A successful receipt is logged separately in the application database; failed deliveries never modify the submitted report. There is no automatic submission archive, background retry queue or scheduled sync in this release.

## Payload contract: bei.report-export.v1
POST JSON to the configured HTTPS endpoint. Authorization: Bearer <server secret>. Idempotency-Key: <64-character hex>.

Top-level fields: exportSchema, recordType (project-report), reportId, projectId, recordUpdatedAt, status, relativeFolder, filename, report (complete saved record), idempotencyKey, requestedBy {userId,email}, files.
Each file has name, contentType, encoding and content. PDF: application/pdf, base64. Data: application/json, utf-8. Relative folder: QAQC/<sanitized job number or project ID>/<sanitized project ID>/<report type>. Filenames include project/job, report type, equipment/location, inspection date and report ID. The receiver may map projectId to the company's actual project folder; do not trust a browser-supplied folder or permit arbitrary absolute paths. Retain both stable IDs and report timestamps.

## Option A: SharePoint document library
1. IT identifies the tenant, approved SharePoint site, document library/drive and project folder mapping.
2. IT provisions an application identity, selects the least permissions that support the approved operation, grants admin consent/site access, and stores credentials only in the integration service. Prefer certificate/managed identity where supported by the chosen host.
3. Implement the receiver contract above using Microsoft Graph DriveItem content uploads. See https://learn.microsoft.com/en-us/graph/api/driveitem-put-content . Create missing approved subfolders, upload both exports, enforce idempotency and return a durable receipt only after confirmed writes.
4. A Power Automate/Logic Apps implementation must authenticate the request and return the contract after the file actions finish; confirm applicable connector/HTTP licensing and timeout suitability. Do not assume that a trigger's default acknowledgement means files exist.
5. Apply library permissions and retention to the destination. SharePoint access and application access remain separate.

## Option B: internal server / network folder
integrations/company-file-bridge.mjs is a reference Node receiver. IT supplies QAQC_FILE_ROOT (a dedicated local folder or a network share mounted on the receiver), QAQC_BRIDGE_TOKEN (same secret as app QAQC_ARCHIVE_TOKEN, minimum 32 characters), and optionally PORT. Run with node integrations/company-file-bridge.mjs. It binds loopback; IT must publish it through an approved HTTPS reverse proxy with a trusted certificate, appropriate ingress controls and service monitoring. The service identity needs write permission only on the approved root. Keep the root free of untrusted symlinks/reparse points. Run one receiver process for this reference implementation; multiple instances need a shared transactional idempotency store/locking.

The receiver validates bounded payloads, filenames, folders and PDF/data contents, refuses different-content overwrites, writes files before receipts, and handles same-process simultaneous retries. IT must test network-share semantics, backup/retention, logging, service restart, token rotation and recovery before production. Do not expose SMB directly to the internet. The cloud app needs an approved HTTPS route to the receiver; a LAN-only URL is not reachable without a company-approved gateway/tunnel or moving the application onto company-connected hosting.

## Handoff and rollout
Provide IT the repository and this document; code is not a SharePoint document-library deployment package. Current Cloudflare runtime/database bindings must be adapted for Microsoft hosting. Keep source in a company-owned repository, move database records and verify IDs/history, replace platform sign-in with company Entra sign-in during migration, implement operator permissions, and update report/QR/home-screen URLs after acceptance. Confirm Azure/hosting subscriptions and licensing rather than assuming Microsoft 365 includes them.

Acceptance: test all three forms, long notes/multipage exports, deficient reports, draft/deleted-project rejection, PDF and data downloads, mobile share fallback, unauthorized access, archive disabled state, server permission failure, timeout/retry, duplicate concurrent delivery and successful receipt. Confirm exports in the actual target folder and restore from backup. Physical iPhone/iPad sharing and actual SharePoint/UNC delivery remain unverified until IT configures the destination.


## ZebraDesigner 3 printing (v16)
The supplied Label Temp.nlbl is an encrypted native design package. The app does not manufacture or rename files into that proprietary format. The primary label download is now a one-page, exact-size PDF accepted as a Picture by ZebraDesigner 3 Essentials (official guide section 5.3.3). It contains the BEI logo, label text and vector QR. Open the native .nlbl in ZebraDesigner, match its dimensions to the selected export, add the PDF as one Picture at its original size and X/Y zero, remove competing old objects, and Save As .nlbl if needed. Copies are selected in ZebraDesigner; the app copies control applies only to raw ZPL. Optional direct PDF printing uses the Zebra Windows driver with Actual size/100%. Do not stretch or crop the artwork or enable Fit to page.

PDF page dimensions were checked for all four orientations at 203/300/600 DPI. At 203 DPI, all QR module center pixels in rendered PDFs were compared with the encoded equipment URL matrix in each orientation. No physical ZebraDesigner import/driver print/phone scan test has been performed in this environment. That remains the final hardware acceptance step.

## Project register imports (UMMS layout)

Use `public/templates/BEI-Project-Register-Template.xlsx` as the employee standard. It keeps row-6 equipment/feeder headers, adds a branch-circuit register and provides type dropdowns, frozen headers and ID columns, filters and instructions. Original UMMS workbooks are supported directly. Legacy flat equipment CSV remains supported. The selected project must already exist. A populated Start Here `Job number` must match the selected project.

Import reads all supported input tabs, validates the whole file before showing a preview, and saves up to 1,000 records in one database batch. The 10 MB file limit applies before parsing. IDs match case-insensitively within project and class (equipment, feeder, branch); matching records preserve their existing direct QR URL. Re-uploading does not delete omitted records. A changed ID creates another record. Changes of procedure type are blocked once an inspection exists. Blank fields clear corresponding imported fields on a populated row. Missing locations are explicitly marked `To be verified`.

Feeder types select `Feeder: <type>` procedures; branch types select `Branch circuit: <type>` procedures. These remain separate from endpoint equipment and preserve Power system and Branch / service independently. Normal/Emergency feeder tabs supply the source system when not explicitly provided. Medium-voltage utility primary and primary switchgear use specialist review items; no test voltages, torque values or acceptance thresholds are inferred. The procedures are pending BEI technical approval and require approved project/OEM test methods and limits. Existing equipment checklist revision and QR routes are preserved.

Original row fields are retained in each record's `details` object and displayed in Field inspection. The workbook Drawing Review tab is reference-only and is explicitly identified as such during preview; retain the source workbook in project documents and resolve its issues separately. Spreadsheet QA result columns never create submitted inspections or mark checks complete. The workbook's Project name and location are setup guidance; project creation remains in Projects.

Category QR routes include all feeders, all branch circuits and individual circuit types. Direct labels continue to use `?panel=<stable-id>` and the existing BEI-branded ZebraDesigner PDF / ZPL exports. No production UMMS records were imported while developing this release.

Validation: `node scripts/check-register-import.mjs /absolute/path/to/UMMS_26-1001_Feeder_QAQC_Updated.xlsx` checks the supplied original 804 records (219 equipment, 585 feeders), classifications, all 24 circuit procedures, stable reimports, duplicate/invalid inputs and blank standard workbook. Existing checklist validation covers all 39 procedures.

## Version 18 — field workflow and quality closeout (November 2, 2026)

### What is implemented

- Field/office workspace switch; scan, resume and assigned-correction actions; saved project preference; project-scoped asset search.
- Guided checklist phases, progress and existing required-answer/evidence-reference validation. Inspector identity is prefilled but displayed for confirmation. A blank check remains unverified and cannot be submitted.
- IndexedDB draft and file outbox, automatic draft saving, online/foreground retries, and separate device/cloud status. Drafts and evidence can be captured without a connection; final submission, assignments, reviews, imports and restore require an authenticated online session.
- Save revisions with atomic compare-and-swap updates and before/after audit snapshots. A conditional-update failure aborts the entire D1 batch. Draft retries use mutation IDs to recover a lost acknowledgement without duplicating revisions. Conflicts retain the device copy and require explicit comparison/reconciliation. Submitted records stay immutable.
- Failed inspection checks and report results produce correction records. Managers/reviewers assign email owners and dates. The assigned person records the correction and submits it for review. Closure requires a later successful inspection or same-type replacement report for the same asset/designation and independent verification.
- Independent QA review decisions are stored separately from original inspector responses. No review, completion percentage or export is an energization release.
- JPEG/PNG/WebP/PDF attachments, 6 MB per file, stored in the `BUCKET` R2 binding. Source signatures and SHA-256 checksums are validated; metadata is project/record-bound. Up to eight files per inspection check or report evidence section and 100 uploaded files per record. Supported browsers attempt JPEG conversion for HEIC and oversized photos; verify readability before submission. Uploaded files are immutable. Unlinking a draft attachment removes its association, not its retained cloud object.
- Browser dictation with reviewed transcription before insertion and keyboard dictation fallback. Browser speech processing may require an online provider. No generative AI acceptance or electrical pass/fail decisions are made. Management summaries are calculated from recorded findings.
- Asset register snapshots on saved inspections; verified directional relationships between project equipment/feeders/circuits; approved drawing reference, verifier and date; asset inspection/report/correction/evidence and revision history. A relationship view is a reference, not a safe-isolation determination.
- Project milestones, overdue/unassigned/repeated findings, review backlog and system coverage views.
- Excel import preserves existing values for blank cells by default. The explicit Clear existing imported values option authorizes blank-cell clearing. Stable IDs preserve QR links. Preview distinguishes new, changed and unchanged records. Unchanged records are excluded from writes. Required circuit/type conflicts still block import. The standard workbook is Revision 2.
- Turnover ZIP includes an HTML index, register CSV, submitted inspection PDFs/JSON, standard report PDFs/JSON, correction/review/link records and referenced evidence. Drafts and unlinked evidence are excluded. The current archive ceiling is 25 MB.
- Administrator backup ZIP includes current records, retained revision snapshots and uploaded evidence. Restore verifies record/file checksums and accepts only projects/record IDs absent from the destination. Existing projects are never overwritten. Matching existing evidence objects are reused; differing objects block restore. Record inserts are transactional. A restore event is retained.

### Identity and project permissions

The live pilot continues to use the existing private Sites sign-in and audience. Source requests use the trusted Sites `oai-authenticated-user-*` headers. Do not accept browser-supplied identity in an external deployment.

`QAQC_ADMIN_EMAILS` is an optional comma-separated server-only administrator allowlist. Without it, the current Site owner's email, captured from the Site access response, is the administrator. Set this explicitly before company rollout. A development-only local test identity is enabled only when `NODE_ENV=development`; it is disabled in production.

Administrators manage project memberships in Readiness → Project access and roles. Named membership restricts server reads/writes, evidence, report download and turnover to those members plus administrators. Managers manage project/register data and can review. Reviewers assign/verify corrections and independently review. Inspectors create their own drafts/submissions and update assigned corrections. A different authorized reviewer must verify the submitted record/reinspection. Legacy projects whose membership has never been configured retain prior shared pilot visibility. Newly created projects and projects explicitly saved with an empty member list are administrator-only. Application membership does not grant access through the Sites gate or send an invitation. No Site audience was changed in this release.

Legacy records preserve their original content. The app does not invent missing historical author identities. A legacy draft becomes bound to its first recorded editor; its subsequent audit history is recorded. Historical records without authenticated authorship require reviewer verification of authorship outside the app.

### Offline setup and limitations

1. Use a company-approved device and browser profile. Sign in online and load the required project records.
2. In Device options, choose Prepare this device for offline work. Wait for the explicit prepared confirmation. This caches the app shell and loaded assets; the device workspace snapshot is kept in IndexedDB.
3. Open a representative assigned inspection and verify its procedure and relevant downloaded context before entering an area without service.
4. Draft status distinguishes Saving to this device, Saved on this device / waiting to sync, and Saved to company cloud. A device copy is not an approved or submitted cloud record.
5. Reopen/foreground the app online to synchronize. The same authenticated account is required. Background synchronization while the app is closed is not guaranteed, particularly on iOS.
6. Resolve any conflict through Field home. Compare device and cloud answers, export the device copy if needed, then explicitly choose which draft to keep. Submitted cloud records cannot be replaced.
7. Remove downloaded device data when returning/reassigning a device. This action warns before discarding pending work. Offline workspace access expires after seven days without a successful refresh; unsynced draft copies remain until explicitly removed. Browser storage can still be cleared or evicted by the device, so synchronize daily.

Offline records are stored in the browser profile and are not independently encrypted by this application. Use managed devices, screen lock and approved retention practices. Permission removal is enforced on the next online request; a disconnected device cannot receive an immediate revocation or remote wipe. Prepare again after an app update or adding projects. Evidence must finish cloud upload before a submitted inspection/report can reference it.

The service worker does not cache API responses or authentication routes. An unauthenticated online response does not trigger cached-data fallback. Offline launch requires a successful prior preparation over HTTPS. The preparation step preloads the QR decoder. Existing cloud evidence and external documents are not cached automatically; download needed reference files through approved device storage before disconnecting. Static JavaScript that has never been loaded or cached may remain unavailable offline. Do not treat the offline cache as a backup.

### SharePoint and internal folders: steps for IT

1. Confirm the production hosting and identity decision. The current Sites environment owns ChatGPT sign-in; native Microsoft Entra sign-in is not enabled by adding an app setting. A company-hosted migration needs IT's supported deployment and a server-validated Entra/OIDC identity adapter in `lib/access.ts`, plus database and object-storage bindings. Preserve project roles and audit rules. Validate issuer, tenant, audience, signature and token expiry; never trust an unverified email/header.
2. For the current pilot, add an ordinary SharePoint navigation/Quick Links link to the authorized app URL. Open the app at the top level. The SharePoint link does not grant access. Avoid embedding until both hosting/authentication and SharePoint framing policies are verified.
3. Create an approved document-library/folder structure and service identity with only the required access. Select a project-to-folder mapping and agree retention, ownership and backup policies.
4. Implement an approved HTTPS receiver for the existing `bei.report-export.v1` payload. The supplied `integrations/company-file-bridge.mjs` demonstrates the mounted-folder receiver. For SharePoint, use IT's approved Microsoft Graph or Power Automate service to write the PDF and JSON to the mapped library. Tenant/app permissions, credentials and any applicable licensing must be configured by IT.
5. The receiver must validate the shared authorization token, allowed project mapping and filenames, retain the idempotency key, reject conflicting overwrite/traversal, and return `{accepted:true,deliveryId:"..."}` only after both files are confirmed stored. Preserve the bridge's retry semantics.
6. Configure `QAQC_ARCHIVE_URL` and `QAQC_ARCHIVE_TOKEN` as server-only secrets through the hosting environment. No values belong in source, exports, a SharePoint page or browser storage. The optional delivery action already reports its configured/unconfigured status and retains delivery receipts.
7. Test delivery into a pilot folder, duplicate retries, permission-denied/full-storage cases and network interruption. Confirm a failed delivery leaves the submitted report available. Downloadable turnover ZIPs may be uploaded through approved company processes while project-package delivery is being integrated.
8. On an iPhone/iPad, open the app in Safari and use Share → Add to Home Screen. Verify normal online sign-in first, then app launch, camera, dictation, downloads, attachment handling and offline preparation. A home-screen icon does not remove authentication requirements.

### Pilot acceptance checks

- Have a foreman who did not design the app create/resume an inspection from a printed QR label. Confirm the actual ZebraDesigner import, physical print and iPhone/iPad scan.
- Test one equipment item, each feeder type in the pilot, and representative branch circuits. Obtain BEI technical approval for procedures and project/OEM test criteria before field release.
- Enter responses, attach a photo/PDF, lose connectivity, navigate away/reopen, reconnect and confirm identical cloud values and attachment checksums.
- Make simultaneous edits on two devices. Confirm conflict detection and explicit reconciliation; a submitted record must remain immutable.
- Fail a check, assign it, record the correction, submit a successful later reinspection and have a different reviewer verify closure and acceptance.
- Test an excluded account against project lists, direct QR, evidence URLs, report URLs, review, turnover and backup. Verify inspector/manager/reviewer permissions separately.
- Download turnover and backup ZIPs. Inspect the PDFs/index, then restore the backup to an empty staging database/storage target and compare record/file hashes. Never test recovery by deleting production data.
- Confirm Microsoft/SharePoint setup and authorized pilot accounts with IT. The current development preview browser was unavailable; no actual Safari, camera, printer, live SharePoint or Entra verification is claimed.

Code checks: `node scripts/check-quality-workflow.mjs` exercises the authenticated API against SQLite transactions and IndexedDB outbox behavior. It verifies permissions, ownership, atomic rollback, immutable submissions, correction/review rules, evidence, backup/restore, turnover PDFs, offline retention, lost acknowledgements, in-flight changes, explicit conflict resolution and account separation. `node scripts/check-quality-render.mjs` checks React rendering of the new interfaces. These complement existing project/checklist/report/label checks and TypeScript/production builds; they do not replace physical-device or production-service testing.


### Current hosting address and existing labels

The hosting service returned `https://battaglia-panel-qaqc.qhgxy79jfv.chatgpt.site` during this publication for the same retained Site project. Use that current address for company links and home-screen setup. The in-app scanner accepts label URLs issued under the former verified smartmacaw66 host and the current host, then resolves the stable asset ID against the authenticated/downloaded project records. It does not navigate to arbitrary label domains. Native phone-camera navigation through the former hosting address remains a platform alias/redirect behavior that must be checked with an existing printed label. Scanning older labels from inside the current application's Field workspace avoids relying on that redirect.


## Standard project filters

Field finder, equipment register, field inspection, inspection history, project report history, corrections, QA review, asset history and individual QR label lists share level/floor, area/building, source power system, asset type, branch/service, source, destination and room filters. Preferences are stored by signed-in actor and selected project on the device. They do not change project records. Register results can be grouped by level; exports follow visible register results.

Use explicit register metadata. Missing values appear as Not entered; room numbers and designations do not manufacture floor values. Power system and branch/service remain independent. Existing uploaded metadata needs no reimport. Individual direct QR selections clear incompatible remembered filters. Category QR labels continue to cover their full category. Project readiness totals and saved-work queues remain visible across all project levels.

Release validation checks all 585 source UMMS feeders against every level/power-system combination and East closet stack selection, plus missing data, natural sorting, historical snapshots and filter rendering. Browser layout, physical iPhone/iPad behavior and foreman field acceptance require separate pilot verification.


## Simplified field workspace

Saved work appears before the asset finder. Scan, saved inspections and assigned corrections have distinct action cards. Asset results show the latest inspection status; this status does not replace independent QA acceptance. Shared filters start collapsed with the active count and removable selections visible outside the panel. Open Filters for the existing level, area, system and detailed controls. Next unanswered in an active inspection reveals all sections/checks and focuses the first unanswered item; it never supplies answers. Branding and original report layouts are retained.


## Work planning, saved areas, review and feedback

- My work today is on Field home. Managers also use Office → Work plan to assign equipment/circuit inspections by owner and due date, change assignments or cancel them. On restricted projects the assignee must be a listed member (or the assigning administrator themself). Assignment never grants project or Site access. Completing an assignment requires a later submitted inspection for the same asset. A deficient inspection can complete the visit while its correction and QA acceptance remain outstanding. Planned work and corrections remain visible independently of personal location filters.
- Open Filters → Save or manage a work area. Name the current filter combination, then reopen it with one tap. Up to 12 named areas are retained per signed-in account/project on that device. Search text and inspection status are not captured. Device storage can be cleared; these are preferences, not company records.
- Before you submit shows live required items for equipment inspections and all three project reports. Links reveal the affected checklist field, report field, check or measurement row. Existing acceptance limits, required notes/references and server validation are unchanged. Attached files are optional unless required by the approved project procedure; the review does not manufacture evidence or acceptance.
- Selected equipment in Field inspection and Asset history exposes Drawings and approved documents. Managers save HTTPS links with title/type/revision, and retain superseded references. The document is opened in its source system under its own permissions. This release does not copy documents, synchronize revisions from SharePoint, or certify that a user-entered document is approved. Verify revision before use.
- The global Report a problem / suggest an improvement action captures the originating screen. Feedback is stored by project, visible to the author and authorized managers, with New/Reviewing/Resolved status and a manager response. Resolution requires a description. No screenshots, device diagnostics, external messages or automatic notifications are sent.
- Assignments, references and feedback use server-authenticated/project-authorized, revision-checked records and existing audit history. Creation/updates require a connection. The downloaded workspace can display its previously loaded records offline; these new management forms have no offline mutation queue. Backups include all three new record kinds.

## Turnover completeness gate

In Turnover & IT select a project. A manager confirms required project report types (or explicitly confirms none). Run completeness check to identify assets without a submitted inspection, latest deficiencies/unaccepted inspections, missing or unaccepted required report types, required record-data/reference issues, open corrections, unfinished drafts, open inspection assignments and unavailable referenced attachments. Required report types are project-wide, not automatic proof of every circuit's required test coverage. All submitted record attachments are checked for metadata and object presence in company storage. External drawing link permissions and document contents are not fetched or verified.

A working ZIP remains downloadable with outstanding findings. A checked turnover ZIP is offered only after passing and reruns the cloud check at download; the current result and timestamp are included as completeness-check.json. The package includes task/document-reference records, submitted reports/inspections and their referenced evidence; feedback remains in company backup, not turnover. Completeness is not technical approval, commissioning acceptance or energization release. Concurrent changes after the snapshot require a fresh check. The existing 25 MB package limit remains.


## Asset-level assurance and project setup

Office → Project setup guides register review, missing floor/area metadata, explicit asset test requirements, assignments and physical label-test confirmation. Reviews are retained by manager/account/revision. A register or requirement revision invalidates the setup review stamp; no inspection answers are created. The physical label checkbox is a human confirmation, not an automated print/scan result. /BEI-FIELD-PILOT.md is the actual-device acceptance script.

Every registered asset now needs an explicit manager-confirmed requirement record before a checked turnover ZIP can pass. Equipment inspection and independent acceptance remain mandatory. Select the required prefab/megger/voltage report types and optional mandatory stored attachment requirements, or explicitly select inspection only. Configure one asset through Asset history / Field inspection → Required inspections and tests, or a selected group through Bulk work. Existing submitted records are retained. Report matching uses project + immutable asset ID through fields.equipmentId, never a designation guess. An old report without an explicit link cannot satisfy a new asset-specific requirement; start an appropriately linked replacement report. PMs must apply the approved project/OEM test plan. Types and limits are not inferred. Required attachment checks use associated evidence metadata plus server storage checks during turnover.

Office → Bulk work shares the standard search/location/system/type filters. Select up to 100 matching assets, then assign inspections, apply explicit test plans, or download labels. Search/filter/project changes clear the selection. Mixed-invalid record writes are rejected atomically under existing revision checks. Test-plan application replaces selected assets' current configurations after an explicit in-app confirmation and leaves submitted records unchanged. Bulk assignment avoids same-owner open duplicates in the UI. Assignment grants no Site/project access.

Batch label POST is authenticated and manager/project authorized, validates every ID before generation, and records only a successful generated batch. PDF is one exact-size label per page for printing all pages via a matching Zebra driver at 100%; raw ZPL contains consecutive individual labels. Both retain BEI logo, stable individual asset URL, selected dimensions and 203/300/600 DPI. One copy per asset is generated; set physical copy quantities in the appropriate print workflow. Multipage PDF import into a ZebraDesigner Picture object is not claimed. No native .nlbl generation, physical printing or actual scans are inferred from generation history.

## Drawing revision impacts and management exceptions

Asset document replacement uses the Replaces current reference selector. It supersedes current references matching the exact old title, source URL and revision across that project, creates replacement links and Pending review impacts in the same atomic transaction. Direct metadata edits to retained references are blocked; superseded links cannot be reactivated. Marking one reference superseded also creates a review impact for that asset. External document systems are not watched or synchronized.

Drawing changes lists affected assets and retained baseline inspections. Authorized reviewers record a basis for Existing records accepted, Reinspection required or Reinspection accepted. Existing acceptance needs a complete baseline and a different reviewer. Reinspection acceptance requires every configured test and mandatory attachment to have a complete, independently accepted record after the change, and a different reviewer from the new record authors. The latest required report for each type must explicitly link to the asset. Previously accepted drawing decisions become outstanding again when that asset's test requirement revision changes. Open/stale impacts block checked turnover. All decisions retain revision history; technical approval and energization release remain separate.

Office Overview now shows project exceptions: overdue corrections, submitted records awaiting acceptance, assets with test gaps, unresolved drawing impacts and turnover record findings. Counts cover the full selected project scope and ignore personal location filters. Record totals are distinct from the live storage-object check on Turnover & IT.

Field workspace → Use sunlight display enables a high-contrast light workspace with larger result controls, stronger focus indicators and per-account/device preference. Header/sidebar branding, exact red/white/blue footer and printable standard report layouts remain. Physical outdoor/device readability still needs pilot verification.

New record kinds requirement/impact/setup/label-batch use the existing database and audit/revision system and are included in company backup/turnover as appropriate. No data migration, production register import, project configuration change or acceptance record was generated by publishing this release. The 25 MB package limit remains. New management operations and batch label generation require connectivity. Existing offline inspection/report draft support is unchanged.


## Field reliability and performance hardening

Find anything searches loaded authorized projects, job numbers, assets and saved records. Ctrl/Cmd+K or the touch button opens a focus-contained search with direct actions. Supported level/system/type words come from actual metadata; results are not generated and do not search external files. Register level groups render their tables only when opened, with 50 rows per page. Export still covers the full matching list. Workspace ETags avoid retransferring unchanged responses and bind to the actual account/authorized row revisions. A quiet one-minute refresh runs while visible and not actively editing. Full database reads still occur; project-scoped/delta APIs remain an architecture follow-up.

Device options now count both drafts and queued files, show the downloaded-record date, offline resource preparation, last verified cloud contact and actual storage/persistence estimate. On temporary 408/429/5xx failures, queued uploads/drafts retry with bounded 5-second-to-5-minute backoff while the application is open; periodic checks run every 30 seconds. Validation failures and revision conflicts require attention. Queued attachments have Retry upload and Download local file controls. Existing device data is retained. New client writes carry X-BEI-Actor; server mutation routes reject a mismatched account if login changes mid-sync. Concurrent account flushes are isolated.

Offline preparation verifies the active account, preloads scanner/recovery code and stages resources from current HTML and its module dependencies before publishing the shell. Failed required downloads keep the older preparation. Fingerprinted resources use prepared cache first; navigation has a bounded network timeout before an offline fallback. APIs and authentication routes are never cached. Preparation confirmation is correlated to the requesting tab/account operation. Home Screen install alone does not download records. Seven-day downloaded-workspace access expiry, browser eviction risk, company-device requirements and no guaranteed closed-app sync remain.

Encrypted device recovery: save the current draft, enter a separate passphrase of at least 12 characters and export .beirecovery under Device options. It contains only this account's queued drafts and local attachments, with a 25 MB expanded limit. AES-256-GCM with a fresh IV/salt and PBKDF2-SHA-256 (210,000 iterations) authenticates/encrypts the archive. Keep the passphrase separately; it cannot be recovered if lost. Live IndexedDB is not newly encrypted by this feature. Restore requires the same account and currently available projects, validates checksums and preserves original mutation IDs for lost acknowledgements. Differing local drafts/files block the entire restore; submitted cloud records are never overwritten. Use company backup for full records and evidence.

A downloadable troubleshooting summary contains counts, preparation/cache/contact dates and storage state only—no names, answers, photos, URLs or credentials. It is downloaded on demand, not automatically sent.

Asset history/evidence packs are available beside each selected asset's required tests. They include only explicitly linked submitted records/evidence, relevant test plan, corrections, relationships and drawing decisions plus a completeness report. A matching designation alone does not link a report. The working pack can contain unresolved findings and is not certification. Turnover project.json now excludes company membership/access settings; full company backups retain them.

## Microsoft receiver and IT bundle

Turnover & IT offers /integrations/BEI-IT-Deployment-Bundle.zip, a checksum-manifested reference bundle with both company-folder and Microsoft Graph receivers, configuration documentation and a mock Graph acceptance test. The Graph bridge is server-only, single-tenant, limited to an IT-selected library/folder, uses conflict-fail upload sessions, verifies stored bytes and retains idempotent receipts. It sends no Graph bearer to transfer capability URLs and rejects different existing contents. Administrator consent/resource grants, server credentials, HTTPS hosting, secret rotation, monitoring and live tenant validation remain IT configuration. The current ChatGPT/Sites identity boundary is unchanged. The receiver delivers report PDF/JSON; full stored evidence remains in turnover/backup exports.

BEI-PRODUCT-ROADMAP.md distinguishes implemented behavior, rollout blockers and proposed differentiators. Highest remaining engineering work is indexed project-scoped/delta data loading, streaming large archives, IT-managed scheduled backups/restore targets, actual device/print acceptance and authorized technical release. AI evidence review/instrument imports/spatial routes are proposals, not implemented approvals.

Known sign-in failures disable cached workspace access until a successful authenticated refresh. Local drafts/files remain retained. An account change clears the previous account’s active form and device/search UI state. This is separate from the seven-day trusted-device offline policy and does not promise remote wipe of a disconnected device.

## Asset work guidance and closeout navigation
- Asset history → Required inspections and tests now explains each required report’s state and resumes the signed-in author’s existing cloud draft. Before opening a report action it checks that account’s queued device reports for the exact project, asset and report type. A failed device check blocks creation with a retry message.
- Required missing stored attachments offer a fresh replacement report; submitted records, readings, signatures and acceptance are never copied or modified. Another inspector’s draft is called out for coordination.
- Turnover & IT → Run completeness check → Group by asset retains all server findings, groups exact linked records with their asset and lists fewer-finding assets first. Project-wide findings remain separate. Counts represent check findings, not repair estimates or technical release. All check items remains available.
- Validation: next-work identity/ownership/evidence and lossless grouping tests, TypeScript, assurance integration and React rendering. Physical device layout and live company tenant/printing still require field acceptance.

## Field simplicity release — one check at a time
Field home now suggests the signed-in author’s latest saved work in the selected project scope, including that account’s device queue. If none is available, it offers an explicitly assigned due/undated inspection with a valid asset link. Other authors’ cloud drafts and future assignments are not recommended.
Inspections default to one check at a time, retaining original numbering, approved criteria, reference links, evidence controls and all answers. Previous/Next never enters a result. Check selector, first unanswered, full-checklist toggle and original submission review remain available. Validation links switch to the full list so required fields can be reached. Documents/history and assigned-work details are expandable.
Touch targets and phone input sizes are increased, with dark and daylight styles. Existing save-to-device/cloud messages remain authoritative. Offline shell and readiness version are synchronized at v27; prepare again online before field offline use.
New unit/render checks and existing workspace/render, device recovery, worker caching, field performance and quality workflow checks were run. Actual iPhone/iPad interaction and visual acceptance, Zebra print/scan and live company integration remain required.
