# 🔐 Password Strength Checker

## DecodeLabs Cyber Security Internship

This project is part of the **DecodeLabs Cyber Security Internship (Batch 2026)**.

## Project Overview

A client-side password strength evaluator that performs real-time risk assessment on passwords using string manipulation, regular expressions, and conditional logic — fully executed in the browser with zero network requests, zero storage, and complete privacy.

> **Note on Specification Source:** Official DecodeLabs PDFs are unavailable in the current Antigravity environment. Existing project READMEs/reports are being used as secondary requirement references.

## Official Requirements

The following core requirements are derived from the official project specification:

- [x] Check password length (minimum 8 characters)
- [x] Check use of numbers (`0-9`)
- [x] Check use of symbols (`[^A-Za-z0-9]`)
- [x] Check use of uppercase letters (`A-Z`)
- [x] Display the password strength result (Weak / Medium / Strong)

## Implemented Features

### Official Baseline Features
- Live real-time evaluation as text is entered
- Pass/fail visual indicators for core criteria
- 3-tier password strength meter (Weak, Medium, Strong)
- Show / Hide password visibility toggle
- Keyboard accessible with focus rings and screen-reader ARIA attributes

### Additional Defensive Enhancements
- **Lowercase Letter Check (`a-z`):** Added to ensure full character class coverage.
- **Character Variety Analysis:** Evaluates whether at least 3 distinct character types are used.
- **Local Common-Password Detection:** Checks input against a client-side dictionary of ~50 common breached passwords (e.g., `password`, `123456`, `admin`).
- **Repeated Character Detection:** Flags excessive character repetitions (e.g., `aaa`, `111`).
- **Sequential Pattern Detection:** Identifies keyboard and alphabetical sequences (e.g., `abc`, `123`, `qwerty`).
- **Entropy Estimation:** Calculates approximate information entropy in bits ($E = L \times \log_2(R)$).
- **Contextual Security Recommendations:** Displays actionable advice to improve weak passwords.
- **Security Disclaimer:** Explicitly discloses that heuristic evaluation does not guarantee absolute cryptographic security.

## Cybersecurity Concepts

- **Authentication Hygiene:** Understanding entropy vs length in password creation.
- **Heuristic Risk Analysis:** Evaluating inputs against pattern rules without sending data off-device.
- **Zero-Knowledge Privacy:** Ensuring sensitive inputs never persist to `localStorage`, `sessionStorage`, logs, or remote APIs.
- **Defense in Depth:** Encouraging multi-character class usage combined with long passphrases.

## Technology Stack

- **HTML5:** Semantic markup, accessibility features (`aria-live`, `aria-valuenow`).
- **CSS3:** Custom properties (CSS variables), CSS Grid/Flexbox layout, smooth state transitions.
- **Vanilla JavaScript (ES6+):** Pure client-side logic without external dependencies.

## How It Works

1. As the user types into the password field, an `input` event triggers the evaluation function.
2. The password is evaluated against core regex patterns (`/[A-Z]/`, `/[a-z]/`, `/[0-9]/`, `/[^A-Za-z0-9]/`) and length requirements.
3. Enhanced pattern checks evaluate sequential patterns, repeated characters, and dictionary matches.
4. A weighted score (0–100) and approximate entropy (bits) are computed.
5. The UI dynamically updates the progress bar, score badge, checklist marks, and recommendation list.

## How to Run Locally

1. Clone or download the repository.
2. Open `index.html` directly in any modern web browser (Chrome, Firefox, Edge, Safari).
3. No web server, Node.js runtime, or build process is required.

## GitHub Repository

[https://github.com/tahniatfarhan/decodelabs-project-1-password-strength-checker](https://github.com/tahniatfarhan/decodelabs-project-1-password-strength-checker)

## Live GitHub Pages Demo

[https://tahniatfarhan.github.io/decodelabs-project-1-password-strength-checker/](https://tahniatfarhan.github.io/decodelabs-project-1-password-strength-checker/)

## Testing

The core evaluation logic was verified across multiple synthetic test strings:

| Test Input | Category | Expected Score | Status |
|------------|----------|----------------|--------|
| `""` (empty) | Boundary | Idle | PASS |
| `"short"` | Length fail | Weak | PASS |
| `"lowercase"` | Single class | Weak | PASS |
| `"UPPERCASE"` | Single class | Weak | PASS |
| `"12345678"` | Numbers only | Weak (Common) | PASS |
| `"Password1"` | 3 classes | Medium | PASS |
| `"Password1!"` | 4 classes | Strong | PASS |
| `"CyberSecurity2026!"` | Complex long | Strong | PASS |
| `"aaa111!!!"` | Repeated chars | Warning Flagged | PASS |
| `"qwerty123"` | Sequential pattern | Warning Flagged | PASS |

*Note: Real personal passwords were never used during testing.*

## Security Considerations

- Passwords are processed **strictly in memory** and never written to DOM attributes, logs, or storage.
- The input field specifies `autocomplete="off"` and `spellcheck="false"`.
- This tool is an educational evaluation helper, not an enterprise authentication manager.

## Limitations

- Rule-based checking is a heuristic proxy for password strength, not a substitute for true entropy or breach database lookups (e.g., HaveIBeenPwned API).
- Common password list is limited to a local safe subset for offline demonstration purposes.

## Project Structure

```text
decodelabs-project-1-password-strength-checker/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
├── .github/
│   └── workflows/
│       └── pages.yml
├── docs/
│   └── PROJECT_REPORT.md
└── screenshots/
    └── README.md
```

## Author

**Author:** Tahniat Farhan  
**Role:** Cyber Security Intern, DecodeLabs
