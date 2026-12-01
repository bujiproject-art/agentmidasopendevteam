# Validation and review boundaries

## Build and source checks

Reference environment: Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Node.js 25.6.0. Dependencies and the preview harness are isolated outside this repository.

Completed checks:

- Strict TypeScript (`tsc --noEmit`), also checked with `--noUnusedLocals --noUnusedParameters`.
- Production build and static export (`next build`), generating the gallery and all five template routes.
- HTTP smoke checks for all routes.
- Five unique typed template records and route guards.
- Actual newline characters in the downloadable checklist.
- Local font file signatures and license files.
- Staged `git diff --check` for the contribution, excluding the verbatim upstream font license files. `Inter-OFL.txt` retains one trailing space from its official source; license text is preserved unchanged. Existing repository files remain unchanged.

## Interaction review

The parent reviewer independently exercised the templates with isolated Playwright tooling in Chromium and WebKit. The current functional pass includes 14 cases across both engines:

- Dashboard tabs and arrow-key navigation; native FAQ disclosure.
- Studio invalid fields, valid inquiry draft, downloaded TXT content and invalidation after edits.
- Workshop session switching, invalid fields, selected-date/seat feedback and explicit local-only confirmation.
- Guide chapter disclosure and actual downloadable checklist content.
- Launch email validation (including addresses containing `s`), local feedback and clearing the old result after an edit.
- Mobile menu, skip-link focus, template switching and absence of real form network submissions.

Final browser toolchain: **Chromium 159.0.8154.6** and **WebKit 27.2**. The production static export passed **14/14 interaction cases** across the two engines, including actual downloaded file contents and confirmation that forms do not make network submissions.

The download error paths also passed **8/8 fault-injection cases**: both browser engines, both downloadable resources, and failures during object-URL creation or download initiation. Each case checks an accessible error, removal of old success feedback, retained draft/content, a successful real-file retry, removed temporary links, revoked object URLs, and no uncaught browser error. The mobile error states were also checked with axe in Chromium.

The automated PR review's form and CSS findings were verified and corrected. An additional **8/8 regression cases** passed across Chromium and WebKit:

- Launch rejects consecutive domain dots, invalid domain labels, malformed local parts and length-limit violations. Common plus-tagged addresses, subdomains, apostrophes and punycode domains remain accepted.
- Launch, Studio and Workshop clear an edited field's old error and `aria-invalid` flag, retain errors on untouched fields, reject malformed emails on resubmission and invalidate old success feedback after edits.
- With the kit's global stylesheet still loaded, unrelated host content retains the browser's document background, text color and scrolling defaults, with and without reduced motion.

Reports and test runners are kept outside the product source so no testing package is added to this repository. Desktop and 375px screenshots are included in `screenshots/` for PR review.

The keyboard runner verifies actual focus before sending arrow keys to each tab, then checks both selected state and focus. Initial concurrent browser runs had startup failures before React mounted. The separate reference harness now provides a mount-readiness signal, and the final runners execute sequentially and wait for that signal before interacting. These checks cover the initialized app; input during hydration and performance under concurrent test-browser load were not verified. No testing marker is added to the portable kit.

## Accessibility and visual matrix

The final production static export was reviewed at **375 × 812**, **768 × 1024** and **1440 × 1000**. All **18/18 route-and-viewport cases** passed: six routes at three viewport sizes, with **0 axe WCAG 2.1 A/AA violations, 0 horizontal overflows, 0 runtime errors and 0 dead internal anchors**.

The reviewer also inspected all five desktop first screens and the complete mobile pages. The studio artwork was verified as hidden at 375px and 768px and visible at 1440px, including actual computed-style checks and screenshot inspection. No remaining visual issue was identified in that review.

Manual checks that remain useful before production: screen reader reading order and announcements, 200% zoom, user testing, additional devices, host CSS interaction, real backend error/loading states and end-to-end production integrations. Automated axe results are not a full accessibility certification.

## Loading and host integration limits

Current local actions complete synchronously. There is no real API loading phase, and no pending-state implementation is claimed. Async host integrations must provide their own loading and network error feedback. Download initiation can report thrown failures; silent browser download blocking and actual file saving are not detectable here.

The host application was not supplied in this public repository. This kit uses portable prefixed CSS rather than Tailwind classes, with some spacing and layout values that differ from the sample component pattern. It has not been validated against the host's private styles or components. Playwright Chromium and WebKit were tested; the installed Chrome and Safari applications and physical devices were not.

## Reproduce in an existing app

Copy the kit and configure the six routes as described in README.md. With the host application's existing approved dependencies, run its strict TypeScript check and production build, then start its preview server. No environment variables or external services are needed for the local demo interactions. Font files are served locally; no build-time Google Fonts request is made.

The reference harness uses a `sync-kit.mjs` copy step before checks to ensure its test input matches this portable source. Run checks again after changing the source. A successful local build does not establish compatibility with an unseen private application.
