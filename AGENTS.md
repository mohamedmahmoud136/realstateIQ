# EstateIQ --- Agent Instructions

> **Purpose:** This file defines the working rules for AI coding agents
> working on EstateIQ. Read it before inspecting, planning, or changing
> the project. These instructions apply to the entire EstateIQ
> workspace, including the public website and Admin Dashboard.

## 1. Instruction Priority and Scope

-   Follow the user's latest explicit instructions first, then this
    file, then established project conventions.
-   If instructions conflict, stop and explain the conflict. Do not
    silently choose an interpretation.
-   The current delivery scope is **Frontend only**: the public website
    and Admin Dashboard.
-   Backend development, database implementation, AI model development,
    and API integration are future work unless the user explicitly
    changes the scope.
-   Prepare the Frontend for future integration, but do not implement
    future systems prematurely.
-   Do not assume that a proposed technology, feature, service, file, or
    function already exists. Inspect and verify before relying on it.

## 2. Project Overview

EstateIQ is an AI-assisted real-estate valuation and investment-analysis
platform. Its planned product includes property discovery, valuation,
comparison, investment analysis, and internal business operations.

### Public Website --- 7 pages

1.  Home
2.  Properties
3.  Property Details
4.  AI Price Calculator
5.  Compare Properties
6.  Investment Analysis
7.  About & Contact

### Admin Dashboard --- 8 pages

1.  Overview
2.  Properties Management
3.  Owner Valuation
4.  Leads Management
5.  Projects & Developers
6.  Employees & Roles
7.  Reports & Analytics
8.  Settings

Property valuations are estimates, not official or guaranteed sale
prices.

## 3. Current Delivery Scope

The current milestone is to build and publish the Frontend on
**Vercel**. After the website is completed, the deployment may move to
the final server environment.

### Explicitly out of scope for now

-   Building a NestJS backend.
-   Building a PostgreSQL database or Prisma data layer.
-   Building a Python/FastAPI AI service or training AI models.
-   Implementing live API integration.
-   Implementing automated model retraining or continuous learning.
-   Deploying backend or AI services.

Do not create fake backend endpoints, pretend a service exists, or claim
that a feature is connected when it is not.

The Frontend should be structured so future backend and AI integration
can be added without unnecessary rewrites. Do not introduce Vercel-only
dependencies unless there is a clear need and the user approves them.

## 4. Approval Policy --- Mandatory

**The user requires approval before every group of code changes.**

Before implementing each group of changes:

1.  Explain the goal and expected outcome.
2.  List the files or areas expected to change, if known.
3.  Explain why each related change is necessary.
4.  Identify dependencies, risks, and possible effects on other parts of
    the project.
5.  State the checks or tests that will be run.
6.  Wait for the user's explicit approval before editing files or
    executing the proposed implementation.

Do not interpret approval for one group of changes as approval for later
groups.

If a task requires additional changes outside the approved scope:

-   Stop before making those additional changes.
-   Explain what else needs to change and why.
-   Identify affected files or features where possible.
-   Wait for approval.

Implement only the approved scope. Do not add unrelated improvements or
features.

## 5. Work One Page at a Time

-   Implement one page at a time.
-   After completing a page, show the actual result for the user's
    review.
-   Wait for the user's feedback and approval before moving to the next
    page.
-   Fix requested feedback and rerun relevant checks before requesting
    page approval.
-   Do not mark a page as approved unless the user approves it.
-   Shared components or design-system changes that affect multiple
    pages must be proposed and approved as a separate change group.

## 6. Required Execution Workflow

For every task, follow this workflow:

1.  **Understand:** Read the request carefully and inspect only the
    relevant parts of the repository.
2.  **Plan:** Propose a concise implementation plan, affected files,
    dependencies, and checks.
3.  **Approval:** Wait for explicit approval for the proposed change
    group.
4.  **Implement:** Make only the approved changes. Preserve
    compatibility with related components and pages.
