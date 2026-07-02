# Landing Spec

## Purpose

Define the public landing experience for PCN web.

The landing must introduce PCN as a pet care ecosystem and create two conversion paths:

- Pet owners who should download the app
- Veterinary clinics that should register as partners

---

# Audience

## Primary

Pet owners looking for a better way to organize pet care.

## Secondary

Veterinary clinics that want more visibility and more connections with responsible pet owners.

---

# Goals

- Communicate PCN clearly in less than 10 seconds
- Present PCN as an ecosystem, not a single feature
- Build trust and emotional confidence
- Drive app download intent
- Drive veterinary registration intent
- Balance both audiences equally in the MVP

---

# Non Goals

The landing is not meant to:

- Present PCN as a veterinary ERP
- Explain deep product internals
- Act like a dashboard
- Contain clinical management features
- Become a dense feature inventory

---

# Core Message

Everything your pet needs, in one place.

The landing should reinforce that PCN helps organize care, reduce stress and connect users with trusted professionals.

The initial public version should be written in Spanish.

The architecture should stay ready for future bilingual support.

---

# Visual Direction

The landing should follow the approved reference direction:

- Almost-white global gradient background
- Large rounded cards
- Green primary CTAs
- Purple as a secondary accent
- Clean premium spacing
- App-like previews inside the hero and veterinary section
- Calm, bright and human presentation

If final brand assets are missing, the first implementation may use product-faithful placeholders without breaking the overall tone.

---

# Recommended Page Structure

## 1. Hero

Purpose:

Explain what PCN is, why it matters and what to do next.

Includes:

- Main headline
- Supportive subheadline
- Primary CTA
- Secondary CTA when useful
- Visual that suggests ecosystem, care and calm
- Download badges or platform indicators when useful

## 2. Benefits For Pet Owners

Purpose:

Explain outcomes, not feature names.

Examples:

- Never forget an important vaccine
- Keep your pet's story organized
- Know what comes next
- Discover trusted veterinary support

## 3. How It Works

Purpose:

Show simple steps with minimal cognitive load.

Examples:

- Add your pet
- Organize key information
- Receive reminders and discover help

The flow should stay simple and visual.

## 4. Veterinary Discovery Or Trust Section

Purpose:

Show that PCN helps users connect with trusted clinics.

This can be merged with a trust-oriented product section if the composition feels cleaner.

## 5. Veterinary Partner Section

Purpose:

Explain the clinic-facing value without sounding like management software.

Focus on:

- Visibility
- Services
- Schedules
- Questions through chat

This section should feel like a parallel conversion path, not a side note.

## 6. Social Proof Or Trust Section

Purpose:

Reduce hesitation through reassurance.

Possible elements:

- Testimonials
- Real veterinary profiles
- Product principles
- Future-facing trust statements

## 7. Final CTA

Purpose:

Present one clear next action with calm confidence.

The final CTA may present both conversion paths if hierarchy remains obvious.

---

# UX Requirements

The page should allow users to:

- Understand PCN quickly
- Identify whether PCN is for them
- Move toward app download
- Move toward clinic registration
- Continue exploring without confusion

The page should feel light and mobile-first.

The first implementation should remain static.

No interactive widgets are required for the MVP landing.

---

# UI Requirements

- Spacious layout
- Strong heading hierarchy
- One clear primary action per section
- Large-radius cards
- Soft shadows
- Warm and premium presentation
- Real or realistic pet-centered imagery
- Clear desktop navigation with separate destination pages
- Footer with product, resources and company links

The implementation should prepare public routing for:

- `/`
- `/como-funciona`
- `/para-tutores`
- `/para-veterinarias`
- `/precios`
- `/blog`
- `/contacto`
- future public veterinary route `/vet/clinica/[id]`

Avoid crowded comparisons and dashboard-like blocks.

---

# Content Requirements

Copy must:

- Be benefit-first
- Use simple language
- Reinforce calm and confidence
- Avoid technical and medical jargon

Do not list features without translating them into user outcomes.

---

# Calls To Action

Preferred CTA language:

- Descargar la app
- Registrar mi veterinaria
- Conocer cómo funciona
- Ver beneficios

Avoid aggressive or pushy marketing phrasing.

---

# States

## Default

The full landing experience renders with all core sections.

## Reduced Content

If some trust content is not ready yet, the page should still feel complete and intentional.

## Mobile

The layout must stack cleanly and preserve breathing room.

## Asset-light

If final photography or polished mockups are not available yet, the page should still feel premium through layout, typography, cards and product-styled placeholders.

---

# Accessibility

The landing must include:

- Semantic sections
- One `h1`
- Clear CTA labels
- Accessible links and buttons
- Meaningful alt text where needed
- Strong contrast and visible focus states

---

# SEO

The landing should define:

- Strong title
- Strong description
- Open Graph metadata
- Clear crawlable structure

The copy should support discovery around pet care organization and trusted veterinary discovery.

Initial SEO should be Spanish-first.

---

# Success Signals

- App download clicks
- Veterinary CTA clicks
- Scroll depth through trust and final CTA sections
- Contact or registration intent

---

# Implementation Notes

- Use Astro for the full landing composition
- Keep Svelte out of the first landing version
- Reuse shared layout and UI primitives
- Keep copy editable through static data files when repeated
- Preserve room for future bilingual expansion

---

# Final Principle

A visitor should leave the landing thinking:

"PCN can help me care for my pet with more confidence."
