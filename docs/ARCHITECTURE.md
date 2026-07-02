# PetCareNow Web Architecture

## Purpose

This document defines the technical architecture for the PetCareNow web project.

The goal is to keep the codebase:

- Clear
- Scalable
- Easy to navigate
- Easy to maintain
- Friendly for AI-assisted development
- Consistent with the product vision

This project uses Astro as the main framework and Svelte only where interactivity is required.

---

# Stack

- Astro
- Svelte
- TypeScript
- TailwindCSS

---

# Architecture Style

Use **feature-first architecture**.

The project should be organized by product areas, not by technical layers only.

This makes the codebase easier to scale as PCN grows from a landing page into a veterinary portal and future ecosystem.

---

# Root Structure

```txt
src/
├── pages/
├── layouts/
├── components/
├── features/
├── content/
├── config/
├── lib/
├── styles/
└── assets/
```

---

# Folder Responsibilities

## `pages/`

Reserved for Astro routing.

Pages should be thin.

A page should only:

- Import a layout
- Import feature sections
- Compose the page
- Provide basic SEO metadata

Example:

```astro
---
import MarketingLayout from "@/layouts/MarketingLayout.astro";
import HeroSection from "@/features/landing/sections/HeroSection.astro";
import BenefitsSection from "@/features/landing/sections/BenefitsSection.astro";
import VeterinarySection from "@/features/landing/sections/VeterinarySection.astro";
---

<MarketingLayout title="PetCareNow">
  <HeroSection />
  <BenefitsSection />
  <VeterinarySection />
</MarketingLayout>
```

Do not place large UI blocks directly inside pages.

Do not place business logic inside pages.

---

## `layouts/`

Reserved for reusable page structures.

Examples:

```txt
layouts/
├── MarketingLayout.astro
├── PortalLayout.astro
└── BlogLayout.astro
```

Layouts may include:

- Header
- Footer
- SEO metadata
- Page wrapper
- Global structure

Layouts must not contain feature-specific logic.

---

## `components/`

Reserved for shared reusable components.

```txt
components/
├── ui/
├── layout/
├── icons/
└── shared/
```

Examples:

```txt
components/ui/Button.astro
components/ui/Card.astro
components/ui/Badge.astro
components/layout/Header.astro
components/layout/Footer.astro
components/layout/Container.astro
```

Use this folder only when a component is reused across multiple features.

Feature-specific components must stay inside their feature.

---

## `features/`

Main product area.

Each feature owns its own sections, components, data, types and utilities.

Recommended structure:

```txt
features/
└── landing/
    ├── sections/
    ├── components/
    ├── data/
    ├── types/
    ├── utils/
    └── index.ts
```

Example:

```txt
features/
├── landing/
├── pricing/
├── veterinary/
├── blog/
└── portal/
```

---

## `content/`

Reserved for Astro Content Collections.

Use it for content-driven pages.

Examples:

```txt
content/
├── blog/
├── guides/
├── legal/
└── faq/
```

Use `content/` when the information behaves like editorial content.

Do not place UI components here.

---

## `config/`

Reserved for application-level configuration.

Examples:

```txt
config/
├── site.config.ts
├── navigation.config.ts
├── seo.config.ts
└── social.config.ts
```

Configuration should be static and reusable.

---

## `lib/`

Reserved for shared utilities and infrastructure.

Examples:

```txt
lib/
├── seo/
├── analytics/
├── formatters/
└── validators/
```

Use `lib/` only for generic reusable logic.

Feature-specific utilities should live inside the feature.

---

## `styles/`

Reserved for global styles.

Examples:

```txt
styles/
├── global.css
└── tokens.css
```

Avoid placing component-specific styles here.

Prefer Tailwind utility classes.

---

## `assets/`

Reserved for static assets used by the application.

Examples:

```txt
assets/
├── images/
├── icons/
├── logos/
└── illustrations/
```

---

# Feature Structure

Each feature should follow this structure when needed:

```txt
feature-name/
├── sections/
├── components/
├── data/
├── types/
├── utils/
└── index.ts
```

Not every feature needs every folder.

Only create folders when they are useful.

---

## `sections/`

Large page sections.

Examples:

```txt
HeroSection.astro
BenefitsSection.astro
HowItWorksSection.astro
VeterinarySection.astro
PricingSection.astro
```

Sections can compose shared UI and feature-specific components.

---

## `components/`

Small reusable components used only by that feature.

Examples:

```txt
BenefitCard.astro
PricingCard.astro
VetProfilePreview.astro
FloatingReminderCard.astro
```

---

## `data/`

Static content used by the feature.

Examples:

```txt
landing.data.ts
benefits.data.ts
pricing.data.ts
faq.data.ts
```

Prefer data files when rendering repeated UI.

Do not hardcode repeated content directly in components.

---

## `types/`

Feature-specific TypeScript types.

Examples:

```txt
landing.types.ts
pricing.types.ts
vet.types.ts
```

---

## `utils/`

Pure helper functions used only by that feature.

Avoid placing shared utilities here.

---

## `index.ts`

Optional public exports for the feature.

Use only when it improves import clarity.

---

# Astro vs Svelte Rules

## Use Astro for:

- Static sections
- Layouts
- SEO
- Blog pages
- Landing page sections
- Pricing cards
- Static marketing content
- Content collections

## Use Svelte for:

- Forms
- Search
- Filters
- Chat widgets
- Interactive schedules
- Dynamic UI states
- Client-side interactions

## Do not use Svelte for:

- Static cards
- Static sections
- Static headers
- Static pricing blocks
- Pure layout components

