# Midas Landing Page Template Kit

Five distinct, interactive React + TypeScript landing page templates for [Bounty #39](https://github.com/bujiproject-art/agentmidasopendevteam/blob/main/BOUNTIES.md), with a gallery and shared Agent Midas design language.

This is a portable contribution proposal for the public, documentation-only repository. It does not claim integration with an Agent Midas host application that was not supplied here, maintainer approval or a bounty award. The bounty's published scope is “5 conversion-optimized landing page templates”; the pages use clear actions, appropriate content sequences and accessible feedback, but no conversion improvement has been measured or claimed.

## The collection

| Route                   | Template                   | Structure and working interaction                                                                                 |
| ----------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `/`                     | Collection                 | Five original CSS miniatures, template descriptions and links                                                     |
| `/templates/workspace/` | Product / workspace        | Split hero, interactive dashboard tabs, product story, workflow, FAQ                                              |
| `/templates/studio/`    | Service / studio           | Editorial hero, service scope, collaborative process, validated inquiry draft and actual TXT download             |
| `/templates/workshop/`  | Event / workshop           | Typographic hero, event poster, agenda, facilitator roles, sample session selection and local reservation preview |
| `/templates/guide/`     | Resource / guide           | Original book illustration, readable chapter accordions and an actual launch-checklist download                   |
| `/templates/launch/`    | Product concept / waitlist | Centered orbital illustration, email validation, local confirmation, concept story and exploratory roadmap        |

Every template has its own composition and visitor journey. All illustration is original SVG or CSS. No stock images, icon packages, copied competitor implementations, invented testimonials, customer logos or performance statistics are included.

## Integration

Requirements: an existing React 19 + TypeScript 5 application. The reference preview uses Next.js 16.4.6 App Router. The kit itself has no Next-specific imports, additional runtime packages beyond the host React installation, API routes or environment variables. No `package.json`, lockfile or installed package was added to this repository.

1. Copy this directory into your application's component tree, preserving `fonts/` and the CSS files.
2. Import `styles.css` once from the application's global style entry or root layout. The CSS uses an `mk-` prefix, hardcoded brand colors and locally hosted fonts. Element rules stay within `.mk-root`; the kit does not set the host document's background or scrolling behavior.
3. Mount the gallery and each template at the routes in the table above. Import components directly or through `index.ts`.
4. If using a route prefix, edit the two destinations in `routes.ts`. The gallery, brand link and template switcher all use this central mapping. In-page section links continue to work without changes.
5. Replace illustrative content and local demo handlers with verified production content and your existing approved services before publishing a real offer.

Example App Router gallery page (adjust the import to your component location):

```tsx
import { TemplateGallery } from "../components/midas-landing-kit";

export default function Page() {
  return <TemplateGallery />;
}
```

Example dynamic template route:

```tsx
import { notFound } from "next/navigation";
import {
  templateIds,
  isTemplateId,
  WorkspaceTemplate,
  StudioTemplate,
  WorkshopTemplate,
  GuideTemplate,
  LaunchTemplate,
} from "../../../components/midas-landing-kit";

export function generateStaticParams() {
  return templateIds.map((template) => ({ template }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ template: string }>;
}) {
  const { template } = await params;
  if (!isTemplateId(template)) notFound();
  const pages = {
    workspace: WorkspaceTemplate,
    studio: StudioTemplate,
    workshop: WorkshopTemplate,
    guide: GuideTemplate,
    launch: LaunchTemplate,
  };
  const Template = pages[template];
  return <Template />;
}
```

Use a root layout with `<html lang="en">`, a suitable title/description and the global CSS import. The reference harness supports static export (`output: "export"`, `trailingSlash: true`) and generates all five template pages and the gallery. A client-rendered React host can mount the same components with its own router.

## Editing the kit

| File                              | Purpose                                                                                         |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| `content.ts`                      | Strictly typed template metadata, FAQ items, sample sessions, guide chapters and checklist text |
| `routes.ts`                       | Gallery and template route destinations                                                         |
| `Gallery.tsx`                     | Collection page and original miniature illustrations                                            |
| `Workspace.tsx` / `Dashboard.tsx` | Product page and keyboard-operable dashboard tabs                                               |
| `Studio.tsx`                      | Studio page, inquiry validation and draft download                                              |
| `Workshop.tsx`                    | Sample event page, session state and local reservation preview                                  |
| `Guide.tsx`                       | Guide page, readable chapters and checklist download                                            |
| `Launch.tsx`                      | Product concept page and local waitlist validation                                              |
| `Shared.tsx` / `Icons.tsx`        | Shared navigation, mobile menu, FAQ, download helper and original icons                         |
| `styles.css`                      | Ordered entry point for `base-styles.css` and `template-styles.css`                             |
| `fonts/`                          | Local Latin variable fonts, source information and original OFL licenses                        |

The typography, section breaks and hero line breaks are intentionally part of each template's composition. Repeated content is typed in `content.ts`; page-specific copy sits beside its layout. There are no `any` types or HTML-string injection helpers.

## Demo behavior and data

- **Studio:** validates name, email and a minimum-length project brief. A successful action prepares an in-memory draft and enables a real plain-text download. It does not send an inquiry. Editing a field clears the old preview. If file creation or download initiation throws, a visible error keeps the draft available and the button can be retried.
- **Workshop:** uses two explicitly illustrative February 2027 UTC sessions and sample facilitator roles. The form validates name/email and displays the selected date and seat count. It does not create a real booking, send an email or charge a payment.
- **Guide:** exposes all four chapters on the page. The checklist is created as a UTF-8 TXT Blob with actual line breaks and downloaded directly. No email or signup is required. A failed download shows an accessible error and can be retried.
- **Launch:** validates the email locally and displays a clear demo result. It does not create a subscription or add anyone to a mailing list. The roadmap states that it is illustrative and has no delivery commitment.
- **Persistence:** form values and confirmations live only in component memory. There are no cookies, local storage, analytics, tracking pixels or network submissions. Refreshing or leaving the page clears the preview; downloaded files remain wherever the browser saves them.
- **External links:** the official developer-program link comes from the repository README. Its current remote behavior is not part of the local demo verification.

All three forms share a practical email check for unquoted ASCII addresses and dotted domains, including plus tags, subdomains and punycode domains. It rejects empty or overlong labels, consecutive dots and invalid label characters. It does not verify domain existence or mailbox delivery, and is not a complete RFC email parser. Editing a field clears its previous validation message; other fields' errors remain until those fields are edited. Submission validates the full form again.

## Accessibility and responsive behavior

The pages provide semantic landmarks, a focusable skip target, labeled inputs, inline error descriptions, live feedback, native disclosure widgets, a mobile navigation button with expanded state, and visible keyboard focus. The dashboard supports left/right arrow tab navigation. Motion is limited to small hover transitions and respects reduced-motion preferences. Main content is designed from a 375px viewport upward. See [VALIDATION.md](./VALIDATION.md) for the test matrix and limits.

Automated checks supplement visual and keyboard checks; they do not establish full WCAG compliance or replace testing with assistive technology and real users.

Desktop and 375px preview images for all five templates are included in [screenshots/](./screenshots/). They show the production static export with the sample content described above.

## Loading and failure states

The current demo actions are synchronous local operations; there is no API request, async save, or remote loading step. Loading is **not applicable** to those actions, rather than a completed pending-state implementation. No artificial delay or spinner is used. A real asynchronous host integration must provide its own pending/disabled/`aria-busy` feedback and network error states.

File creation and download initiation failures are caught. An error alert appears without claiming success or losing the inquiry draft, and a successful retry clears the error. Temporary download links are removed and failed object URLs are revoked. A browser that silently blocks a download without throwing cannot be detected by this client-only flow; the success copy therefore says the download has started, not that a file was saved.

## Production handoff

Before real publication, replace the sample program, dates, roles and concept roadmap; provide verified product/service claims; connect forms to an approved backend with server validation, rate limiting and appropriate privacy information; provide truthful delivery/booking states; and validate the host application's routing, styles, security policy and accessibility. Define analytics and a baseline before making any claim about conversion performance.

The associated pull request records the contributor-authorized CLA statement and submission status. Developer account onboarding, existing competing submissions, bounty eligibility and acceptance still require maintainer confirmation. This code does not establish an award, deployment or payment.

## Attribution and AI disclosure

This implementation, copy and original SVG/CSS artwork were created with AI assistance and reviewed through local type/build, browser, accessibility and interaction checks. This disclosure is included in accordance with the repository's Code of Conduct. The work does not reuse PR #111's implementation.

The repository's [MIT license](https://github.com/bujiproject-art/agentmidasopendevteam/blob/main/LICENSE) applies to the contribution. Inter and JetBrains Mono retain their included SIL Open Font License notices; see [font sources](./fonts/SOURCES.md).
