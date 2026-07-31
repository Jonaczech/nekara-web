# ADR 0006: Nekara web and content API architecture

## Status

Accepted

## Context

Nekara needs a public Czech-facing website, a small editorial administration, and stable read endpoints for the desktop launcher. The repository already contains a Tauri 2 launcher and should not mix browser content concerns into its React/Tauri runtime.

## Decision

Create an isolated `web/` application using Next.js App Router, TypeScript, React, Prisma, and PostgreSQL. Use server-rendered public pages, route handlers for the launcher API, Prisma models for content, and a signed HMAC session cookie with bcrypt password hashes for the initial admin roles.

The requested Tailwind option is intentionally not included in the first slice. A small CSS token layer keeps the bespoke Arcane Gothic palette, borders, gradients, and responsive rules centralized; adding a utility framework before the component system grows would add dependency and indirection without reducing complexity.

The public API remains read-oriented. Support tickets are accepted through a validated, rate-limited endpoint. Server status is abstracted behind `ServerStatusService` and persisted in a short-lived cache; the initial implementation uses a mock service until the real Minecraft status endpoint is agreed and tested.

## Consequences

- The launcher can consume versioned, stable URLs without coupling to the Tauri source tree.
- PostgreSQL is required for editorial and admin features, while public pages retain seed fallback data for local preview.
- Admin authentication is intentionally small and should be replaced or extended with a mature identity provider if multiple operators or MFA become requirements.
- The web and launcher can be deployed independently.
