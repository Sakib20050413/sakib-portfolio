# PHP + MySQLi Procedural CRUD Module

- **Course:** Web Technologies Theory (`CSE 323`) & Sessional (`CSE 324`)
- **Author:** Md. Najmus Sakib Rahatul (`ID: 1119003`)
- **Institution:** Dept. of Computer Science & Engineering, BAIUST, Cumilla

---

## Purpose

Standalone procedural **PHP 8 + MySQLi** CRUD companion module built for the BAIUST CSE 323/324 syllabus alongside the main Django 5 + PostgreSQL portfolio application.

## Files

| File | Responsibility |
| :--- | :--- |
| `db.php` | MySQLi connection setup, automatic `portfolio_db` schema creation (`projects` and `messages` tables), CSRF helpers, and URL validation. |
| `index.php` | Project and message overview with prepared-statement search filtering and POST-based delete forms. |
| `create.php` | Form and prepared `INSERT` handler for adding project records. |
| `update.php` | Form and prepared `UPDATE` handler for editing existing project records. |
| `delete.php` | POST-only, CSRF-verified prepared `DELETE` handler for projects and messages. |

## Security Controls

- **Prepared Statements:** Every search, insert, update, and delete query binds parameters via `mysqli_prepare` and `mysqli_stmt_bind_param`.
- **CSRF Protection:** All mutating forms (`create.php`, `update.php`, `delete.php`) validate a session-bound random token with `hash_equals`.
- **Output & URL Safety:** Dynamic output is escaped with `htmlspecialchars(..., ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')`, and external repository URLs are restricted to `http` and `https` schemes.

---

*Copyright &copy; 2026 Md. Najmus Sakib Rahatul. All Rights Reserved — see root [`LICENSE`](../LICENSE).*
