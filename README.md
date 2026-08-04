# Access Badge — Login Form Validation

A keycard/ID-badge styled login form built with vanilla JavaScript and Tailwind CSS — validates a username and password client-side, with inline error messages, a password show/hide toggle, and a success confirmation banner.

**[Live Demo](access-l0gin.vercel.app)** 
---

## Features

- Client-side validation on form submit (no page reload, via `preventDefault()`)
- Username validation — rejects empty input and usernames missing an `@`
- Password validation — enforces a minimum length
- Inline, per-field error messages that reset cleanly on every submit attempt
- Password visibility toggle (show/hide)
- "Remember this device" checkbox
- Success banner shown only once every field passes validation

## Tech Stack

- **HTML5** — structure and semantic markup
- **Tailwind CSS v4** (browser CDN build) — styling, via `@theme` custom design tokens
- **Vanilla JavaScript** — form handling, validation, and DOM logic, no frameworks or libraries
- **Google Fonts** — Manrope (headings/labels) + IBM Plex Mono (input fields)

## Project Structure

```
├── index.html      # Markup + Tailwind config + component styles
└── app.js       # Validation, toggle, and success-state logic
```

## How It Works

1. **Intercept submission** — the form's `submit` event is captured and `event.preventDefault()` stops the default page reload/navigation
2. **Validate username** — invalid if empty (after `.trim()`) or missing an `@`
3. **Validate password** — invalid if under the minimum character length
4. **Track validity** — a `hasError` flag, reset fresh on every submit attempt, is set `true` the moment either field fails
5. **Branch** — if `hasError` is true, show the relevant error message(s) and stop; otherwise, hide any leftover errors and reveal the success banner
6. **Toggle visibility** — a separate click listener on the eye button flips the password input's `type` between `password` and `text`

## Running Locally

No build step required — it's a static site.

```bash
git clone https://github.com/your-username/access-badge-login.git
cd access-badge-login
```

Then open `index.html` directly in your browser, or serve it locally:

```bash
npx serve .
```

## Deploying

Deploys as-is to [Vercel](https://vercel.com) with zero configuration — it's plain static HTML/JS, no build settings needed.

## Notes / Things I Learned

- A subtle "valid vs invalid" logic-flip bug: writing the condition to check *validity* first (using `||`) let an empty field slip through, since `"" === ""` alone made the whole `||` condition true regardless of the second check. Restructuring to check *invalidity* first, matching how the error branch actually gets used, fixed it
- Remembering that `!` in front of `.includes()` is what turns "contains" into "does not contain" — easy to drop by accident when a condition's meaning flips
- Reading `.value` off an input element rather than calling string methods directly on the element itself
- Using `submit` events (with `preventDefault()`) instead of a plain button `click`, which also gets you Enter-to-submit for free

## License

MIT — free to use, learn from, or build on.
