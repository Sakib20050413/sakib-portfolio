# Security Policy

## Scope

This repository hosts the live personal engineering portfolio and full-stack web application of **Md. Najmus Sakib Rahatul** ([sakib-portfolio-green.vercel.app](https://sakib-portfolio-green.vercel.app/)).

## Built-In Security Posture

- **Environment-Gated Admin Route:** Administrative management is isolated behind an environment-configured private path; the default `/admin/` endpoint returns `HTTP 404`.
- **Brute-Force Protection:** Automated login throttling and lockout via `django-axes`.
- **Contact API Protection:** Server-side field and email validation, hidden honeypot spam absorption, and 30-second per-client rate limiting (`HTTP 429`).
- **Transport & Cookie Hardening:** Django CSRF middleware, `WhiteNoise` immutable static serving, and zero hardcoded secrets or credentials in version control.

## Responsible Disclosure

If you discover a security vulnerability on the live website or within this codebase, please report it privately rather than opening a public issue:

- **Contact:** `md.najmus.sakib.rahatul.2005@gmail.com`
- **Response Window:** Initial acknowledgment within 48 hours.