Default to Astro.

Use Svelte only when interactivity justifies it.

---

# Client Hydration Rules

Svelte components must be hydrated intentionally.

Use Astro client directives only when needed.

Examples:

```astro
<VetSearch client:load />
<ChatWidget client:visible />
<ScheduleEditor client:only="svelte" />
```

Guidelines:

- Use `client:load` only for immediately required interactivity.
- Use `client:visible` for below-the-fold widgets.
- Use `client:idle` for non-critical interactivity.
- Avoid unnecessary hydration.
- Never hydrate static components.

---

# Routing Rules

Routes live in `src/pages`.

Example:

```txt
pages/
├── index.astro
├── para-veterinarias.astro
├── precios.astro
├── blog/
│   ├── index.astro
│   └── [slug].astro
└── portal/
    ├── index.astro
    ├── perfil.astro
    ├── chat.astro
    └── horarios.astro
```

Routes should remain stable.

Ask for approval before changing the routing structure.

---

# Landing Architecture

The landing page should be composed from feature sections.

Recommended structure:

```txt
features/
└── landing/
    ├── sections/
    │   ├── HeroSection.astro
    │   ├── VetSearchSection.astro
    │   ├── BenefitsSection.astro
    │   ├── HowItWorksSection.astro
    │   ├── VeterinarySection.astro
    │   ├── TrustSection.astro
    │   ├── PricingSection.astro
    │   └── FinalCTASection.astro
    ├── components/
    │   ├── BenefitCard.astro
    │   ├── FloatingCard.astro
    │   ├── PricingCard.astro
    │   └── AppMockup.astro
    ├── data/
    │   ├── landing.data.ts
    │   ├── benefits.data.ts
    │   └── pricing.data.ts
    └── types/
        └── landing.types.ts
```

---

# Veterinary Portal Architecture

The veterinary portal MVP should remain simple.

It should only support:

- Clinic profile
- Services
- Doctors
- Opening hours
- Chat for questions

Recommended structure:

```txt
features/
└── veterinary-portal/
    ├── sections/
    ├── components/
    ├── data/
    ├── types/
    └── utils/
```

Do not implement:

- Patient management
- Prescriptions
- Medical records
- Billing
- Inventory
- Clinical workflow
- Software integrations

---

# Data Rules

Use static data files for repeated content.

Example:

```ts
export const benefits = [
  {
    title: "Recordatorios inteligentes",
    description: "Nunca olvides vacunas, medicamentos o controles importantes.",
    icon: "bell",
  },
];
```

Benefits:

- Cleaner components
- Easier content updates
- Better consistency
- Easier testing

---

# TypeScript Rules

Use strict TypeScript.

Avoid `any`.

Prefer explicit types for:

- Props
- Data arrays
- Config files
- Component contracts

Example:

```ts
export type Benefit = {
  title: string;
  description: string;
  icon: string;
};
```

---

# Import Rules

Use aliases when configured.

Preferred:

```ts
import Button from "@/components/ui/Button.astro";
```

Avoid deep, unclear relative imports:

```ts
import Button from "../../../../components/ui/Button.astro";
```

---

# Component Design Rules

Components should be:

- Small
- Focused
- Reusable
- Easy to read

Avoid components longer than necessary.

Split when a component becomes hard to scan.

---

# State Rules

Avoid global state unless necessary.

For the landing, prefer:

- Static data
- Local Svelte state
- URL state only when useful

Do not introduce stores unless the feature clearly requires them.

---

# Backend Rules

No backend integration in the landing MVP unless explicitly requested.

Do not add:

- Supabase
- Auth
- Payments
- Realtime
- Chat backend

without approval.

Use mocked data for now.

---

# SEO Rules

Every public page should define:

- Title
- Description
- Canonical URL when available
- Open Graph image when available

SEO should be handled through shared layout or SEO utility.

---

# Accessibility Rules

All UI should be accessible.

Minimum requirements:

- Semantic HTML
- Proper heading hierarchy
- Alt text for images
- Keyboard-accessible buttons and links
- Visible focus states
- Sufficient contrast
- Buttons used for actions
- Links used for navigation

---

# Testing Philosophy

Test what matters.

For MVP landing:

- Validate rendering
- Validate links
- Validate core interactive components
- Validate forms when implemented
- Validate accessibility basics

Do not over-test static markup.

---

# Performance Rules

Astro should ship minimal JavaScript.

Rules:

- Avoid unnecessary Svelte hydration.
- Optimize images.
- Use responsive images when possible.
- Avoid heavy dependencies.
- Avoid animation libraries unless approved.
- Keep above-the-fold content fast.

---

# Copywriting Rules

Content must follow:

```txt
docs/CONTENT_STRATEGY.md
```

Do not write copy that positions PCN as a clinical system.

Use benefit-first communication.

---

# Design Rules

UI must follow:

```txt
docs/DESIGN_LANGUAGE.md
docs/DESIGN_SYSTEM.md
```

The product should feel:

- Calm
- Premium
- Friendly
- Trustworthy
- Modern

---

# Approval Required

Ask for approval before:

- Installing dependencies
- Changing architecture
- Changing routing
- Adding backend integration
- Adding authentication
- Adding payments
- Adding AI features
- Adding clinical features
- Moving shared components
- Creating new global patterns
- Deleting files
- Renaming feature folders

---

# Final Principle

The architecture should protect the product vision.

PCN should grow into an ecosystem without becoming messy, heavy or confusing.

Build simple first.

Expand only when the product proves the need.