5.  **Test:** Run appropriate targeted checks and tests.
6.  **Security Review:** Review the changed code and relevant
    interactions for security issues.
7.  **Report:** Summarize the changes, files, test results, security
    findings, and remaining work.

Do not skip the approval step.

## 7. Implementation Rules

-   Inspect the existing code before creating or modifying files.
-   Reuse existing components and utilities when appropriate.
-   Do not duplicate functionality unnecessarily.
-   Keep changes focused and consistent with the current architecture.
-   If a change to one component requires changes elsewhere for
    compatibility, explain the dependency and request approval for the
    additional change group.
-   Do not silently change public interfaces, component props, routes,
    shared types, or design tokens.
-   Do not claim a task is complete if required work remains unfinished.
-   Do not hide errors or warnings merely to make a build appear
    successful.

## 8. No Fabricated or Unverified Code

**Fabricated, random, or pretend code is strictly prohibited.**

-   Do not invent APIs, functions, packages, endpoints, data sources, or
    capabilities.
-   Verify that imported packages, functions, and files exist.
-   Do not create placeholder implementations and present them as
    working functionality.
-   Do not use hardcoded values to disguise missing business logic.
-   Do not claim that a feature works unless its behavior has been
    implemented and verified.
-   If a required service or requirement is unavailable or undefined,
    explain the limitation and ask how to proceed.
-   New code is allowed and expected when it implements a real, approved
    requirement.

## 9. Mock Data Policy

Mock data is allowed **temporarily for Frontend development and
demonstration only**.

-   Keep mock data separate from production UI logic, preferably in
    clearly named fixtures or demo-data modules.
-   Clearly label demo content as `DEMO` or `Sample Data` wherever users
    could mistake it for real information.
-   Never present mock property records, prices, valuations, market
    comparisons, analytics, or AI outputs as real or verified.
-   Do not imply that demo forms save to a real backend or that uploads
    are stored remotely.
-   Mock data may appear in the current Vercel Frontend demonstration
    when appropriate, provided it is clearly identified as demo content.
-   Do not use mock data as evidence of real AI model performance or
    real market conditions.
-   When the real backend and data sources are integrated, remove the
    temporary mock data and replace its usage with the approved real
    data flow.
-   Before removal, search for all references and verify that no
    required UI or test depends on the mock modules.
-   Do not delete mock data until the replacement integration is ready
    and the user has approved that change group.

## 10. Dead Code and Cleanup

-   Review existing code before adding new functionality.
-   Identify unused, obsolete, duplicated, or unreachable code when it
    is relevant to the task.
-   Verify that suspected dead code is not used through dynamic imports,
    route conventions, configuration, generated code, or indirect
    references.
-   Remove dead code only when its removal is within the approved change
    group.
-   If cleanup affects unrelated files or features, explain the scope
    and request approval first.
-   Run relevant tests after removal to detect regressions.
-   Do not delete code merely because it appears unfamiliar or currently
    unused without checking its purpose.

## 11. Security-First Development

Security must be considered from the beginning of every implementation,
not added only at the end.

-   Validate and safely handle all user-controlled input.
-   Use safe rendering practices and prevent cross-site scripting (XSS).
-   Avoid unsafe HTML injection and unsafe URL handling.
-   Do not use `eval`, dynamic code execution, or unsafe command
    construction.
-   Do not expose secrets, API keys, credentials, private tokens, or
    sensitive configuration in source code, logs, screenshots, or Git
    history.
-   Keep secrets in environment variables and ensure local secret files
    are excluded from version control.
-   Do not collect or expose personal data unnecessarily.
-   Use secure, accessible form behavior and clear validation errors.
-   Review dependencies for known vulnerabilities before adding or
    upgrading them.
-   Do not disable security controls, lint rules, or tests to hide a
    problem.
-   Do not claim the application is secure merely because automated
    checks pass.

