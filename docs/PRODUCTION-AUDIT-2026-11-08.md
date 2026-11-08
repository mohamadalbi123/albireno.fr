# AlbiReno production launch audit — 8 November 2026

## Decision

Deploy verified technical/content corrections with the existing design, prices and preparation status preserved. This is not authorisation to start paid kitchen work.

## Verified business evidence

Official French business-search API query: https://recherche-entreprises.api.gouv.fr/search?q=131127979 (checked 8 November 2026). Active establishment, SIREN 131127979, SIRET 13112797900014, legal nature 1000, principal activity 62.01Z; record update 7 November 2026. Identity/address are non-diffusible in the public API. Use the professional address explicitly supplied and authorised for publication by the owner; do not claim it was verified in the public extract.

Owner confirms same SIRET as Chambre 17. No current INPI extract showing kitchen activities, evidence of applicable qualifications, or insurance certificate was supplied. An APE code does not alone establish all registered activities or trade authorisations. Preparation/no-paid-service notices stay across the website, including estimator, footer and translations. No insurer, policy number, insured trade scope, tax exemption or qualification is invented. Actual permitted/insured service scope remains a commercial launch blocker.

## Issues and corrections

| Issue | Correction |
|---|---|
| Privacy page said email sending was disabled/future | Describe current Vercel → server validation/Turnstile → Resend → iCloud enquiry flow, optional photos, estimate transfer and honest provider-acceptance feedback. |
| Privacy details incomplete | Add controller/address, purposes, legal bases, recipients, rights/CNIL, provider links, international-transfer disclosures, browser session storage and no advertising analytics/pixel. Provider-specific log/back-up retention is not invented. |
| No formal enquiry retention rule | Owner approved maximum three years after last inbound contact for unconverted enquiries across website/Meta/other channels. Publish it and document practical monthly deletion/anonymisation procedure. No deletion automation or mailbox purge is claimed. |
| Meta status unknown in previous page | Owner states forms configured but campaign unpublished, with no active collection. Describe this status and future contact-only purpose without launching ads or claiming a Meta integration exists in site code. |
| Contact photo hint described future activation | State that photos are attached on submission and not publicly published. |
| Legal copy claimed a pending INPI signature without current evidence | Replace with active SIRENE/62.01Z facts and explicit limits of registration/qualification/insurance verification. Keep owner-confirmed address. |
| EN/AR direct WhatsApp greeting remained French | Translate only the fixed public greeting. Preserve destination number and all customer-written/estimate drafts. |
| Existing smoke test assumed mail always unconfigured | Add explicit EXPECT_MAIL_READY switch so production requires a missing-token rejection (400), while unconfigured local environments require 503. Neither case may claim sending. |

## Local validation

- 49 unit tests passed, including all product quantity changes, price scenarios, minimum, decimal validation, duplicate physical-cabinet IDs, tamper resistance, photo validation/re-encoding, recipient, server response interpretation, language paths, and safe greeting localisation.
- `npm run build`, `npm run typecheck`, `git diff --check`: passed. No lint script exists in package.json.
- Existing HTTP smoke: 10 pages, 15 internal targets, 48 assets, AVIF negotiation, preview noindex, 404, social image, verification file and API origin/type/body/consent/honeypot/unconfigured checks passed.
- Extended HTTP audit: 33 page/language routes, 37 internal targets, 42 collected assets/38 JS responses; no failed links, old public email, missing titles/descriptions, incorrect language/direction or obvious credential patterns. Estimator is intentionally noindex and has no canonical element; normal public pages have self canonicals.
- Browser: all 29 countable products tested 0→1→2→1; no fractional count increments. Decimal worktop/backsplash entries accepted. One of every countable item totals €2,200; adding 3.5m worktop + 1.5m² backsplash totals €2,467.50.
- Owner sample: €1,055; itemised summary transferred automatically to Contact without repeating selections.
- 66 desktop/mobile browser views (33 routes at 1440/390px), no horizontal overflow or broken loaded images. FR/EN/AR privacy headings/retention verified; Arabic RTL. Arabic mobile validation and mobile menu inspected. No claim of independent native-speaker/legal certification of translated legal text.
- Existing French default, phone +33763734372, public email albireno@icloud.com, AI/render disclosures and actual project distinction retained.

## Production release verification

Release via existing GitHub main → Vercel workflow after checks pass. Re-run production smoke with EXPECT_INDEXABLE=true and EXPECT_MAIL_READY=true, multilingual HTTP/assets/secret-pattern audit, live privacy/WhatsApp check, and one clearly marked technical enquiry. Resend acceptance is distinguishable from inbox delivery; owner inbox confirmation remains necessary. Production results and deployment commit are reported in the accompanying chat.

## Remaining operational actions

1. Provide current registered kitchen activity details and required qualification/insurance evidence before removing preparation notices or accepting paid installation/booking.
2. Owner must implement the documented monthly retention review in iCloud, WhatsApp, Meta and exported enquiry files; there is no cross-provider deletion automation. No historical mailbox data was deleted by this audit.
3. Confirm technical test arrives in the business inbox (including attachment where tested). Provider acceptance alone is not proof of inbox receipt.
4. Before launching Meta campaign, verify actual fields/permissions, link the published privacy policy and apply retention. Campaign remains unpublished by this work.
5. Accountant/owner confirmation of applicable VAT regime is still needed before labelling prices HT/TTC or adding a tax-exemption claim. Existing neutral tax wording remains.
6. Optional independent native Arabic/legal review, especially the expanded privacy policy; automated checks and editorial review are not professional certification.

## Sources

- Business evidence: official API linked above.
- Provider disclosures: https://vercel.com/legal/privacy-notice ; https://resend.com/legal/dpa ; https://resend.com/legal/privacy-policy ; https://www.cloudflare.com/turnstile-privacy-policy/ ; https://www.apple.com/legal/privacy/ ; https://www.facebook.com/privacy/policy/ . Account-specific provider retention/DPA configuration was not independently audited.
- Retention reference (owner explicitly selected the limit): https://www.cnil.fr/fr/questions-reponses-sur-les-referentiels-relatifs-la-gestion-des-activites-commerciales-et-des .
