# VASP Collective — Frontend Development Guide

> **Purpose:** Define the frontend architecture, design standards, coding conventions, accessibility requirements, SEO practices, and development workflow for the VASP Collective website.

This document is the central reference for all frontend development. All new features, pages, and shared components should follow these guidelines.

---

## 1. Project Overview

VASP Collective is an architecture and spatial design practice. Its website uses an architectural, editorial, minimal, and monochromatic visual language.

### Core principles

- Design consistency over unnecessary creativity.
- Reusability without overengineering.
- Accessibility as a development requirement.
- Performance and maintainability.
- Semantic and clean HTML.
- Type-safe implementation.
- Clear separation of responsibilities.
- Content and presentation should remain separate.

### Technology stack

Use the versions already installed in the project.

- Next.js — App Router
- React
- TypeScript
- Tailwind CSS v4
- Framer Motion — animations where necessary
- Lucide React — icons where appropriate

Do not introduce additional dependencies without a genuine requirement.

---

## 2. Project Architecture

The application follows a feature-based architecture.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   ├── page.tsx
│   ├── works/
│   ├── studio/
│   ├── contact/
│   └── ...
│
├── features/
│   ├── home/
│   ├── works/
│   ├── project-detail/
│   ├── studio/
│   └── contact/
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── types/
│
└── styles/
    ├── tokens.css
    ├── typography.css
    └── drafting.css
```

### Directory responsibilities

| Directory            | Responsibility                                  |
| -------------------- | ----------------------------------------------- |
| `app/`               | Next.js routing, root layout, and global styles |
| `features/`          | Page-specific implementation                    |
| `shared/components/` | Reusable application components                 |
| `shared/hooks/`      | Reusable hooks                                  |
| `shared/lib/`        | Shared utilities and helpers                    |
| `shared/types/`      | Shared TypeScript definitions                   |
| `styles/`            | Global design tokens and styles                 |
| `public/`            | Static assets and images                        |

### Feature structure

A feature may use the following structure when necessary:

```text
features/
└── example/
    ├── ExamplePage.tsx
    ├── sections/
    ├── components/
    ├── data/
    ├── types/
    └── hooks/
```

Responsibilities:

- `ExamplePage.tsx` — Main feature component that composes the page.
- `sections/` — Complete page sections.
- `components/` — Smaller feature-specific components.
- `data/` — Page content and configuration.
- `types/` — Feature-specific TypeScript types.
- `hooks/` — Feature-specific reusable hooks.

Create folders only when needed. Do not create empty abstractions or unnecessary files.

---

## 3. Next.js App Router Standards

Use Next.js App Router conventions.

### Route files

Route files should remain lightweight.

Their primary responsibility is to connect a route to its corresponding feature.

Example:

```tsx
import { HomePage } from '@/features/home/HomePage';

export default function Page() {
  return <HomePage />;
}
```

### Component rendering

- Use Server Components by default.
- Use `"use client"` only when browser-side interaction is required.
- Keep client components as small as practical.
- Avoid unnecessary `useEffect` and `useState`.
- Use Next.js navigation APIs.
- Use Next.js image and font optimization features where appropriate.
- Follow the installed Next.js version's documentation.

Do not turn entire pages into Client Components without a clear reason.

---

## 4. Global App Shell

The global application shell belongs in:

`src/app/layout.tsx`

It owns the shared structure of the website.

### Responsibilities

- HTML document structure.
- Global CSS imports.
- Font configuration.
- Global metadata defaults.
- Shared SiteHeader.
- Main content landmark.
- Shared SiteFooter.

Example:

```tsx
import type { ReactNode } from 'react';
import { SiteHeader } from '@/shared/components/SiteHeader';
import { SiteFooter } from '@/shared/components/SiteFooter';
import './globals.css';

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
```

This is a structural example. Adapt it to the actual font, metadata, and styling configuration.

### Rules

- Do not duplicate the global header or footer inside pages.
- Do not recreate shared layout components inside features.
- Keep page-specific layouts inside their respective features.
- Do not create a separate AppShell abstraction unless a genuine reuse requirement emerges.
- Maintain consistent navigation and layout behavior across routes.

---

## 5. Reusable Component Standards

Reusable components belong in:

`src/shared/components/`

Feature-specific components belong inside their respective feature.

### Shared component examples

- SiteHeader
- SiteFooter
- ActionButton
- IconButton
- TextLink
- Divider
- CaptionChip
- ImageFrame
- FormField
- ProjectCard
- SectionHeaderStrip

### Component principles

1. Build components around clear responsibilities.
2. Use TypeScript interfaces for component props.
3. Support meaningful variants where necessary.
4. Use semantic HTML.
5. Make interactive components keyboard accessible.
6. Consume centralized design tokens.
7. Avoid duplicated markup.
8. Avoid unnecessary wrapper components.
9. Do not create abstractions for one-time usage without a clear future need.

### Example

```tsx
interface ActionButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
}
```

Prefer importing the React type explicitly:

```tsx
import type { ReactNode } from 'react';

