# EBP Feature Map — Dawakhana V12.2 Reference

## Source and scope

The accepted reference is **Dawakhana V12.2**, previously inventoried as a 164-file React/Vite + Supabase application. The available review document is `AcchiSehat_Dawakhana_V12.2_Reference.md`. This is a feature and code review, not a live security certification or production verification.

The reference was originally reviewed for another project. For EBP, only generally reusable business-platform capabilities are considered. Clinical workflows and health records must remain isolated and are not automatically included in EBP's general-purpose business product.

## Reusable capabilities to evaluate for EBP

| Reference capability | EBP destination | Reuse decision |
|---|---|---|
| Super-admin, branch roles and permission groups | Platform administration, workspaces, RBAC | Adapt multi-tenant role model; enforce permissions server-side |
| Customer/patient records and duplicate detection | CRM and customer profiles | Reuse general customer concepts; exclude clinical fields from core CRM |
| Appointment booking, tokens and queue | Booking/calendar and service operations | Adapt as a generic appointment and ticketing engine |
| Product/medicine catalogue | Product catalogue and services | Rebuild as configurable product/service catalogue |
| Inventory, raw materials and stock ledger | Inventory and procurement | Adapt stock movement, reorder and supplier workflows |
| Purchase orders and supplier workflows | Procurement | Adapt |
| Orders, parcels, courier and COD workflows | Order management and fulfilment | Adapt with configurable shipping providers |
| Cashbook, expenses, discounts, refunds and shift handover | Finance and cash management | Adapt with audit trail and accounting review |
| Affiliate, referral and reseller commissions | Partner and affiliate management | Adapt only with refund reversal, fraud controls and payout approval |
| PWA, offline support and push notifications | Mobile experience and notifications | Evaluate by module; offline writes need conflict handling |
| AI quota and briefing concepts | AI usage, credits and business copilot | Adapt with provider abstraction, quotas and cost visibility |
| CSV/Google/contacts integrations | Import/export and connectors | Adapt with validation, consent and scoped access |
| Digital signatures and document workflows | Quotes, contracts and approvals | Evaluate for legal and operational fit |
| Private attachments and signed URLs | Secure file storage | Adapt with access checks, expiring links and retention controls |
| Reports, dashboards and operational summaries | Analytics and reporting | Adapt after metric definitions are agreed |

## EBP modules informed by this reference

1. **Identity & workspace:** platform admin, business workspaces, staff roles, scoped partner access.
2. **CRM:** customer profiles, contact history, deduplication, notes and follow-up reminders.
3. **Appointments & service desk:** booking slots, calendars, ticket/queue workflows and notifications.
4. **Commerce operations:** product/service catalogue, orders, stock, purchasing, fulfilment and returns.
5. **Finance:** income, expenses, cashbook, invoices, refunds, approvals and profit/loss reporting.
6. **Partner network:** affiliates, resellers, referrals, commission rules, payout approvals and fraud checks.
7. **Automation:** notification rules, scheduled jobs, approval flows and AI usage limits.
8. **Data & integrations:** imports, exports, APIs, webhooks and secure document storage.
9. **Analytics:** dashboards, audit history, operational reports and scheduled summaries.

## Excluded from the general EBP core

The following are specific to clinical/health operations and must not be mixed into ordinary business records:
- Medical history, vitals, clinical flags and patient reports.
- Prescriptions, dosage builders and clinical decision workflows.
- Practitioner-only access to assigned patients.
- Clinical consent, aftercare and medical record retention rules.

If EBP later supports a healthcare vertical, it must be a separately permissioned product module with explicit consent, tenant isolation, encryption, audit logging, retention/deletion policy and a dedicated compliance review. AI must not autonomously diagnose or prescribe.

## Architecture and security decisions

- Do not copy the reference application's Vite/Supabase application shell or migrations wholesale.
- Rebuild selected workflows using EBP's chosen architecture and domain model.
- Keep secrets on the server; never commit API keys or credentials.
- Enforce tenant boundaries and authorization on the server, not only in the UI.
- Use signed, expiring URLs for private files and maintain audit logs for sensitive actions.
- Confirm backup, restore, export and deletion procedures before production.
- Integrations must use official provider APIs and user-authorised scopes.
- Subscription limits, AI credits, commission rates, payment methods and pricing remain undecided until the business rules are approved.

## Verification status

This feature map is based on the available prior review document, not a fresh execution of the original ZIP in this chat. It does not certify that every feature is implemented or working in the source application. The EBP preview currently demonstrates interface direction and sample interactions only; it is not connected to live services.
