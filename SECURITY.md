# Security Policy

## Scope

This repository hosts the personal portfolio and web application of **Md. Najmus Sakib Rahatul** ([sakib-portfolio-green.vercel.app](https://sakib-portfolio-green.vercel.app/)).

## Security Controls

- **Admin Path Isolation:** Django Admin is mounted behind an environment-configured slug; `/admin/` and `/admin/*` return `HTTP 404` and are disallowed in `/robots.txt`.
- **Login Throttling:** Brute-force login protection via `django-axes` (5-attempt lockout window).
- **API & Form Hardening:** Server-side input length and email validation, CR/LF header sanitization, hidden honeypot spam absorption, 30-second session rate limiting (`HTTP 429`), and session-deduped atomic project upvotes.
- **HTTP Headers & Transport:** Django CSRF protection, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and HSTS + Secure cookies in cloud production.
- **PHP Companion Module:** Prepared MySQLi statements across all queries, session CSRF tokens on mutating forms, POST-only deletes, and strict `http`/`https` URL validation.

## Reporting a Vulnerability

If you spot a security issue on the live site or in this repository, please email me directly instead of opening a public issue:

- **Contact:** `md.najmus.sakib.rahatul.2005@gmail.com`
- **Response Time:** Within 48 hours.