interface ActionButtonProps {
  children: ReactNode;
}
```

Use the existing component conventions consistently.

---

## 6. Design System and Global CSS

The Stitch design references and approved design system are the source of truth for visual implementation.

### CSS responsibilities

| File             | Responsibility                                                       |
| ---------------- | -------------------------------------------------------------------- |
| `globals.css`    | Tailwind import and global stylesheet imports                        |
| `tokens.css`     | Colours, spacing, borders, and design variables                      |
| `typography.css` | Font families, sizes, weights, and text styles                       |
| `drafting.css`   | Architectural grids, drafting details, and related visual treatments |

### Design principles

- Use Tailwind CSS v4 conventions.
- Centralize brand colours in design tokens.
- Use semantic CSS variables.
- Avoid duplicated hex values.
- Avoid arbitrary values when an existing token is available.
- Maintain intentional black and white section treatments.
- Keep typography consistent with the approved design system.
- Preserve the architectural grid and editorial visual identity.

### Token usage

Reusable components should consume semantic tokens rather than hardcoding brand colours.

Example:

```css
:root {
  --vasp-background: #000000;
  --vasp-foreground: #ffffff;
  --vasp-border: #303030;
  --vasp-muted: #858585;
}
```

The values above are illustrative. Use the actual approved Stitch values.

Tailwind CSS v4 theme mappings should reference the underlying custom properties without creating circular variable definitions.

### Responsive design

Use consistent responsive breakpoints and spacing conventions.

Avoid independently inventing breakpoints for individual components.

---

## 7. SEO and Metadata

Use the native Next.js Metadata API.

Do not use React Helmet or third-party SEO libraries.

### Reusable SEO helper

Maintain one helper:

`src/shared/lib/seo.ts`

It should provide a reusable metadata factory using Next.js `Metadata`.

### Responsibilities

- Page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Twitter metadata.
- Robots directives.
- Site-wide metadata defaults.

### Route metadata

Each route should import the reusable helper.

Example:

```tsx
import { createMetadata } from '@/shared/lib/seo';

