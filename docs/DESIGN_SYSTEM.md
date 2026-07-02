# Design System

## Purpose

This document defines the reusable UI foundations for PCN web.

It translates the design language into practical component rules, tokens and interaction patterns.

This is not a visual prison.

It is a system for building a calm, premium and consistent experience.

---

# Principles

The system should always feel:

- Calm
- Spacious
- Friendly
- Trustworthy
- Premium
- Human

Avoid anything that feels:

- Corporate
- Cold
- Dense
- Noisy
- Clinical

---

# Design Tokens

Use CSS variables for shared foundations.

Recommended token groups:

- Colors
- Typography
- Radius
- Shadows
- Spacing
- Motion

Example structure:

```txt
src/styles/
├── tokens.css
└── global.css
```

---

# Color Roles

The system should use roles, not random colors.

## Brand

Primary brand color for high-value emphasis and primary actions.

## Surface

Backgrounds and cards.

## Text

Primary, secondary and muted text roles.

## Accent

Soft supporting highlight.

## Success

Reassurance, healthy state, confirmed action.

## Warning

Attention without panic.

## Danger

Only for true destructive or urgent states.

Coral or red should be rare.

---

# Typography

Typography should feel effortless and clear.

## Heading style

- Large
- Confident
- Clean
- Easy to scan

## Body style

- Comfortable line height
- Medium contrast
- Friendly rhythm

## Rules

- Avoid overly condensed styles.
- Avoid tiny supporting copy.
- Use size shifts to create clear hierarchy.
- Keep paragraphs short.

---

# Spacing

White space is part of the product.

Recommended rhythm:

- Tight: micro alignment only
- Comfortable: default component spacing
- Spacious: section spacing
- Hero: generous vertical rhythm

Every section should breathe.

When in doubt, add calm before adding density.

---

# Radius

Rounded corners are part of the brand expression.

Recommended use:

- Buttons: rounded
- Cards: large radius
- Inputs: soft radius
- Chips and badges: pill or medium radius

Avoid sharp, rigid interfaces.

---

# Shadows

Shadows should separate layers, not decorate them.

Use:

- Soft, diffused shadows
- Low contrast elevation
- Slight increases on hover when useful

Avoid:

- Harsh dark shadows
- Stacked shadow effects
- Heavy neumorphism

---

# Layout

Use a shared container system.

## Container rules

- Keep content centered
- Use generous side padding on mobile
- Expand carefully on desktop
- Preserve readability on wide screens

## Section rules

- Each section should have one clear purpose
- Use consistent top and bottom spacing
- Avoid abrupt density changes between sections

---

# Grid

Prefer simple responsive grids.

Use:

- Single column on mobile
- Two columns when comparison helps
- Three columns only when cards remain spacious

Do not force complex grids for decorative reasons.

---

# Buttons

Buttons must feel helpful and clear.

## Variants

- Primary
- Secondary
- Tertiary
- Ghost

## Rules

- One primary action per section
- Label buttons with outcomes
- Preserve clear focus states
- Keep touch targets comfortable

Examples:

- Download the App
- Find Veterinarians
- Register my Clinic

Avoid generic labels like:

- Submit
- Click here
- Continue

---

# Links

Links are for navigation.

Buttons are for actions.

Do not blur the distinction.

Text links should remain obvious and readable.

---

# Cards

Cards are a core PCN building block.

Each card should include:

- Comfortable padding
- Clear title
- Supporting copy
- Calm background
- Optional subtle border or shadow

Card content should never feel cramped.

---

# Inputs

Inputs should feel calm and trustworthy.

Rules:

- Clear labels
- Helpful placeholder only when needed
- Visible focus
- Error state without panic
- Success state only when useful

Avoid relying on color alone to communicate status.

---

# Badges And Chips

Use badges sparingly.

Good uses:

- Specialty labels
- Status markers
- Trust indicators

Bad uses:

- Visual clutter
- Repeating the same information already obvious in the card

---

# Navigation

Navigation should be simple and predictable.

Recommended behavior:

- Short top-level items
- Clear CTA
- Minimal distractions

Desktop navigation should feel expanded, not overloaded.

---

# Section Headers

Shared section headers should follow one hierarchy:

1. Eyebrow when needed
2. Title
3. Supporting text
4. Optional CTA

Do not stack multiple strong headings in one section intro.

---

# Motion

Motion should reinforce calm.

Preferred:

- Soft fade
- Small rise
- Gentle stagger
- Short transitions

Avoid:

- Large bounces
- Fast spring-heavy motion
- Dramatic parallax
- Decorative animation loops

---

# Imagery

Use imagery that supports trust and warmth.

Preferred:

- Real pets
- Real veterinarians
- Natural environments
- Soft lighting

Avoid:

- Generic stock poses
- Clinical environments
- Staged marketing smiles

---

# Icons

Icons should be:

- Minimal
- Rounded
- Consistent stroke style
- Supportive, not decorative noise

---

# Accessibility Baseline

Every shared component must support:

- Keyboard use
- Focus visibility
- Sufficient contrast
- Semantic structure
- Readable text sizes

This is part of the system, not a later pass.

---

# Shared Components

Expected shared UI primitives:

```txt
components/ui/
├── Button.astro
├── Card.astro
├── Badge.astro
├── Input.astro
└── SectionHeader.astro
```

Expected shared layout pieces:

```txt
components/layout/
├── Container.astro
├── Header.astro
└── Footer.astro
```

Create shared components only when they are reused or clearly foundational.

---

# Final Principle

The design system should make the interface feel simpler, calmer and more consistent.

If a pattern adds noise, remove it.
