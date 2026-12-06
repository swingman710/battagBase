# BEI QA/QC — Microsoft and company-file handoff

## What this bundle does

The SharePoint bridge accepts the application's existing authenticated archive contract and writes one submitted report PDF plus its JSON envelope under an IT-selected SharePoint folder. It verifies stored bytes by SHA-256 before confirming delivery, reuses identical files and rejects different existing contents. It retains a durable delivery receipt. App retries preserve the saved report.

This does **not** migrate application sign-in to Microsoft, host the app in SharePoint, copy every evidence attachment or monitor drawings. Full evidence is available through project/asset turnover ZIPs. No tenant or live Microsoft credentials were used to test this adapter.

## IT deployment sequence

1. Use an approved pilot SharePoint site/library and create its dedicated QAQC archive root folder. Record the actual drive and folder IDs. Existing source links do not grant this service access.
2. Register a single-tenant Entra service application. Prefer a selected-resource permission/grant appropriate to that site/library, rather than tenant-wide access. Grant the application write access only to the approved resource and verify all operations below in the pilot tenant. Selected permissions require both administrator consent and a separate resource assignment; consent alone grants no resource access. This implementation targets the global Microsoft cloud.
3. Configure the server secrets through IT's secret manager/environment, never source code, browser settings or this bundle. This reference implementation uses a client secret; production identity modernization to a managed/federated credential or certificate is a separate IT decision and implementation task.
4. On an IT-controlled Node 22+ server, set the variables below. Protect the receipt directory so only the service account can access it; retain it across restarts. Do not permit untrusted symlinks/reparse points. Run `node sharepoint-archive-bridge.mjs` beside `sharepoint-archive-client.mjs`.
5. Publish the loopback `/archive` listener through approved HTTPS. Keep the 32+ character bridge token server-side. Apply company monitoring, credential rotation and normal network controls. The bridge does not expose an unauthenticated file browser.
6. Configure the application server's `QAQC_ARCHIVE_URL` with that HTTPS `/archive` endpoint and `QAQC_ARCHIVE_TOKEN` with the same bridge token. Those values are server secrets. Leave them unset until the receiver has passed acceptance.
7. Send a designated submitted pilot report. Confirm PDF and JSON contents, correct job folder, source permissions and delivery receipt. Retry it and confirm no duplicate or overwrite. Test token failure, expired Microsoft credentials, 403, temporary service failure and a deliberately conflicting destination file. Saved app reports must remain intact on failure.
8. Retain logs and receipts, then obtain IT/QA acceptance before general use. Re-test actual tenant-selected permissions; the local test transport verifies behavior, not a Microsoft grant.

## Server configuration

| Variable | Purpose |
| --- | --- |
| `QAQC_BRIDGE_TOKEN` | Random 32+ character receiver token; matches app archive token |
| `QAQC_RECEIPT_ROOT` | Absolute, durable service-account-only receipt directory |
| `MS_TENANT_ID` | Exact tenant GUID |
| `MS_CLIENT_ID` | Exact service application GUID |
| `MS_CLIENT_SECRET` | Server-only service secret, managed and rotated by IT |
| `MS_DRIVE_ID` | Approved SharePoint document library drive ID |
| `MS_ROOT_FOLDER_ID` | Pre-created approved archive root folder ID |
| `PORT` | Optional loopback port; defaults to 8789 |

The bridge creates only validated path segments beneath that root. New files use a Graph upload session with conflict behavior `fail`. Transfer capabilities stay server-side and are sent without the Graph bearer header. Auth/transfer failures do not produce a success receipt. The app's existing 20-second delivery timeout can expire while a slow initial delivery finishes; a later retry verifies or reuses the durable receipt and identical files.

## Application hosting and home-screen installation

The current app remains on its existing private Sites hosting and ChatGPT sign-in gateway. Add its authorized URL as SharePoint navigation; installing it on a Home Screen does not move its database into Microsoft 365. Open top-level in Safari/Edge, sign in, install/add to Home Screen and explicitly prepare offline resources.

For company-native Entra sign-in, IT must select an approved hosting/runtime, configure the registered app and validate authenticated identity, project membership, session expiration, uploads and server-secret handling. Do not substitute unverified email headers for validated identity. Migrate/test data and evidence in a separate environment with an actual restore drill before cutover. Current Sites D1/R2 bindings are not automatically portable to another host.

## Official references reviewed for this adapter

- Selected Microsoft Graph permissions: https://learn.microsoft.com/en-us/graph/permissions-selected-overview
- Non-overwriting upload sessions and transfer protocol: https://learn.microsoft.com/en-us/graph/api/driveitem-createuploadsession?view=graph-rest-1.0
- Service authentication and credential handling: https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow
- PWA storage and device data: https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/offline
- WebKit storage policy: https://webkit.org/blog/14403/updates-to-storage-policy/

## Other included receiver

`company-file-bridge.mjs` is the existing reference for a service with an approved mounted local/network folder. It requires `QAQC_FILE_ROOT` and `QAQC_BRIDGE_TOKEN` and defaults to loopback port 8788. Select one approved receiver; neither option gives a browser direct access to internal drives.
