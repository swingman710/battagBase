# BEI QA/QC — product engineering priorities

Updated November 3, 2026. These priorities distinguish implemented behavior from proposed work. A feature list does not establish enterprise readiness; actual field, access, recovery and technical acceptance are required.

## Implemented in this hardening release

- Global Find anything indexes authorized loaded projects, assets and saved records, with job/designation/location/system searches and keyboard/touch launch. No external file search or generated answers.
- Register groups render rows only when opened, with 50 rows per page. Exports retain the complete matching list. Workspace refresh uses account-bound ETags to avoid retransferring an unchanged response; database reads are not yet incremental.
- Device status includes local drafts **and** attachments, downloaded-record age, preparation confirmation, last verified cloud contact and actual storage/persistence information.
- Temporary 408/429/5xx failures use bounded backoff while the app is open. Conflicts/validation errors remain explicit. Queued files can be retried or downloaded without discarding originals.
- Queued requests bind to the account that created them; the server rejects a mismatch if sign-in changes during a sync.
- Optional passphrase-encrypted device recovery captures unsynced drafts and attachments. AES-256-GCM authenticates the archive; PBKDF2-SHA-256 derives its key with 210,000 iterations and a fresh salt. It is not encryption of all live browser storage, a company backup, or a substitute for approved device management. Losing the passphrase prevents recovery.
- Offline preparation stages required resources before confirming, avoids API/authentication caching, uses cached fingerprinted resources and retains an earlier preparation if a new download fails.
- Per-asset history/evidence ZIPs reduce dependence on a full project package. Their included completeness check identifies gaps. Company membership/access settings are excluded from turnover project metadata; company backups retain them.
- Microsoft Graph report archive receiver and a downloadable IT bundle are supplied for IT configuration. There is no live tenant connection or Entra sign-in migration.

## Next architecture phase — before a broad company rollout

1. **Scoped data and incremental sync.** The generic records table currently loads non-audit rows broadly before applying authorized project views. Add indexed project/kind/revision columns, authorized project-scoped reads, cursor pagination and delta/tombstone sync. Migrate in an isolated environment and prove membership changes remove downloaded access according to company policy. ETags reduce transfer, not that database-read cost.
2. **Restore and retention operations.** Replace on-demand-only backup with an IT-approved schedule, retention, offsite evidence copy, alerts and a demonstrated restore-time/recovery-point target. The current 25 MB export limits need a streaming/cloud package job for large projects.
3. **Device acceptance.** Actual iPhone/iPad Safari: cold launch offline, camera, keyboard, file storage pressure, Home Screen installs, account switches, conflicts and recovery-file round trips. Physical Zebra labels and sunlight/glove checks remain mandatory pilot tasks.
4. **Technical control.** Release procedures and project/OEM limits through authorized BEI QA review. App completion and independent record acceptance never substitute for electrical isolation, commissioning or energization release.

## Differentiation candidates — proposed, not implemented

| Candidate | Value | Evidence needed before building |
| --- | --- | --- |
| Drawing-based inspection routes | Group nearby assigned assets on a verified plan to reduce walking and searching | Approved drawings, stable asset locations and foreman route tests |
| AI evidence completeness assistant | Draft missing-data questions and deficiency wording with cited source/page references | Approved source set, reviewer workflow, measured false-positive/false-negative rates |
| Quality change intelligence | Explain which configured tests and assets may need review after an approved document revision | Reliable revision ingestion and human-verified mapping; no inferred isolation decisions |
| Test instrument import | Reduce manual reading entry while retaining original instrument exports and calibration identity | Actual instrument formats, units, limits and original-file preservation |
| Client quality passport | Controlled, purpose-limited delivery of each asset's accepted record set | Retention policy, approved recipients, document disclosure rules and durable hosting |
| Inspection effort and first-pass quality metrics | Demonstrate time saved, reduced rework and reviewer turnaround | Consented, defined measurements; distinguish active effort from elapsed/offline time |

## Gate for any AI feature

AI output remains a proposal with source references and an accountable human decision. It must not fabricate readings, evidence, signatures, inspection visits, acceptance or energization authorization. Measure field benefit against manual work and reject features that add clicks without improving outcomes.
