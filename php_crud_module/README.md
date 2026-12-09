# PHP + MySQLi Procedural CRUD Module

- **Course:** Web Technologies Theory (`CSE 323`) & Sessional (`CSE 324`)
- **Author:** Md. Najmus Sakib Rahatul (`Student ID: 1119003`)
- **Institution:** Dept. of Computer Science & Engineering, BAIUST, Cumilla

---

## Academic Objective

This standalone companion module demonstrates procedural **PHP 8.x + MySQLi** relational database integration and a complete **Create, Read, Update, Delete (CRUD)** lifecycle alongside the primary Python Django 5.1 MVT & PostgreSQL architecture.

## Module Architecture

| File | Responsibility |
| :--- | :--- |
| `db.php` | Relational MySQLi connection layer with automatic `portfolio_db` schema initialization (`projects` and `messages` tables). |
| `index.php` | Master management dashboard providing live keyword filtering, project catalog view, and message inbox inspection. |
| `create.php` | Parameterized SQL `INSERT` workflow using MySQLi prepared statements. |
| `update.php` | Parameterized SQL `UPDATE` workflow for editing stored portfolio entries. |
| `delete.php` | Parameterized SQL `DELETE` handler with validation safeguards. |
| `crud_api.php` | JSON REST interface bridging procedural PHP persistence with client-side requests. |

## Security Practices Demonstrated

- **SQL Injection Prevention:** All write and lookup queries rely on bound MySQLi prepared statements rather than interpolated query strings.
- **Output Escaping:** Dynamic HTML fields are sanitized before rendering to prevent XSS.

---

*Copyright © 2026 Md. Najmus Sakib Rahatul. All Rights Reserved — governed by the root [`LICENSE`](../LICENSE).*
