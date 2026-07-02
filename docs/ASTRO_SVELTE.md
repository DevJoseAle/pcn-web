# Astro + Svelte Guide

## Purpose

This document defines how Astro and Svelte should coexist in the PCN web project.

Astro is the default rendering layer.

Svelte is added only when interactivity creates clear product value.

The goal is to keep the website fast, calm and easy to maintain.

---

# Core Principle

Default to Astro.

Add Svelte only when the interface needs client-side behavior.

If a section can be rendered as static markup, it should stay in Astro.

---

# Responsibilities

## Astro owns

- Routing
- Layouts
- Static sections
- SEO
- Content composition
- Content collections
- Performance-first page delivery

## Svelte owns

- Interactive forms
- Search and filters
- Tabs with dynamic state
- Chat UI
- Dynamic schedules
- Progressive disclosure that depends on user input

---

# Decision Rule

Before creating a Svelte component, ask:

1. Does this component need local state?
2. Does it react to user input without a full page reload?
3. Would plain HTML be insufficient or awkward?

If the answer is no, use Astro.

---

# Recommended Structure

```txt
src/
├── pages/
├── layouts/
├── components/
├── features/
│   └── landing/
│       ├── sections/
│       ├── components/
│       ├── data/
│       ├── types/
│       └── utils/
├── config/
├── lib/
└── styles/
```

---

# File Ownership

## Astro files

Use `.astro` for:

- Pages
- Layouts
- Static sections
- Shared UI without client state

## Svelte files

Use `.svelte` for:

- Form widgets
- Filters
- Search surfaces
- Chat interactions
- Stateful composite controls

---

# Page Composition

Pages must stay thin.

Example:

```astro
---
import MarketingLayout from "@/layouts/MarketingLayout.astro";
import HeroSection from "@/features/landing/sections/HeroSection.astro";
import BenefitsSection from "@/features/landing/sections/BenefitsSection.astro";
import VetSearchSection from "@/features/landing/sections/VetSearchSection.astro";
---

<MarketingLayout
  title="PetCareNow"
  description="Everything your pet needs, in one place."
>
  <HeroSection />
  <BenefitsSection />
  <VetSearchSection />
</MarketingLayout>
```

Pages should not contain large UI blocks or business logic.

---

# Hydration Strategy

Hydration must be intentional.

Use the lightest client directive that solves the need.

## Preferred directives

`client:load`

Use when the interaction is required immediately on page load.

Examples:

- Primary search widget
- Critical form validation

`client:visible`

Use for below-the-fold interactions.

Examples:

- Veterinary inquiry widget
- Secondary filter panel

`client:idle`

Use for non-critical enhancements.

Examples:

- Personalization helpers
- Low-priority progressive widgets

`client:only="svelte"`

Use only when the component truly cannot render meaningfully on the server.

Avoid this by default.

---

# Performance Rules

- Never hydrate static cards.
- Never hydrate decorative UI.
- Keep above-the-fold JavaScript minimal.
- Prefer CSS for motion before JavaScript.
- Split interactions into smaller islands when possible.

PCN should feel light on first load.

---

# Data Flow

Prefer static data for marketing sections.

Example:

```ts
export const benefits = [
  {
    title: "Never miss an important reminder",
    description: "Keep vaccines, medication and checkups organized in one place.",
  },
];
```

Pass data from Astro to Svelte when needed through typed props.

Avoid introducing shared client stores unless the feature clearly needs them.

---

# State Rules

Use the smallest state scope possible.

Preferred order:

1. Static data
2. Local component state
3. URL state
4. Shared state

For MVP marketing work, local state should be enough most of the time.

---

# Forms

Forms should use Svelte only when they require:

- Inline validation
- Multi-step interaction
- Dynamic fields
- Interactive success and error states

If a form is simple and static, Astro markup is acceptable.

Do not connect forms to a backend unless explicitly approved.

---

# Accessibility

Svelte interactivity must preserve accessibility.

Minimum requirements:

- Semantic controls
- Keyboard support
- Focus visibility
- Labels for every field
- Proper button states
- Announced errors when useful

Do not use div-based fake buttons.

---

# TypeScript Rules

Use strict typing in both Astro and Svelte.

Avoid `any`.

Type:

- Props
- Data contracts
- Form values
- Events when useful

Example:

```ts
export type VetCard = {
  name: string;
  city: string;
  specialties: string[];
};
```

---

# Imports

Prefer aliases when configured.

Example:

```ts
import Button from "@/components/ui/Button.astro";
```

Avoid deep relative imports when there is a clearer path.

---

# When Not To Use Svelte

Do not use Svelte for:

- Hero copy
- Static benefits grids
- Testimonials
- Pricing cards
- Trust blocks
- Footer
- Legal pages

Static content belongs in Astro.

---

# Testing Expectations

Test interactive behavior, not static markup volume.

Good test targets:

- Form validation
- Search filtering
- Open and close states
- Keyboard behavior
- CTA visibility changes

Do not over-test static layout fragments.

---

# Final Principle

Astro protects clarity and performance.

Svelte adds focused interactivity where it improves the experience.

If a choice makes the site heavier without making pet care simpler, do not add it.
