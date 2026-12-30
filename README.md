# VASP Collective

### Architecture & Spatial Design

**Volume. Axis. Space. Proportion.**

VASP Collective is an architecture and spatial design practice based in Chennai, India. The website presents the studio's identity, design philosophy, selected architectural studies and spatial explorations through a minimal, editorial digital experience.

**Website:** https://vaspcollective.com

---

## Overview

The VASP Collective website is designed as a digital portfolio and studio platform, communicating the practice's architectural approach through carefully structured content, monochromatic visuals, typography and spatial composition.

The experience focuses on:

- Architectural identity and studio presentation.
- Selected works and conceptual studies.
- Project-specific documentation and design exploration.
- Studio philosophy, methodology and practice areas.
- Direct enquiry and contact experience.

## Design Philosophy

The visual direction follows an architectural and editorial language.

- **Minimalism:** Reduced visual elements and purposeful composition.
- **Monochrome:** Black, white, silver and graphite tones.
- **Typography:** Strong typographic hierarchy using modern sans-serif and monospaced fonts.
- **Grid System:** Structured layouts inspired by architectural drawings and documentation.
- **Spatial Composition:** Asymmetrical layouts, proportion and controlled whitespace.
- **Motion:** Restrained transitions and interactions that support the experience.

## Tech Stack

| Technology      | Purpose                    |
| --------------- | -------------------------- |
| Next.js 16      | Application framework      |
| React           | Component-based UI         |
| TypeScript      | Type safety                |
| Tailwind CSS v4 | Styling                    |
| Framer Motion   | Animations and transitions |
| Lucide React    | Icons                      |
| Next.js Image   | Image optimization         |

## Website Structure

| Route           | Description                                |
| --------------- | ------------------------------------------ |
| `/`             | Homepage and studio introduction           |
| `/works`        | Selected works and architectural studies   |
| `/works/[slug]` | Individual project detail pages            |
| `/studio`       | Studio profile, philosophy and methodology |
| `/contact`      | Enquiry and contact page                   |

## Project Architecture

The project follows a feature-oriented structure, keeping page sections, components and content organized separately.

```text
vasp-collective/
│
├── public/
│   ├── brand/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── works/
│   │   ├── studio/
│   │   ├── contact/
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   │
│   ├── content/
│   │   ├── home/
│   │   ├── projects/
│   │   └── site/
│   │
│   ├── config/
│   │   └── seo.ts
│   │
│   ├── features/
│   │   ├── home/
│   │   └── project-detail/
│   │
│   ├── studio/
│   ├── contact/
│   ├── works/
│   │
│   ├── shared/
│   │   ├── components/
│   │   └── lib/
│   │
│   └── styles/
│
├── package.json
├── tsconfig.json
└── README.md
```

_The structure above is a high-level overview. Refer to the repository for the complete implementation._

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the project:

```bash
cd vasp-collective
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SITE_URL=https://vaspcollective.com
```

For local development, you can use:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

TypeScript validation:

```bash
npx tsc --noEmit
```

## SEO & Performance

The website includes:

- Centralized SEO configuration.
- Page-specific metadata.
- Dynamic project metadata.
- Canonical URLs.
- Open Graph metadata.
- Twitter Card metadata.
- Organization structured data.
- Project structured data.
- `robots.txt`.
- Dynamic XML sitemap.
- Search engine indexing controls for internal system pages.

## Verification

The current implementation has successfully passed:

| Verification                  | Status |
| ----------------------------- | ------ |
| TypeScript validation         | Passed |
| Next.js production build      | Passed |
| Static route generation       | Passed |
| Dynamic project routes        | Passed |
| SEO metadata implementation   | Passed |
| Robots and sitemap generation | Passed |

## Deployment

The application can be deployed using a platform that supports Next.js, such as Vercel.

Recommended deployment configuration:

1. Connect the GitHub repository.
2. Configure the production environment variable `NEXT_PUBLIC_SITE_URL`.
3. Use the standard Next.js build command:

   ```bash
   npm run build
   ```

4. Configure the production domain:

   `https://vaspcollective.com`

5. Verify the deployed pages, metadata, images, favicon and sitemap.

### Remaining Brand Assets

- Dedicated `favicon.ico`.
- Dedicated 1200 × 630 Open Graph preview image.
- Optional Apple touch icon.

## Project Status

The main website implementation is complete, with the production build and TypeScript checks passing.

Further improvements can include additional project documentation, brand assets, content updates and production refinements.

---

## Credits

**VASP Collective**  
Architecture & Spatial Design

Chennai, India

**Volume. Axis. Space. Proportion.**

Website: https://vaspcollective.com

Instagram: [@vaspcollective](https://www.instagram.com/vaspcollective/)

---

© VASP Collective. All rights reserved.
