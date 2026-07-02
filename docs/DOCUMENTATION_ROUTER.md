# Documentation Router

## Purpose

This document tells the agent which documentation to read depending on the task.

Do not read every document.

Read only what is required for the current task.

The goal is to reduce context noise and keep implementation focused.

---

# Default Rule

For every task, start with:

```txt
AGENTS.md
```

Then read only the documents listed for the task type.

---

# Task Routing

## Understanding the product

Read:

```txt
docs/PROJECT.md
docs/CONTENT_STRATEGY.md
```

Use when the task involves:

- Product vision
- Business positioning
- Landing messaging
- Target audience
- MVP scope
- Future roadmap

---

## Working on architecture

Read:

```txt
docs/ARCHITECTURE.md
docs/ASTRO_SVELTE.md
```

Use when the task involves:

- Folder structure
- Feature organization
- Page structure
- Component ownership
- Astro vs Svelte decisions
- Hydration strategy

---

## Working on landing UI

Read:

```txt
docs/ARCHITECTURE.md
docs/DESIGN_LANGUAGE.md
docs/DESIGN_SYSTEM.md
docs/CONTENT_STRATEGY.md
docs/specs/landing.md
```

Use when the task involves:

- Hero section
- Benefits section
- How it works
- Veterinary section
- Pricing section
- CTA section
- Marketing layout

---

## Working on copywriting

Read:

```txt
docs/CONTENT_STRATEGY.md
docs/PROJECT.md
```

Use when the task involves:

- Headlines
- Subheadlines
- CTA text
- Pricing copy
- FAQ copy
- Blog copy
- Veterinary messaging
- Tutor messaging

---

## Working on design

Read:

```txt
docs/DESIGN_LANGUAGE.md
docs/DESIGN_SYSTEM.md
```

Use when the task involves:

- Visual style
- Layout spacing
- Colors
- Typography
- Cards
- Buttons
- Icons
- Shadows
- Images
- Motion

---

## Working on shared components

Read:

```txt
docs/ARCHITECTURE.md
docs/DESIGN_SYSTEM.md
docs/ACCESSIBILITY.md
```

Use when the task involves:

- Button
- Card
- Badge
- Container
- Header
- Footer
- SectionHeader
- Shared layout components

Ask for approval before changing existing shared components.

---

## Working on Astro pages

Read:

```txt
docs/ARCHITECTURE.md
docs/ASTRO_SVELTE.md
docs/SEO.md
```

Use when the task involves:

- Creating pages
- Editing routes
- Page composition
- Layout usage
- Static rendering
- SEO metadata

Ask for approval before changing routing structure.

---

## Working on Svelte interactivity

Read:

```txt
docs/ASTRO_SVELTE.md
docs/ARCHITECTURE.md
docs/TESTING.md
docs/ACCESSIBILITY.md
```

Use when the task involves:

- Interactive forms
- Search
- Filters
- Chat UI
- Schedule UI
- Dynamic pricing
- Client-side state

Use Svelte only when interactivity is required.

---

## Working on SEO

Read:

```txt
docs/SEO.md
docs/CONTENT_STRATEGY.md
docs/PROJECT.md
```

Use when the task involves:

- Meta title
- Meta description
- Open Graph
- Canonical URLs
- Sitemap
- Robots
- Blog structure
- Content optimization

---

## Working on accessibility

Read:

```txt
docs/ACCESSIBILITY.md
docs/DESIGN_SYSTEM.md
```

Use when the task involves:

- Semantic HTML
- Keyboard navigation
- Focus states
- Alt text
- Color contrast
- Form labels
- ARIA usage

---

## Working on testing

Read:

```txt
docs/TESTING.md
docs/ARCHITECTURE.md
```

Use when the task involves:

- Component tests
- Rendering tests
- Interaction tests
- Accessibility tests
- Test strategy

---

## Working on content collections

Read:

```txt
docs/ASTRO_SVELTE.md
docs/CONTENT_STRATEGY.md
docs/SEO.md
```

Use when the task involves:

- Blog
- Guides
- FAQ
- Legal content
- Astro content collections

---

## Working on veterinary landing section

Read:

```txt
docs/PROJECT.md
docs/CONTENT_STRATEGY.md
docs/DESIGN_LANGUAGE.md
docs/specs/landing.md
```

Use when the task involves the public-facing veterinary section inside the landing.

Important:

Do not position PCN as veterinary ERP.

Do not mention clinical management.

Do not mention patient management.

Focus on:

- Visibility
- Profile
- Services
- Opening hours
- Chat
- New clients

---

## Working on veterinary portal profile

Read:

```txt
docs/ARCHITECTURE.md
docs/DESIGN_SYSTEM.md
docs/ACCESSIBILITY.md
docs/specs/vet-profile.md
```

Use when the task involves:

- Clinic profile
- Clinic information
- Services
- Specialties
- Doctors
- Public profile preview

---

## Working on veterinary portal chat

Read:

```txt
docs/ARCHITECTURE.md
docs/ASTRO_SVELTE.md
docs/DESIGN_SYSTEM.md
docs/ACCESSIBILITY.md
docs/specs/vet-chat.md
```

Use when the task involves:

- Chat UI
- Message list
- Conversation preview
- Empty states
- Input field
- Chat interactions

Do not implement backend realtime unless explicitly requested.

Use mocked data unless approved.

---

## Working on veterinary portal schedule

Read:

```txt
docs/ARCHITECTURE.md
docs/ASTRO_SVELTE.md
docs/DESIGN_SYSTEM.md
docs/ACCESSIBILITY.md
docs/specs/vet-schedule.md
```

Use when the task involves:

- Opening hours
- Availability
- Schedule editor
- Closed days
- Emergency hours
- Public schedule display

Do not implement full appointment booking unless explicitly requested.

---

## Working on pricing

Read:

```txt
docs/CONTENT_STRATEGY.md
docs/DESIGN_SYSTEM.md
docs/specs/landing.md
```

Use when the task involves:

- Pricing cards
- Plan names
- Plan benefits
- Tutor plans
- Veterinary plans
- CTA strategy

---

## Working on forms

Read:

```txt
docs/ASTRO_SVELTE.md
docs/DESIGN_SYSTEM.md
docs/ACCESSIBILITY.md
docs/TESTING.md
```

Use when the task involves:

- Contact forms
- Registration forms
- Newsletter forms
- Search forms
- Veterinary signup forms

Do not connect forms to backend unless approved.

---

# Feature Spec Rule

When working on a specific feature, read only that feature spec.

Examples:

```txt
docs/specs/landing.md
docs/specs/vet-profile.md
docs/specs/vet-chat.md
docs/specs/vet-schedule.md
```

Never load all specs at once.

---

# Implementation Flow

Before coding:

```txt
1. Identify task type
2. Read AGENTS.md
3. Read DOCUMENTATION_ROUTER.md
4. Read only the required docs
5. Create a short plan
6. Implement
7. Test
8. Summarize changes
```

---

# If Unsure

If the task does not clearly match a route:

Read:

```txt
docs/PROJECT.md
docs/ARCHITECTURE.md
```

Then ask for clarification before implementing.

---

# Approval Required

Always ask for approval before:

- Reading unrelated documentation
- Installing dependencies
- Changing routing
- Changing architecture
- Adding backend integration
- Adding authentication
- Adding payments
- Adding AI
- Adding clinical features
- Adding new global patterns
- Deleting files
- Renaming folders