export const metadata = createMetadata({
  title: 'Studio',
  description: 'Discover VASP Collective.',
  path: '/studio',
});
```

### Dynamic routes

Use `generateMetadata` for dynamic project detail pages.

Metadata should come from actual project data.

Do not invent project descriptions, client names, project locations, awards, or credentials.

### SEO rules

- Every important route should have a unique title and description.
- Use a verified production domain.
- Configure canonical URLs correctly.
- Use meaningful Open Graph information.
- Add appropriate image metadata when approved images exist.
- Use appropriate robots directives.
- Do not expose internal or private information in metadata.
- Do not generate misleading structured data.

### Structured data

Use JSON-LD only where appropriate and where the underlying information is verified.

Potential applications include:

- Organization information.
- Website information.
- Breadcrumbs.
- Genuine project information where the schema is appropriate.

Never invent business credentials, ratings, reviews, or contact information.

---

## 8. Accessibility — WCAG 2.2 Level AA

Accessibility is a requirement, not an optional enhancement.

Target WCAG 2.2 Level AA.

### Semantic HTML

Use appropriate elements:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `footer`
- `button`
- `a`
- `form`

Avoid using generic `div` elements when a semantic element is more appropriate.

### Keyboard accessibility

- All interactive elements must be keyboard accessible.
- Provide visible focus indicators.
- Maintain logical focus order.
- Do not create keyboard traps.
- Support Escape where appropriate for dialogs and menus.
- Provide a skip-to-content link.

### Screen readers

- Provide meaningful accessible names.
- Use descriptive link text.
- Give images appropriate alternative text.
- Associate form labels and validation messages.
- Announce important status changes.
- Use ARIA only when necessary.

### Colour and contrast

- Maintain WCAG AA text contrast.
- Do not communicate important information using colour alone.
- Verify contrast for muted text and interactive states.

### Interactive elements

- Use buttons for actions.
- Use links for navigation.
- Provide accessible names for icon-only buttons.
- Ensure sufficient interactive target sizes.
- Support keyboard and pointer interaction.

### Motion

- Respect `prefers-reduced-motion`.
- Avoid unnecessary motion.
- Do not make important content dependent on animation.

### Forms

- Associate labels with inputs.
- Identify required fields.
- Provide accessible error messages.
- Ensure validation feedback is understandable.
- Maintain accessible success and loading states.

### Accessibility verification

Use a combination of:

- Keyboard-only testing.
- Screen-reader testing.
- Colour contrast checks.
- Automated accessibility checks.
- Responsive accessibility testing.

A successful build does not establish WCAG compliance.

---

## 9. Responsive Design

The website must work across:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop displays.
- Large desktop displays.

### Standards

- Use a mobile-first approach.
- Avoid horizontal overflow.
- Use flexible grids and layouts.
- Scale typography appropriately.
- Maintain image aspect ratios.
- Adapt navigation for smaller screens.
- Preserve content hierarchy.
- Ensure controls remain accessible.

Responsive changes must preserve the VASP architectural and editorial identity.

Do not simply shrink the desktop design.

---

## 10. Images and Static Assets

Static assets belong in:

`public/`

### Standards

- Prefer approved local assets.
- Use `next/image` where appropriate.
- Provide meaningful alt text.
- Use appropriate aspect ratios.
- Define image dimensions or layout constraints.
- Avoid layout shifts.
- Avoid unnecessary external image URLs.
- Use descriptive asset filenames.

Decorative images should use empty alternative text where appropriate.

Never invent project imagery or represent conceptual studies as completed client projects.

---

## 11. Animation and Interaction

Use existing Framer Motion only where it improves the experience.

### Standards

- Keep animations intentional and restrained.
- Respect reduced-motion preferences.
- Avoid unnecessary animation dependencies.
- Prefer efficient CSS transitions for simple effects.
- Avoid excessive scroll-triggered animations.
- Preserve keyboard accessibility.
- Keep interactions responsive.

Animation should support the architectural experience, not distract from it.

---

## 12. Forms and User Input

All forms must have a clearly defined submission mechanism.

### Requirements

- Semantic form structure.
- Accessible labels.
- Input validation.
- Clear error messages.
- Loading states.
- Success states.
- Failure states.
- Secure input handling.

Never expose private API keys or secrets in client-side code.

Do not display a successful submission message unless the submission actually succeeds.

---

## 13. TypeScript and Code Quality

Use strict TypeScript.

### Rules

- Avoid `any`.
- Define explicit prop types.
- Use type-only imports when appropriate.
- Prefer focused components.
- Avoid duplicated business logic.
- Remove unused imports and variables.
- Keep naming consistent.
- Prefer named exports for reusable components.
- Avoid unnecessary barrel files.
- Keep route files lightweight.

### React conventions

- Use React function components.
- Use hooks only when needed.
- Follow React's Rules of Hooks.
- Use stable keys for lists.
- Avoid unnecessary state.
- Avoid unnecessary re-renders.
- Do not use `React.ReactNode` when importing `ReactNode` directly is clearer.

---

## 14. Performance and Security

### Performance

- Prefer Server Components.
- Minimize client-side JavaScript.
- Optimize images.
- Optimize font loading.
- Lazy-load suitable below-the-fold content.
- Avoid unnecessary dependencies.
- Avoid expensive rendering and animation.
- Prevent layout shifts.

### Security

- Never expose secrets in frontend code.
- Keep private environment variables server-side.
- Validate untrusted input.
- Avoid unsafe HTML rendering.
- Sanitize externally supplied content where applicable.
- Use safe external link attributes where needed.
- Avoid storing sensitive information unnecessarily in browser storage.

---

## 15. Content Management

Keep page content separate from presentation wherever practical.

### Feature data

Use feature-level `data/` directories for content that benefits from independent editing.

Examples:

```text
features/
├── works/
│   └── data/
│       └── projects.ts
│
├── studio/
│   └── data/
│       └── studio.ts
│
└── home/
    └── data/
        └── home.ts
