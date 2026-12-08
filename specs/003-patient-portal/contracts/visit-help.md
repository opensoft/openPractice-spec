# Visit preparation and help

This contract covers the independently testable parts of PP-06 and PP-07. The clinic scheduler still owns appointment status and the deploying practice owns its contact configuration. The portal supplies a confirmed, authorized appointment projection to the calendar renderer only when the patient requests a download. [Approved requirements](../../../openspec/changes/add-mvp-patient-portal/specs/patient-portal/spec.md#requirement-pp-06-patients-can-prepare-for-a-visit-and-get-practice-assistance)

## Calendar download

| Field | Value |
| --- | --- |
| `calendar_uid` | An opaque UUIDv4 assigned for calendar export. Repeated downloads of one appointment use the same value. |
| `starts_at`, `ends_at` | The scheduler's aware timestamps. The end is optional. |
| `time_zone` | The appointment's IANA time zone. |
| `location` | An optional approved, patient-independent site label or modality. |
| `issued_at` | An aware timestamp for the calendar artifact. |

The renderer produces one UTF-8 iCalendar event with a neutral **Appointment** title, UTC event times, a readable appointment time and time zone, and the optional location. It excludes private URLs, patient and visit identifiers, attendee or organizer details and clinical instructions. The event UID is separate from application identifiers. The integrated download must recheck appointment and patient scope at request time and return a private, non-cacheable attachment named `appointment.ics`. [iCalendar format](https://www.rfc-editor.org/rfc/rfc5545#section-3.6.1)

Keep the download action stable for the current visit projection and clear or replace it when that projection changes. The control discards pending attachments and status from the prior action. A visit that becomes available again can start a fresh request.

## Contact and navigation

The practice supplies separate scheduling and billing phone numbers. Display each as a labeled phone action even when the visit projection is unavailable. Announce a successful download start or a failure, and let the patient retry or call scheduling.

HealthLinc supplies a static HTTPS app link that also serves its web fallback. The configured URL excludes queries, fragments and user credentials. The portal uses that URL directly after the patient activates **Open HealthLinc**, with no referrer or opener relationship. Deployment acceptance verifies the installed-app association and live fallback on the configured domain. A missing or invalid destination leaves practice help and booking tools available. [App-link fallback behavior](https://developer.apple.com/documentation/xcode/allowing-apps-and-websites-to-link-to-your-content)

The synthetic fixture uses an authorized appointment double, fictional practice phone numbers, and a browser-intercepted destination. Live identity, appointment eligibility, the instructions and task list source, and HealthLinc linkage retain their owning acceptance gates.
