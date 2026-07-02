# Accessibility

## Purpose

This document defines the baseline accessibility rules for PCN web.

Accessibility is part of product quality.

It is not an optional finishing step.

The goal is to make pet care information understandable and usable for as many people as possible.

---

# Core Principle

Every user should be able to:

- Understand the interface
- Navigate without confusion
- Complete key actions
- Access content on different devices and abilities

If an interaction depends on precision, speed or visual guessing, redesign it.

---

# Semantic HTML

Use semantic elements first.

Prefer:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `footer`
- `button`
- `label`
- `input`

Avoid div-based UI when a semantic element already exists.

---

# Heading Hierarchy

Pages must use a logical heading order.

Rules:

- One `h1` per page
- Use headings to reflect structure
- Do not skip levels for styling reasons alone

Good hierarchy makes scanning easier for everyone.

---

# Keyboard Accessibility

All interactive elements must be reachable and usable by keyboard.

Minimum expectations:

- Logical tab order
- Visible focus states
- Enter and Space work where expected
- Modals and overlays manage focus properly
- No keyboard traps

If a component cannot be used without a mouse, it is not done.

---

# Focus States

Focus must always be visible.

Rules:

- Do not remove outlines without replacing them
- Ensure strong contrast
- Preserve focus clarity on buttons, links, inputs and custom controls

Focus styling should feel branded, not hidden.

---

# Links And Buttons

Use the correct element for the correct job.

Use links for:

- Navigation
- Route changes
- External destinations

Use buttons for:

- Open and close actions
- Form submission
- Dynamic interface changes

Do not fake one with the other.

---

# Forms

All forms must include:

- A visible label
- Clear instructions when needed
- Associated error messages
- Helpful success or completion state

Rules:

- Placeholder text does not replace a label
- Required fields should be obvious
- Errors should be specific and calm
- Use `aria-describedby` when supporting text or errors are connected to a field

---

# Error Communication

Errors should reduce confusion, not create alarm.

Bad:

- Invalid input

Better:

- Please enter a valid email address.

When possible, explain how to recover.

---

# Color And Contrast

Text and controls need sufficient contrast.

Rules:

- Do not rely on low-contrast muted text for important content
- Do not communicate state with color alone
- Use text, icons or structure in addition to color

Calm does not mean faint.

---

# Touch Targets

Controls must be comfortably tappable on mobile.

Prefer generous target sizes and spacing.

Avoid tiny close icons, crowded filter chips and tightly packed links.

---

# Images

All meaningful images need alt text.

Rules:

- Use descriptive alt text when the image conveys content
- Use empty alt text for decorative images
- Do not repeat nearby captions unnecessarily

Example:

- Good: `Golden retriever resting during a veterinary checkup`
- Bad: `image`

---

# Motion

Motion should respect users who prefer reduced motion.

Rules:

- Avoid heavy autoplay motion
- Keep transitions subtle
- Respect `prefers-reduced-motion`

Animations should never hide information or block task completion.

---

# Dynamic UI

Interactive Svelte components must remain accessible.

Examples:

- Expandable areas should expose state
- Dialogs should trap focus correctly
- Tabs should support keyboard navigation
- Live status updates should be announced only when useful

Use ARIA only when semantic HTML is not enough.

---

# Content Readability

Write for comprehension.

Guidelines:

- Short paragraphs
- Clear labels
- Simple language
- Minimal jargon
- Helpful CTAs

This aligns with PCN's calm and human communication goals.

---

# Tables

Avoid large dense tables in public marketing pages.

If tabular information is necessary:

- Use proper table semantics
- Keep labels clear
- Ensure responsive readability

Prefer cards when they communicate better.

---

# Accessibility For Shared Components

Every shared component should be reviewed for:

- Semantic correctness
- Keyboard use
- Focus visibility
- Contrast
- Screen reader clarity

Shared mistakes multiply quickly.

---

# Testing Expectations

At minimum, verify:

- Keyboard navigation
- Visible focus
- Form labels
- Heading order
- Link and button semantics
- Basic screen reader assumptions

Accessibility testing should be part of normal implementation, not a final audit only.

---

# Final Principle

PCN exists to make pet care feel simpler and more confident.

If the interface excludes or confuses people, it breaks that promise.