```

### Rules

- Avoid large hardcoded content blocks inside JSX.
- Use typed data structures.
- Keep content editable without changing layout components.
- Do not duplicate the same content in multiple places.
- Do not invent business information or project details.
- Hide optional fields when data is unavailable.

Not every small text string needs a separate data file. Use judgment.

---

## 16. Testing and Verification

Every implementation must be verified before completion.

### Required checks

1. TypeScript validation.
2. ESLint.
3. Production build.
4. Route verification.
5. Navigation verification.
6. Responsive testing.
7. Keyboard accessibility.
8. SEO metadata verification.
9. Interaction testing.
10. Accessibility checks.

### Before reporting completion

- Confirm there are no new TypeScript errors.
- Confirm there are no new lint errors.
- Confirm the production build succeeds.
- Check that existing functionality remains intact.
- Identify any remaining known issues.

Never claim tests passed unless they were actually executed.

Never claim WCAG compliance solely because automated checks pass.

---

## 17. Design Reference Standards

Google Stitch references are the source of truth for approved page design.

### Implementation requirements

- Inspect the relevant Stitch page before implementing it.
- Follow its intended layout and section hierarchy.
- Preserve typography, spacing, colours, and visual composition.
- Use approved local assets.
- Preserve meaningful interactions.
- Adapt designs responsively without changing their identity.

Do not invent additional sections or redesign approved layouts without an explicit requirement.

When a reference contains placeholder content, use only verified VASP information or clearly identified conceptual content.

---

## 18. Development Workflow

Follow this workflow for frontend tasks:

1. Inspect the existing project and relevant documentation.
2. Review the corresponding Stitch reference.
3. Identify the exact files that require changes.
4. Check whether an existing shared component can be reused.
5. Implement the smallest maintainable solution.
6. Follow design tokens and accessibility requirements.
7. Verify responsive behavior.
8. Run TypeScript, ESLint, and production build.
9. Review the final changes.
10. Report modified files, completed work, and verification results.

### Scope control

- Do not redesign unrelated pages.
- Do not restructure folders without a genuine need.
- Do not add dependencies unnecessarily.
- Do not duplicate existing shared functionality.
- Do not introduce speculative features.
- Keep changes focused on the requested task.

---

## 19. Final Engineering Principles

Every VASP Collective frontend implementation should follow these principles:

1. **Consistency:** Follow the established design system.
2. **Simplicity:** Avoid unnecessary complexity.
3. **Reusability:** Share components where reuse is meaningful.
4. **Accessibility:** Make functionality usable by everyone.
5. **Performance:** Keep the website fast and efficient.
6. **SEO:** Make pages discoverable and correctly described.
7. **Maintainability:** Keep code understandable and organized.
8. **Accuracy:** Never invent company, founder, or project information.
9. **Responsiveness:** Support all common screen sizes.
10. **Quality:** Verify changes before declaring completion.

---

**Document:** Frontend Development Guide  
**Project:** VASP Collective  
**Scope:** Entire frontend application  
**Standard:** Next.js App Router, TypeScript, Tailwind CSS v4, WCAG 2.2 AA target
