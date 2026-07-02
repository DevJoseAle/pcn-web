# Testing

## Purpose

This document defines the testing philosophy for PCN web.

The goal is not to maximize test count.

The goal is to protect the experience that matters.

PCN should feel reliable, clear and calm across marketing pages and interactive features.

---

# Testing Philosophy

Test behavior, not implementation trivia.

Prefer tests that protect:

- Rendering of key content
- Important user flows
- Critical interactivity
- Accessibility basics
- High-risk logic

Avoid over-testing static markup that is unlikely to break meaningfully.

---

# Priority Order

1. Critical user flows
2. Interactive components
3. Shared UI foundations
4. Page rendering basics
5. Utility logic

---

# What To Test

## Marketing pages

Test:

- Core sections render
- Primary CTAs exist and point to the correct place
- Key copy appears when it matters
- Layout composition does not break obvious page structure

Do not write fragile tests for every decorative element.

## Interactive Svelte components

Test:

- Input behavior
- Validation
- Open and close states
- Filter logic
- Search results
- Error messaging
- Keyboard interactions

## Shared components

Test:

- Semantic output
- Variant rendering
- Accessible labels where relevant
- Interaction states if applicable

## Utilities

Test pure logic when:

- It transforms user-facing data
- It affects filtering or scoring
- It contains conditional business behavior

---

# What Not To Test Excessively

Avoid spending time testing:

- Static spacing
- Exact class lists unless critical
- Simple passthrough markup
- Decorative wrappers

Tests should protect behavior, not lock harmless refactors.

---

# Accessibility Testing

Accessibility is part of normal testing.

At minimum, verify:

- Correct heading structure
- Button and link semantics
- Label presence in forms
- Keyboard usability
- Visible focus assumptions

Where possible, include lightweight automated accessibility checks for interactive areas.

---

# Static Vs Interactive

Astro static content usually needs lighter coverage.

Svelte interactivity needs deeper behavior testing.

This is intentional.

The risk is different.

---

# Recommended Test Types

## Rendering tests

Validate that important sections and interactive states appear correctly.

## Interaction tests

Validate what happens when users click, type, tab and submit.

## Utility tests

Validate pure functions with small focused cases.

## Smoke tests

Validate that key pages still render after structural changes.

---

# Test Data

Use realistic mocked content.

Examples:

- Pet reminders
- Veterinary clinic cards
- Opening hours
- Contact form states

Realistic data makes failures easier to understand.

---

# Error States

Test the states people forget:

- Empty results
- Invalid fields
- No schedule available
- Loading and fallback UI when applicable

PCN should remain calm even when something is missing.

---

# Copy In Tests

It is acceptable to assert important user-facing copy when:

- The message is part of the product promise
- The CTA is critical
- The empty state teaches the user what to do next

Do not make tests brittle by asserting long paragraphs unnecessarily.

---

# Shared Component Changes

When changing shared components, test for regressions because those changes propagate widely.

This is especially important for:

- Button
- Card
- Input
- Header
- Footer
- SectionHeader

---

# Performance Awareness

Testing should support PCN's performance goals.

When adding interactivity, verify:

- Hydration is necessary
- Behavior works with the selected client directive
- The component is not doing more than needed

---

# MVP Expectation

For the first website version, prioritize:

- Reliable rendering
- CTA correctness
- Form behavior
- Search and filter behavior
- Accessibility basics

This is enough to move quickly without becoming careless.

---

# Final Principle

Test what would genuinely hurt the user experience or product trust if it broke.

If a test does not protect something meaningful, reconsider whether it should exist.
