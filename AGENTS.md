# PCN Web Agent Guide

## Project

PCN (PetCareNow) is a pet care ecosystem.

The website has two primary goals:

1. Convert pet tutors into app users.
2. Convert veterinary clinics into registered partners.

PCN is **not** a veterinary ERP or clinical management system.

PCN helps pet tutors organize the care of their pets while helping veterinary clinics increase their visibility and connect with new patients.

This repository contains:

- Marketing website
- Future veterinary portal

Technology stack:

- Astro
- Svelte
- TypeScript
- TailwindCSS

---

# Product Vision

PCN is the platform that accompanies pet tutors throughout the life of their pets.

It helps organize daily care, receive reminders, discover trusted veterinarians and, in the future, access every service related to pet wellbeing from a single ecosystem.

The platform should always communicate:

> Everything your pet needs, in one place.

---

# Product Communication

The landing must communicate an ecosystem.

Never communicate only the mobile application.

Never communicate only the veterinary portal.

Both audiences should immediately understand what PCN offers.

## Main Message

Everything your pet needs, in one place.

## Tutor Message

Organize your pet's health, receive intelligent reminders, discover trusted veterinarians and keep everything important together.

## Veterinary Message

Increase your clinic's visibility, showcase your services and connect with thousands of responsible pet owners.

---

# MVP Scope

Current MVP focuses on:

## Pet Tutors

- Download the app
- Pet management
- Health history
- Reminders
- Calendar
- Wellness tracking
- Veterinary discovery

## Veterinary Clinics

- Professional profile
- Services
- Specialties
- Clinic information
- Doctors
- Opening hours
- Chat for questions

---

# Out of Scope

Do NOT implement or suggest:

- Veterinary ERP
- Clinical management
- Inventory
- Billing
- Accounting
- Patient management
- Medical records
- Prescriptions
- Software integrations

Those belong to future product phases.

---

# Architecture

Feature-first architecture.

```text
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

# Responsibilities

## Astro

Astro owns:

- Routing
- Pages
- Layouts
- SEO
- Static rendering
- Content composition

Astro pages must stay thin.

Never place large UI implementations directly inside pages.

---

## Svelte

Use Svelte only when interactivity is required.

Examples:

- Forms
- Search
- Filters
- Chat
- Interactive cards
- Dynamic pricing
- Veterinary schedules

Do not use Svelte for purely static sections.

---

# Pages

Pages are responsible only for composing sections.

Example:

```text
index.astro

↓

HeroSection
↓

BenefitsSection
↓

HowItWorksSection
↓

VeterinarySection
↓

PricingSection
↓

Footer
```

Avoid placing business logic inside Astro pages.

---

# Layouts

Layouts define page structure only.

They must not contain feature logic.

---

# Features

Each feature owns its implementation.

Recommended structure:

```text
features/
└── feature-name/
    ├── components/
    ├── sections/
    ├── data/
    ├── types/
    ├── utils/
    └── index.ts
```

## Components

Feature-specific reusable components.

Example:

```text
HeroButton
VetCard
PricingCard
```

## Sections

Large landing sections.

Example:

```text
HeroSection
BenefitsSection
PricingSection
VeterinarySection
```

## Data

Static mocked content.

Example:

```text
pricing.data.ts

faq.data.ts

hero.data.ts
```

## Types

Feature-specific TypeScript types.

## Utils

Pure helper functions.

---

# Shared Components

Shared UI belongs to:

```text
components/
├── ui/
├── layout/
├── icons/
└── shared/
```

Examples:

```text
Button
Card
Badge
SectionHeader
Container
Header
Footer
```

Do not place feature-specific components here.

---

# Content

Marketing content belongs inside:

```text
content/
```

Examples:

- Blog
- Guides
- FAQ
- Legal pages

---

# Styling

TailwindCSS is the primary styling solution.

Avoid inline styles.

Use reusable utility classes whenever possible.

---

# Component Rules

Components should be:

- Small
- Reusable
- Stateless whenever possible

Avoid giant components.

Split large sections into multiple smaller components.

---

# Naming

Astro

```text
HeroSection.astro
PricingSection.astro
```

Svelte

```text
VetSearch.svelte

ChatWidget.svelte
```

Types

```text
pricing.types.ts

vet.types.ts
```

Data

```text
pricing.data.ts

landing.data.ts
```

---

# Core Rules

Always use strict TypeScript.

Avoid any.

Keep pages thin.

Keep sections isolated.

Keep components reusable.

Keep communication consistent.

Never duplicate content.

Never duplicate UI.

Prefer composition over inheritance.

---

# Design Principles

Every screen should feel:

- Calm
- Friendly
- Premium
- Modern
- Trustworthy

Avoid:

- Busy layouts
- Dense pages
- Medical-looking interfaces
- Corporate dashboards

The website should feel closer to Apple, Airbnb or Headspace than to hospital software.

---

# Veterinary Portal Principles

The veterinary portal exists to:

- Increase clinic visibility
- Showcase services
- Display opening hours
- Answer tutor questions

It is NOT a clinical management platform.

---

# Future Vision

The architecture should make future expansion easy.

Possible future modules:

- Telemedicine
- Insurance
- Marketplace
- AI Assistant
- OCR document processing
- Veterinary integrations
- Pet services
- Wellness programs

Do not implement these features unless explicitly requested.

---

# Development Workflow

Every task follows:

```text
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

Never start coding before understanding the specification.

---

# Documentation Routing

Read only the documentation required for the current task.

## Creating or Updating a Feature

Read:

```text
docs/SPEC_DRIVEN_DEVELOPMENT.md
```

---

## Working on Architecture

Read:

```text
docs/ARCHITECTURE.md

docs/ASTRO_SVELTE.md
```

---

## Working on Landing UI

Read:

```text
docs/DESIGN_LANGUAGE.md

docs/DESIGN_SYSTEM.md

docs/CONTENT_STRATEGY.md

docs/specs/landing.md
```

---

## Working on Svelte Components

Read:

```text
docs/ASTRO_SVELTE.md

docs/TESTING.md
```

---

## Working on SEO

Read:

```text
docs/SEO.md
```

---

## Working on Accessibility

Read:

```text
docs/ACCESSIBILITY.md
```

---

## Working on Veterinary Portal

Read only:

```text
docs/specs/vet-profile.md

docs/specs/vet-chat.md

docs/specs/vet-schedule.md
```

Never load every specification.

Load only the one required.

---

# Approval Required

Ask for approval before:

- Installing dependencies
- Modifying project architecture
- Changing routing
- Introducing new patterns
- Creating new shared components
- Modifying Design System
- Adding authentication
- Adding backend integrations
- Adding payments
- Adding AI features
- Adding veterinary software integrations
- Deleting files
- Renaming folders

---

# Goal

Every implementation should reinforce the same idea:

PCN is the ecosystem that accompanies pet owners throughout the life of their pets while helping trusted veterinary clinics become more visible and accessible.

The experience should always feel:

Simple.

Premium.

Human.

Helpful.

Never overwhelming.