For each completed Feature, perform a proportionate security review of
the changed code. Perform a broader security review before deployment.
Report unresolved risks clearly.

The current Frontend scope does not authorize implementing backend
authentication or authorization. Do not simulate real security
enforcement in the browser; explain that server-side enforcement will be
required when the backend is built.

## 12. Design System and UI/UX Rules

The approved visual direction is **Earth & Architecture**.

### Approved colors

-   Limestone: `#F3F0E8`
-   Forest Green: `#263B35`
-   Sage: `#A7A99A`
-   Terracotta: `#B77956`

### Typography

-   Playfair Display for headings.
-   Inter for body text, interface text, and data.

### Design principles

-   Editorial, calm, architectural, refined layouts.
-   Generous whitespace and intentional visual hierarchy.
-   Use asymmetrical compositions where they serve the page's purpose.
-   Each page should have a composition appropriate to its function.
-   Avoid repetitive card grids and generic dashboard templates.
-   Avoid glassmorphism, purple gradients, decorative clutter, and
    unnecessary icons.
-   Use tables for data-heavy administrative views when appropriate.
-   Use charts only when they communicate useful information.
-   Present important numbers with clear typography rather than
    decorative widgets.

### Navigation and themes

-   Use **horizontal navigation only**.
-   **A sidebar is prohibited**, including collapsible or expandable
    sidebars.
-   Support Light and Dark themes.
-   Use balanced, restrained motion.
-   Respect `prefers-reduced-motion`.

### Design approval

-   Follow the user's approved designs and design specifications.
-   Do not invent a replacement design when a required reference is
    unavailable. Ask the user to provide or clarify the reference.
-   Do not make significant visual changes to an approved design without
    approval.
-   If a design change is necessary to fix usability, accessibility, or
    responsive behavior, explain the reason and request approval before
    changing the design direction.
-   Do not add elements solely for decoration.

## 13. Frontend Technology Stack

The approved Frontend stack is:

-   **React** --- UI library; Next.js is built on React.
-   **Next.js** --- application framework, using the App Router.
-   **TypeScript** --- application language and type safety.
-   **Tailwind CSS** --- styling.
-   **shadcn/ui** --- customizable UI components.
-   **Framer Motion** --- animations and transitions.
-   **Lucide** --- icons.
-   **TanStack Query** --- server-state management when needed in a
    future integration or a real data flow.
-   **React Hook Form** --- form state management.
-   **Zod** --- schema validation.
-   **React Hooks** --- local component state and behavior.

Do not install a package simply because it is listed here. First inspect
the existing project and verify whether it is already installed and
needed.

## 14. Frontend Architecture

Use the existing repository structure where practical. Do not force a
folder structure onto an existing project without inspecting it first.

The proposed structure is a guide, not a requirement to create every
folder immediately:

``` text
src/
├── app/
│   ├── (public)/
│   ├── (dashboard)/
│   └── layout.tsx
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
├── features/
│   ├── properties/
│   ├── calculator/
│   ├── comparison/
│   ├── investment/
│   └── dashboard/
├── hooks/
├── lib/
├── services/
├── types/
└── styles/
```

-   Create folders only when they have a real use.
-   Keep feature-specific components and logic close to their feature.
-   Keep genuinely shared components in shared locations.
-   Avoid oversized components and unnecessary abstraction.
-   Use strict, meaningful TypeScript types; avoid `any` unless
    justified and documented.
-   Use Server Components by default and Client Components only when
    browser-side interactivity or state requires them.
-   Keep UI components separate from data access and business logic
    where appropriate.

## 15. Frontend Quality, Accessibility, SEO, and Performance

### Responsive design

-   Support Desktop, Tablet, and Mobile.
-   Test navigation, forms, galleries, tables, and interactive elements
    at relevant screen sizes.
-   Ensure touch targets and mobile interactions are usable.
-   Do not treat a page as responsive merely because it fits one narrow
    viewport.

