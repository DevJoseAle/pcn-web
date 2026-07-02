# Spec Driven Development

## Purpose

This document defines how work should move from idea to implementation in PCN web.

The purpose is to reduce improvisation, keep communication consistent and protect product direction.

Every meaningful feature should begin with a specification.

---

# Workflow

All work follows:

```txt
SPEC
↓
PLAN
↓
IMPLEMENTATION
↓
TEST
↓
SUMMARY
```

Do not jump into implementation before the problem is clear.

---

# Why Specs Matter

Specs help us:

- Clarify the problem
- Protect scope
- Align product and design
- Preserve consistent messaging
- Reduce rework
- Make AI-assisted development more reliable

---

# When A Spec Is Required

Create or update a spec when the work includes:

- A new page
- A new feature area
- A meaningful interaction flow
- A new section with product implications
- Shared component changes with broad impact

Small copy fixes or visual polish may not require a new spec.

---

# Spec Structure

Each spec should be practical and short enough to use.

Recommended structure:

## Purpose

What this feature or page is trying to achieve.

## Audience

Who this is for.

## Goals

What success looks like.

## Non Goals

What is intentionally excluded.

## Content And Messaging

How the feature should speak.

## UX Requirements

What the user should be able to do.

## UI Structure

How the page or feature is organized.

## States

Default, empty, error, loading or success states when relevant.

## Accessibility

Key accessibility requirements.

## SEO

If the feature is public and indexable.

## Analytics Or Success Signals

What we want to measure.

---

# Spec Writing Principles

Specs should be:

- Clear
- Practical
- Human-readable
- Outcome-focused
- Small enough to maintain

Avoid:

- Overly abstract language
- Engineering-only framing
- Huge technical essays

---

# Relationship To Other Docs

Specs do not replace the core docs.

Specs must align with:

- `AGENTS.md`
- `docs/PROJECT.md`
- `docs/ARCHITECTURE.md`
- `docs/CONTENT_STRATEGY.md`
- `docs/DESIGN_LANGUAGE.md`
- `docs/DESIGN_SYSTEM.md`

Core docs define the rules.

Specs define the feature-specific application of those rules.

---

# Scope Control

Every spec should protect scope.

Include a `Non Goals` section whenever a feature could be misunderstood.

This is especially important for veterinary-facing work so the product is not framed as:

- ERP
- Clinical management
- Patient administration
- Billing software

---

# Planning From A Spec

Before implementation:

1. Read the relevant spec
2. Identify the minimal deliverable
3. Break work into small steps
4. Confirm dependencies or approvals if needed
5. Implement only the approved scope

---

# Updating Specs

Update a spec when:

- Scope changes
- Messaging changes
- UX flow changes
- A new state or requirement appears

Do not let implementation drift silently away from the documented intent.

---

# File Location

Feature specs belong in:

```txt
docs/specs/
```

Examples:

- `docs/specs/landing.md`
- `docs/specs/vet-profile.md`
- `docs/specs/vet-chat.md`
- `docs/specs/vet-schedule.md`

Read only the spec needed for the task.

---

# Definition Of Ready

Work is ready to implement when:

- The audience is clear
- The goal is clear
- Scope is bounded
- Key states are defined
- Required docs are identified

If those are missing, the spec probably needs refinement.

---

# Definition Of Done

Work is not done when the code merely exists.

It is done when:

- The implementation matches the spec
- The result respects product positioning
- The required states are covered
- The relevant testing is completed
- The summary explains what changed

---

# Final Principle

Specs exist to keep the product intentional.

If implementation starts to drift, return to the spec before adding more code.
