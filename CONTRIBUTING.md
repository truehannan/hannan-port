# Contributing to the Manifest Portfolio Template

Thank you for considering contributing! This document outlines the guidelines for contributing to this project.

## Code of Conduct

By participating, you agree to abide by the [Code of Conduct](CODE_OF_CONDUCT.md).

## How to Contribute

### Reporting Bugs

1. Check the issues list of the upstream repository to avoid duplicates.
2. Use the bug report template.
3. Include clear reproduction steps, environment details, and screenshots if relevant.

### Suggesting Features

1. Check existing issues for similar suggestions.
2. Use the feature request template.
3. Explain the problem you're solving and your proposed solution.

### Pull Requests

1. Fork the repository.
2. Create a branch: `git checkout -b feat/my-feature` or `fix/my-fix`.
3. Make your changes following the coding conventions.
4. Run the lint and build checks:
   ```bash
   pnpm lint
   pnpm build
   ```
5. Commit with a clear message describing the change.
6. Push and open a pull request against `main`.

## Development Setup

The project uses pnpm and Node.js 20 or newer (see the CI workflow). `package-lock.json` is not used by CI; use `pnpm-lock.yaml` and `pnpm install --frozen-lockfile` for reproducible installs.

```bash
git clone <your-repo-url>
cd <repo>
pnpm install
pnpm dev
```

## Content vs. Code

This template separates content from code. Personal content belongs in the JSON manifests under `src/manifest/` and the assets under `public/`; component changes should read from the manifests instead of hardcoding personal data. See `src/manifest/types.ts` for the documented schema.

## Coding Conventions

- **TypeScript**: Use strict typing. Avoid `any`.
- **Components**: One component per file, default exported.
- **CSS**: Co-locate component styles in the same directory.
- **Formatting**: Use Prettier (see `.prettierrc`).
- **Linting**: Run `pnpm lint` before committing.
- **Naming**:
  - Components: `PascalCase`
  - Hooks: `camelCase` prefixed with `use`
  - Utilities: `camelCase`
  - Files: Match the exported name (e.g., `Button.tsx` exports `Button`).
- **Imports**: Group by: 1) external packages, 2) internal modules, 3) styles.

## Commit Messages

Use conventional commits:

- `feat:` new feature
- `fix:` bug fix
- `refactor:` code change without feature/fix
- `docs:` documentation changes
- `chore:` tooling, dependencies, CI

## Questions?

Open a discussion on the upstream repository.