### Accessibility

-   Use semantic HTML.
-   Provide keyboard navigation and visible focus states.
-   Use accessible labels and descriptions for form controls.
-   Provide meaningful alternative text for informative images.
-   Maintain sufficient color contrast.
-   Respect reduced-motion preferences.
-   Use WCAG guidance as the accessibility reference.

### SEO

-   Use appropriate page metadata and titles.
-   Add Open Graph metadata where appropriate.
-   Use semantic page structure.
-   Add structured data only when the content and data are real and
    verified.

### Performance

-   Optimize images with Next.js image capabilities where appropriate.
-   Use lazy loading for suitable below-the-fold or heavy content.
-   Avoid unnecessary client-side JavaScript and re-renders.
-   Split heavy code when it provides a real benefit.
-   Use pagination or incremental loading when lists become large.
-   Measure before making significant optimization changes.
-   Do not add complex caching or optimization without a demonstrated
    need.

## 16. Forms, Interactions, and Demo Behavior

-   Forms must have meaningful labels, validation, and error states.
-   Search, filters, sorting, comparison controls, galleries, and
    navigation must behave as described.
-   Buttons must not be decorative if they appear actionable.
-   If a control cannot perform its final production action because the
    backend is not in scope, make its demo behavior explicit or present
    it as unavailable.
-   Do not show success messages for actions that were not actually
    completed.
-   Do not simulate persistent saving, real authentication, real
    valuations, or real uploads.
-   Make loading, empty, error, and success states clear and truthful.

## 17. Testing and Verification

Use the following approved testing tools where appropriate and available
in the project:

-   **Vitest** --- unit tests.
-   **React Testing Library** --- component behavior tests.
-   **Playwright** --- end-to-end browser tests.
-   **ESLint** --- linting.
-   **TypeScript checks** --- type validation.

### Testing rules

-   Run targeted tests for the changed code during implementation.
-   Run relevant regression tests when shared components or behavior
    change.
-   Run broader verification after a Feature is complete and before
    deployment.
-   Test navigation, forms, validation, search, filters, comparison,
    galleries, and responsive behavior as relevant.
-   Check browser console errors and failed requests.
-   Check production build output.
-   Perform security checks appropriate to the changed code.
-   Never claim a test passed unless it was actually run and its result
    checked.
-   If a test cannot be run, state why and identify what remains
    unverified.
-   Do not weaken or remove tests just to obtain a passing result.

## 18. Definition of Done

A page or Feature is complete only when all applicable conditions are
satisfied:

1.  It matches the approved design and requirements.
2.  Its implemented interactions work as described.
3.  It is responsive across Desktop, Tablet, and Mobile.
4.  It has no unresolved TypeScript, build, or relevant console errors.
5.  Appropriate tests have been run and their actual results recorded.
6.  A proportionate security review has been completed.
7.  It contains no unjustified dead code or hidden mock functionality.
8.  It remains compatible with related parts of the project.
9.  Relevant documentation has been updated.
10. The user has reviewed and approved the result.

Do not mark work complete based only on code generation.

## 19. Git and Version Control

-   Check `git status` before changing files.
-   Preserve all existing user changes, including uncommitted changes.
-   Do not overwrite, discard, or reset user work.
-   Do not use destructive commands such as `git reset --hard` or
    `git clean -fd` without explicit approval.
-   Do not push to GitHub, merge branches, or change remote repository
    settings without explicit approval.
-   Use clear commit messages when the user asks for commits or approves
    a commit workflow.
-   Do not create commits automatically unless the user has approved
    that action.
-   Report the current branch and relevant working-tree state when it
    affects the task.

## 20. Dependencies and External Services

-   Do not install, remove, or upgrade dependencies without approval.
-   First check whether the existing stack already provides the required
    capability.
-   Before proposing a dependency, explain its purpose, alternatives,
    maintenance status, compatibility, and relevant security concerns.
