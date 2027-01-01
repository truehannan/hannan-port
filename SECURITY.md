# Security Policy

## Supported Versions

| Version | Supported          |
| --------------------- | ------------------ |
| 0.x                   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability, please report it by emailing the
maintainer address listed in the upstream repository.

Do **not** open a public issue for security vulnerabilities.

We will acknowledge receipt within 48 hours and provide a timeline for a
fix. You should receive updates at least every 5 business days.

## Environment Variables

The site runs without any environment variables. The only optional variable
(`VITE_DECORATION_IMAGE`) customizes presentation, not secrets. When deploying
your own instance:

1. Never put secrets in `src/manifest/` — manifests ship to the browser bundle.
2. Keep any future server-side secrets on the hosting platform, never in client
   code.
3. Never commit your real `.env` file to version control.

## Best Practices

- Keep all dependencies up to date.
- Use environment variables for all secrets and configuration.
- Validate user inputs at the application boundary.
- Enable Content Security Policy headers in production.
