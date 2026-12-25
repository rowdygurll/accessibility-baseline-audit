# Accessibility Baseline & Architecture Audit

## Scope and method
- Target: https://www.india.gov.in/?utm_source=chatgpt.com
- Lighthouse version: 13.6.0
- Capture time: 2026-12-25T04:48:30.220Z (UTC)
- Method: Lighthouse navigation report plus user-performed keyboard-only checks.
- Evidence: `screenshots/lighthouse-export.html` is the original uploaded Lighthouse HTML export with embedded report data.

## Lighthouse scores
| Category | Score |
|---|---:|
| Performance | 94/100 |
| Accessibility | 95/100 |
| Best Practices | 96/100 |
| SEO | 92/100 |
| Agentic Browsing | 50/100 |

## Five findings and remediation
### A1 — Background and foreground colors do not have a sufficient contrast ratio.
- Area: Accessibility
- Priority: High
- Evidence status: Confirmed by Lighthouse
- Lighthouse audit ID: `color-contrast`
- Lighthouse result: Low-contrast text is difficult or impossible for many users to read. [Learn how to provide sufficient color contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast).
- Remediation: Text/background combinations fail contrast checks. Review the affected-node details in the raw Lighthouse report. Adjust foreground/background design tokens to meet WCAG 2.2 AA: 4.5:1 for normal text and 3:1 for large text, then retest.

### A2 — Document does not have a main landmark.
- Area: Accessibility / semantics
- Priority: High
- Evidence status: Confirmed by Lighthouse
- Lighthouse audit ID: `landmark-one-main`
- Lighthouse result: One main landmark helps screen reader users navigate a web page.
- Remediation: The page has no main landmark. Add one meaningful top-level <main> around the primary page content; keep global header/navigation and footer outside it.

### A3 — Image elements do not have explicit `width` and `height`
- Area: Performance / layout stability
- Priority: Medium
- Evidence status: Confirmed by Lighthouse
- Lighthouse audit ID: `unsized-images`
- Lighthouse result: Set an explicit width and height on image elements to reduce layout shifts and improve CLS. [Learn how to set image dimensions](https://web.dev/articles/optimize-cls#images_without_dimensions)
- Remediation: Some image elements lack explicit width and height. Add intrinsic width/height attributes or a stable aspect-ratio container so browsers can reserve space and reduce layout shifts.

### A4 — robots.txt is not valid
- Area: Crawlability / architecture
- Priority: Medium
- Evidence status: Confirmed by Lighthouse; inspect server response
- Lighthouse audit ID: `robots-txt`
- Lighthouse result: 745 errors found
- Remediation: Lighthouse reports the robots.txt resource as invalid (745 errors in the display value). Inspect the raw response, content type, redirects, and directives before changing server routing or file contents.

### A5 — ARD manifest is invalid
- Area: Machine-readable discovery / architecture
- Priority: Low
- Evidence status: Confirmed by Lighthouse; experimental convention
- Lighthouse audit ID: `ard-schema`
- Lighthouse result: A valid Agentic Resource Discovery (ARD) manifest, served at `/.well-known/ard.json` or linked with `rel="ard"`, lets AI agents and registries discover and verify your resources.
- Remediation: The ARD manifest is reported invalid. Validate the manifest against the intended ARD schema only if the site intentionally supports this emerging discovery convention. This is not a WCAG failure.

## Additional Lighthouse observations
- `llms-txt` was also flagged as not following recommendations. This is an emerging convention and not an accessibility standard; inspect only if the site intends to publish an llms.txt file.
- `errors-in-console` was flagged. Console messages must be inspected to determine whether they originate from the site, third-party scripts, or browser extensions; they are not automatically counted as a site defect.

## Manual keyboard-only test (user-reported)
- Visible focus indicator: **Pass**.
- Tab navigation to the end of the page: user reported completing this check.
- Reverse navigation with `Shift+Tab`: **Pass** (user confirmed focus moves backward).
- Keyboard activation with `Enter`: **Pass** (user confirmed the focused control works).
- Space activation, skip-link behavior, and keyboard-trap check: **Not yet verified**.

## Limitations
- This is a baseline audit, not a full WCAG conformance assessment or formal accessibility certification.
- Lighthouse findings are tied to the captured page state and date; re-run after any site changes.
- ARD and llms.txt are emerging machine-readable conventions, not WCAG success criteria.
- No screen-reader, mobile, or cross-browser test is claimed.

## Retest plan
1. Inspect exact contrast-affected nodes and correct color tokens.
2. Add/verify the primary `<main>` landmark.
3. Add image dimensions/aspect ratios and re-check layout stability.
4. Inspect the actual robots.txt HTTP response and fix only verified response/content issues.
5. Validate the ARD manifest only if intentionally supported.
6. Re-run Lighthouse and attach before/after evidence.
