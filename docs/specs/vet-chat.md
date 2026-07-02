# Veterinary Chat Spec

## Purpose

Define the MVP chat experience for questions between pet owners and veterinary clinics.

The goal is to lower friction for simple contact and questions.

This is not a realtime clinical communication system.

---

# Audience

## Primary

Pet owners who want to ask simple questions before deciding whether to contact or visit a clinic.

## Secondary

Veterinary clinics that want an approachable way to receive inquiries.

---

# Goals

- Make first contact feel easy
- Keep the interface calm and understandable
- Support simple question-based conversations
- Reinforce clinic accessibility and responsiveness

---

# Non Goals

Do not position the chat as:

- Emergency care
- Medical diagnosis
- Full telemedicine
- Clinical record exchange
- Realtime backend infrastructure in the MVP

Use mocked data unless backend approval exists.

---

# Core Message

Asking a clinic a question should feel simple and low-stress.

---

# UX Requirements

Users should be able to:

- See conversation context
- Read message history
- Write a new message
- Understand empty, pending and unavailable states

The interface should guide users away from urgent or emergency expectations.

---

# Recommended UI Structure

## 1. Conversation Header

Includes:

- Clinic identity
- Simple status or context
- Optional trust note

## 2. Message List

Messages should be easy to scan and visually calm.

## 3. Composer

Includes:

- Text input
- Send action
- Optional helper text

## 4. Empty Or Guidance State

If there is no history, encourage the first question with helpful examples.

---

# Messaging Rules

Tone should be:

- Friendly
- Clear
- Reassuring
- Professional

Avoid:

- Alarmist language
- Robotic system language
- Clinical promises

The chat should never imply emergency availability unless explicitly true.

---

# States

## Empty

No conversation yet.

Encourage the user to ask a first question.

## Active

Messages are visible in chronological order and easy to read.

## Sending

The interface should acknowledge the send action clearly.

## Error

Use calm recovery language.

Example:

Something did not go as expected.

Please try again.

## Unavailable

If chat is unavailable, provide a graceful fallback such as another contact method.

---

# Accessibility

The chat must support:

- Keyboard navigation
- Labeled input
- Proper send button semantics
- Readable message contrast
- Clear focus states

Live announcement behavior should be used carefully and only when helpful.

---

# Technical Notes

For MVP:

- Svelte is appropriate
- Use local mocked state unless approved otherwise
- Do not add realtime or backend dependencies by default

---

# Success Signals

- Message start rate
- Message send completion
- Reduced abandonment in inquiry flow

---

# Final Principle

The chat should feel like a calm doorway to connection, not like a high-pressure support system.
