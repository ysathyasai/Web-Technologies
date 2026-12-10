# ECET — Web Technologies Collection

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A curated collection of teaching and demo files for the ECET Web Technologies course. This repository contains HTML, JavaScript, CSS and PHP examples, small programs and notes that demonstrate fundamental web concepts — from DOM scripting and operators to sessions, cookies and basic database connectivity.

This README gives a complete overview of the repository, how to run the examples, what each file/folder is for, and tips for instructors and students.

[Browse the static practice programs](Programs/index.html) for 18 HTML and JavaScript lessons grouped by topic. No account, PHP server or database is required for the practice index. To use the module-based examples locally, run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and open `http://127.0.0.1:8000/Programs/`.

---

## Table of Contents

- [About](#about)
- [Repository structure](#repository-structure)
- [Quick start (view locally)](#quick-start-view-locally)
- [How to run the PHP examples](#how-to-run-the-php-examples)
- [Browser / editor recommendations](#browser--editor-recommendations)
- [Contributing](#contributing)
- [License](#license)

---

## About

This repo is intended for students and instructors of ECET Web Technologies. It contains worked examples and small programs that illustrate:

- HTML basics and structure
- CSS and styling examples
- JavaScript fundamentals: operators, loops, control flow, DOM, prompt/alert usage
- Form handling and simple UI examples
- PHP basics and a small PHP demo (sessions/cookies)
- Notes on databases and how to connect from a web app

The files are intentionally simple and pedagogical — suitable for live demos in class or self-study.

---

## Repository structure

```bash
Root (3 directories, 42 files)

.
├── CSS.html
├── Cookies_Sessions.md
├── Database.md
├── Database.php
├── JavaScript-1.html
├── JavaScript-2.html
├── JavaScript_Operators.html
├── Programs
│   ├── Banking(for).html
│   ├── Calculator.html
│   ├── Date_func.html
│   ├── External_linking.html
│   ├── Forms.html
│   ├── HellO.html
│   ├── JS.html
│   ├── Login_Logout.html
│   ├── Login_form.css
│   ├── Login_form_js.html
│   ├── PHP
│   │   ├── index.html
│   │   ├── index.php
│   │   └── script.js
│   ├── Registeration_form.html
│   ├── Submit_button.html
│   ├── age_to_vote.html
│   ├── arrays.html
│   ├── bank.html
│   ├── demo.js
│   ├── even_odd.html
│   ├── for.html
│   ├── operators.js
│   ├── operators_switch.html
│   ├── palindrome.html
│   ├── prime.html
│   ├── prompt_addition.html
│   ├── select_tab.html
│   ├── style.css
│   ├── submit_reset.html
│   ├── switch.html
│   ├── while.html
│   └── while_bank.html
├── XML.html
├── index.html
└── index.php
```

---

## What each file / folder is for (concise)

### Root directory

- **[index.html](index.html)** — Main HTML landing page; can be opened directly in a browser.
- **[index.php](index.php)** — PHP landing/demo page; requires a PHP-enabled server.
- **[CSS.html](CSS.html)** — Examples demonstrating CSS usage, selectors, and basic styling.
- **[JavaScript-1.html](JavaScript-1.html)** — Introductory JavaScript examples and syntax basics.
- **[JavaScript-2.html](JavaScript-2.html)** — Advanced JavaScript examples building on fundamentals.
- **[JavaScript_Operators.html](JavaScript_Operators.html)** — Examples explaining JavaScript operators.
- **[XML.html](XML.html)** — Simple XML demonstrations and notes.
- **[Cookies_Sessions.md](Cookies_Sessions.md)** — Notes and examples on cookies and sessions.
- **[Database.md](Database.md)** — Conceptual notes on databases and PHP–database interaction.
- **[Database.php](Database.php)** — PHP file demonstrating database connectivity/operations.
- **[README.md](README.md)** — Repository overview and documentation.
- **[LICENSE](LICENSE)** — MIT License.

---

### Programs/

Small, self-contained practical programs and exercises for ECET preparation.

- **[Banking(for).html](Programs/Banking(for).html)** — Banking logic using `for` loop.
- **[bank.html](Programs/bank.html)** — Basic banking operations demo.
- **[while_bank.html](Programs/while_bank.html)** — Banking logic using `while` loop.
- **[Calculator.html](Programs/Calculator.html)** — Simple calculator UI and logic.
- **[Date_func.html](Programs/Date_func.html)** — JavaScript `Date` function examples.
- **[External_linking.html](Programs/External_linking.html)** — External linking and anchor tag usage.
- **[Forms.html](Programs/Forms.html)** — HTML form elements and structure.
- **[Registeration_form.html](Programs/Registeration_form.html)** — Student registration form example.
- **[Submit_button.html](Programs/Submit_button.html)** — Usage of submit button in forms.
- **[submit_reset.html](Programs/submit_reset.html)** — Submit and reset button demonstration.
- **[HellO.html](Programs/HellO.html)** — Basic Hello World HTML example.
- **[JS.html](Programs/JS.html)** — Introductory JavaScript demo.
- **[Login_Logout.html](Programs/Login_Logout.html)** — Login and logout flow demonstration.
- **[Login_form_js.html](Programs/Login_form_js.html)** — Client-side login form validation using JavaScript.
- **[Login_form.css](Programs/Login_form.css)** — CSS styling for login form examples.
- **[arrays.html](Programs/arrays.html)** — JavaScript array examples.
- **[even_odd.html](Programs/even_odd.html)** — Program to check even or odd numbers.
- **[for.html](Programs/for.html)** — `for` loop example.
- **[while.html](Programs/while.html)** — `while` loop example.
- **[palindrome.html](Programs/palindrome.html)** — Palindrome checking program.
- **[prime.html](Programs/prime.html)** — Prime number checking program.
- **[operators_switch.html](Programs/operators_switch.html)** — Operators with switch-case examples.
- **[switch.html](Programs/switch.html)** — Switch-case statement example.
- **[prompt_addition.html](Programs/prompt_addition.html)** — JavaScript prompt-based addition example.
- **[select_tab.html](Programs/select_tab.html)** — `<select>` dropdown usage example.
- **[operators.js](Programs/operators.js)** — JavaScript operators practice file.
- **[demo.js](Programs/demo.js)** — General JavaScript demo file.
- **[style.css](Programs/style.css)** — Common stylesheet used across demos.

---

### Programs/PHP/

PHP-specific examples demonstrating client–server interaction.

- **[Programs/PHP/index.html](Programs/PHP/index.html)** — Front-end HTML file used with PHP examples.
- **[Programs/PHP/index.php](Programs/PHP/index.php)** — PHP script demonstrating server-side processing.
- **[Programs/PHP/script.js](Programs/PHP/script.js)** — JavaScript file supporting PHP demos.

---

## Quick start (view locally)

1. Clone the repo:
```bash
    git clone https://github.com/ysathyasai/Web-Technologies.git
    cd Web-Technologies
```
2. Open simple static HTML files:
   - Double-click any `.html` file (e.g., `index.html`) to open in your browser.
   - Or serve with a simple HTTP server for better CORS/file behavior:
     - Python 3: python -m http.server 8000
     - Then open http://localhost:8000

3. Run PHP examples:
   - See "How to run the PHP examples" below.

---

## How to run the PHP examples

PHP files (e.g., `index.php`, `Database.php`) need a PHP runtime. Two simple options:

- Built-in PHP server (easy for local dev):
  1. From repo root: php -S 127.0.0.1:8000
  2. Open [http://127.0.0.1:8000/index.php](http://127.0.0.1:8000/index.php) in your browser

- Using XAMPP / MAMP / LAMP:
  - Place the repo (or a copy) into your server's document root (e.g., htdocs for XAMPP).
  - Access via [http://localhost/Web-Technologies/index.php](http://localhost/Web-Technologies/index.php)

Important notes:
- Do not use the built-in demos with real DB credentials — sanitize and secure before any public deployment.
- If `Database.php` contains credentials or connection examples, replace with safe test values and/or environment variables.

---

## Browser / editor recommendations

- Browser: latest Chrome, Firefox, or Edge for best developer tools.
- Editor: VS Code (with Live Server extension), Sublime Text, or any code editor with syntax highlighting.
- Use Developer Tools (F12) to inspect console logs and DOM while testing JavaScript examples.

---

## Contributing

Contributions are welcome. Suggestions:
- Add short README headers at the top of each demo file so students know the learning objective.
- Group programs into subfolders (e.g., js-examples/, html-forms/, php/) for easier navigation.
- Add screenshots or animated GIFs for quick previews.

If you want, I can:
- Create a LICENSE file with the MIT license content.
- Add a GitHub Pages workflow or instructions to publish a static view of the HTML demos.
- Create a simple index page that lists demos with descriptions and thumbnails.

---

## License

This repository is licensed under the [MIT License](LICENSE). See the LICENSE file for details.
