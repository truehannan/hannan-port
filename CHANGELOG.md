# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2027-01-01

### Changed

- All personal content now lives in JSON manifests under `src/manifest/` (site, experience, ventures).
- Projects renamed to ventures; route is `/ventures`.
- SEO metadata is applied at runtime from the site manifest.
- GitHub contribution calendar reads its username from the site manifest.

### Removed

- Blog system (listing page, internal post registry, blog components, and blog assets).
- Open Graph / Twitter card sharing images and the `public/og` asset directory.
- Analytics page/section, serverless analytics API, and Vercel Analytics integration.
- Skills section, `/uses` page and section, `/resume` page and asset, and `/support` page.

## [0.0.0] - 2025-01-01

### Added

- Initial release of the portfolio website.
- Home page with hero section, experience, ventures, blog, and contact.
- Blog system with custom components (alerts, code blocks, terminal, lists, etc.).
- Click spark particle effect.
- Text selection toolbar.
- GitHub contribution calendar.
- Dark theme with custom scrollbar styling.
- SEO meta tags, Open Graph, Twitter Cards, JSON-LD structured data.
- Responsive design for all screen sizes.