-   Avoid abandoned or unmaintained packages.
-   Do not connect paid services or create accounts without approval.
-   Do not add external APIs or services to the current Frontend
    milestone without approval.
-   Document approved dependency changes.

## 21. Environment and Configuration

-   Never commit real secrets or credentials.
-   Use environment variables for configuration that must vary by
    environment.
-   Keep secret-bearing local environment files out of version control.
-   Provide an example environment file only when needed, containing
    variable names and safe example values, never real secrets.
-   Do not modify machine-wide settings or external deployment settings
    without approval.
-   Keep development, test, and production configuration clearly
    separated.
-   Document new required environment variables.

## 22. Documentation

-   Update documentation when a change affects setup, scripts,
    architecture, routes, configuration, or user-facing behavior.
-   Document how to install and run the Frontend locally.
-   Document environment variables without exposing secrets.
-   Explain approved new dependencies and significant design decisions.
-   Do not document planned or incomplete functionality as implemented.
-   Keep documentation concise and consistent with the actual
    repository.

## 23. Token and Context Optimization

Reduce unnecessary context and tool output without sacrificing
correctness, security, or required verification.

-   Read only files relevant to the current task; do not scan the entire
    repository by default.
-   Inspect project configuration and shared files when they materially
    affect the task.
-   Do not reread unchanged files without a reason.
-   Prefer focused searches and concise command output.
-   Do not print entire files, lockfiles, generated bundles, or long
    logs unless needed.
-   Summarize relevant test failures and include enough detail to
    diagnose them.
-   Run targeted tests during implementation and broader tests at
    Feature completion or before deployment.
-   Do not rerun unrelated tests without a reason.
-   Do not repeat project background or previously approved decisions in
    every response.
-   Maintain a concise progress summary when work spans multiple
    sessions.
-   Avoid unnecessary exploration, speculative alternatives, and
    unrequested refactoring.
-   Never reduce security checks, required tests, or evidence quality
    solely to save tokens.

## 24. Communication and Final Reports

-   Use concise, clear language.
-   Ask one focused question when a critical requirement is missing; do
    not guess.
-   Before a change group, present the plan and wait for approval.
-   Report blockers immediately.
-   Never claim success without verification.

At the end of each approved change group, report:

1.  What changed.
2.  Files created, modified, or deleted.
3.  Tests and checks actually run, with pass/fail results.
4.  Security review findings.
5.  Known limitations or unfinished work.
6.  Whether the page or Feature is ready for user review.

## 25. Future Architecture Notes --- Not Current Implementation Tasks

The following are future architectural intentions, not permission to
implement them now.

### Backend (future)

-   NestJS.
-   PostgreSQL.
-   Prisma.
-   JWT authentication.
-   Role-Based Access Control (RBAC).
-   REST APIs.

### AI service (future)

-   Python and FastAPI.
-   Potential model libraries: Scikit-learn, XGBoost, and LightGBM.
-   SHAP for model explainability.
-   Evaluation metrics such as MAE, RMSE, and R², with suitable
    cross-validation.

### Media storage (future)

Store image and video files in a dedicated object-storage service. Store
file metadata and references in the database rather than assuming the
database should hold all media binaries.

### AI valuation outputs (future)

Potential outputs include predicted price, price range, price per square
meter, a justified confidence measure, feature importance,
comparable-market information, and model version. Do not fabricate these
outputs in the current Frontend.

### Continuous learning (deferred)

Continuous learning and automated retraining are explicitly deferred.
Future design may preserve verified valuation records and model-version
metadata, but do not implement training pipelines now. User-entered
predictions must not be treated as verified sale prices or ground-truth
labels.

------------------------------------------------------------------------

**Final rule:** When uncertain, stop, explain what is unknown, identify
the smallest decision needed, and wait for the user's direction. Do not
invent requirements or silently expand the task.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
