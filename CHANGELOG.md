# Changelog

Gun CRM is a customized fork of NextCRM. This changelog preserves upstream release history; later entries document Gun CRM releases. Format: Keep a Changelog. Versioning: SemVer.

## [1.10.1] - 2026-12-27
### Fixed
- invoices: explain why an invoice without a number series is not issued.

## [1.10.0] - 2026-12-27
### Added
- plugins: record invoice payments and add invoice panel; Stripe card payments.
### Fixed
- invoices: count credit notes in invoice status.

## [1.9.0] - 2026-12-26
### Added
- invoices: export issued invoices as ISDOC 6.0.2; projects: create from template.
### Fixed
- crm: show Open deal only to permitted users.

## [1.8.0] - 2026-12-26
### Added
- crm: convert lead to deal; count converted leads in conversion rate.

## [1.7.1] - 2026-12-25
### Fixed
- calendar: Google meetings belong to calendar-connecting user.
- invoices: footer text, credit-note original invoice, payment deletion, annual revenue length; remind for remainder after partial credit note.

## [1.7.0] - 2026-12-25
### Added
- invoices: UBL export (EN 16931), VAT check at issuing; company logo on PDFs; unit code/VAT category on lines.
### Fixed
- privacy: keep emails out of logs and preserve invoice history; reports: read annual revenue before top accounts.

## [1.6.4] - 2026-12-25
### Fixed
- crm: read budget/expected revenue correctly; invoices: count both simultaneous payments.

## [1.6.3] - 2026-12-24
### Fixed
- crm: parse decimal commas/thousands separators.

## [1.6.2] - 2026-12-24
### Fixed
- calendar: resend lost meeting changes; keep connect tabs separate.

## [1.6.1] - 2026-12-24
### Fixed
- docker: forward PLUGIN_HTTP_HOST_MAP; invoices: do not skip recurring invoice form date.

## [1.6.0] - 2026-12-24
### Added
- invoices: choose behavior for missed recurring dates.
### Fixed
- invoices: do not issue draft with deleted tax rate.

## [1.5.0] - 2026-12-24
### Added
- i18n: Hungarian locale; invoices: recurring invoices.
### Fixed
- invoices: store line amounts at tax rate used when issuing.

## [1.4.1] - 2026-12-23
### Fixed
- ai: replace shut-down OpenAI models; deps: axios 1.22.0; invoices: do not copy due date/variable symbol into duplicate.

## [1.4.0] - 2026-12-23
### Added
- crm: sales-stage probability setting; days in stage.
### Fixed
- crm: keep pipeline board in stored stage after failed/cancelled moves; restore deal on unsaved move.

## [1.3.1] - 2026-12-23
### Fixed
- deps: patch open security alerts.

## [1.3.0] - 2026-12-23
### Added
- crm: mark opportunity won on pipeline board; invoices: receivables aging by currency; reports: sales forecast by close month.
### Fixed
- calendar: sync duration on end-time change; crm: do not overwrite just-won/lost deal; kill rule marks silent deal lost.

## [1.2.1] - 2026-12-19
### Fixed
- emails: invitation/task mail in recipient language; invoices: reminder to emailed address.

## [1.2.0] - 2026-12-18
### Added
- i18n: Swedish locale.
### Fixed
- emails: notifications in recipient language; invoices: retry unanswered Resend reminder under same key.

## [1.1.0] - 2026-12-18
### Added
- invoices: daily overdue marking; payment reminders.
### Fixed
- invoices: date issued invoice in app timezone; highlight overdue rows by job rules; prefill payment/due dates in app timezone; show UTC issue/due dates.

## [1.0.0] - 2026-12-17
### Breaking
- enrichment: limit contact searches per user; end failed/cancelled runs.
### Added
- crm: archived pages with Restore; i18n across dashboards/admin/forms/lists/details.
### Fixed
- admin, campaigns, emails, enrichment, i18n, invoices, reports, privacy, ERP/mail issues.

## Earlier releases
0.51.0 and earlier are omitted for brevity. See upstream NextCRM history.