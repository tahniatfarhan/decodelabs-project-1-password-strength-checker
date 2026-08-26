# Project Report — Password Strength Checker

**DecodeLabs Cyber Security Internship — Project 1**
**Author:** Tahniat Farhan

## 1. Project Title
Password Strength Checker

## 2. Internship Context
Project 1 of the DecodeLabs Cyber Security Internship (Batch 2026), described in the official brief as the mandatory starting milestone for every intern, unlocking later projects once verified.

## 3. Problem Statement
Users routinely choose passwords that satisfy a service's minimum requirements ("8 characters") while remaining easy to guess. A lightweight, transparent checker that scores against explicit rules gives immediate, explainable feedback.

## 4. Objective
Build a program that evaluates password length, uppercase usage, digits, and symbols, and classifies the result as Weak, Medium, or Strong.

## 5. Requirements (from the official brief)
- Check password length
- Check use of numbers, symbols, and uppercase letters
- Display a password strength result (Weak / Medium / Strong)

## 6. Technologies Used
HTML5, CSS3, vanilla JavaScript. No frameworks, no backend.

## 7. System Design
Single-page app. `script.js` owns all evaluation logic and DOM updates; `style.css` is purely presentational; `index.html` holds structure only (no inline logic or styles).

## 8. Password Evaluation Logic
Four independent boolean checks — see README.md § Evaluation Criteria for exact regex/rules.

## 9. Strength Classification Method
`score` = count of the four checks that pass (0–4).
`score ≤ 1` → Weak · `score 2–3` → Medium · `score = 4` → Strong.
Documented in full, with the reasoning for *not* adding a length bonus, in README.md.

## 10. Testing Methodology
Because this environment can't drive a real browser, testing was split into two honest categories instead of one glossed-over "tested ✅":

**A — Core logic, executed for real.** The scoring function was copied into a standalone Node.js script and actually run (`node test-logic.js`); output below is the real console output, not a prediction.

**B — Browser/UI behavior**, which needs an actual browser (Show/Hide toggle, focus rings, mobile reflow, live typing). Not run by Claude — see `screenshots/README.md` for a short checklist to self-verify this before you submit.

## 11. Test Cases and Results (Category A — actually executed)

```
PASS | "hello" -> Weak (expected Weak) score=0/4
PASS | "password" -> Weak (expected Weak) score=1/4
PASS | "Password1" -> Medium (expected Medium) score=3/4
PASS | "Password1!" -> Strong (expected Strong) score=4/4
PASS | "CyberSecurity2026!" -> Strong (expected Strong) score=4/4
```
(Empty-string input is handled separately in the UI as an "idle" state, not scored — see `resetUI()` in script.js.)

All five cases passed against the documented rubric. Raw script used for this run: see the note at the end of this file.

## 12. Security Considerations
No storage, no logging, no network calls, `autocomplete="off"`. See README.md § Security & Privacy.

## 13. Limitations
Rule-count strength is a teaching proxy, not real entropy. See README.md § Limitations for the full, honest list.

## 14. Future Improvements
Common-password detection, character-variety scoring, entropy-based crack-time estimate — all flagged as optional in the official brief, deliberately left out of this mandatory-scope submission.

## 15. Conclusion
The checker satisfies all three stated Project 1 requirements with a scoring rubric that is documented, defensible, and verified against five real test cases. UI/browser-level testing is the one piece that genuinely requires your own hands — see `screenshots/README.md`.

---
*Node test script used for Section 11 (kept here for transparency, not part of the shipped app):*
```js
function scorePassword(pw) {
  const length = pw.length >= 8;
  const upper = /[A-Z]/.test(pw);
  const number = /[0-9]/.test(pw);
  const symbol = /[^A-Za-z0-9]/.test(pw);
  const score = [length, upper, number, symbol].filter(Boolean).length;
  const level = score <= 1 ? 'Weak' : score <= 3 ? 'Medium' : 'Strong';
  return { score, level };
}
```
