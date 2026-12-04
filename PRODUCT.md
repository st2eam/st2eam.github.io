# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + MUI + Less, deployed as a Vite build to GitHub Pages.

## Users

Visitors discovering and browsing ST2EAM's photography on desktop or mobile, with secondary audiences interested in the maker's projects and contact details.

## Product Purpose

An immersive Chinese-first photography portfolio that lets visitors move from a calm first impression into a browsable archive of real photographs, locations, dates, and camera metadata.

## Positioning

The archive is authored from the photographer's own travel, nature, and human-documentary images, pairing each frame with truthful context and poetic captions rather than generic stock imagery.

## Operating Context

The site is a static GitHub Pages experience. Thumbnails are kept in this repository, and originals remain in the `st2eam/discover` repository.

The public information architecture is `作品 /` (the archive), `项目 /projects`, and `关于 /about`. Projects is secondary to the photographic archive.

## Capabilities and Constraints

- Browse 58 photographs in masonry or timeline views.
- Filter by content tags and province/city, then open a full-screen viewer with optional original-image loading, EXIF, keyboard navigation, and touch swipes.
- Randomly select a real photograph tagged `风光` and a quotation on each page load; keep both fixed during the current browse and prioritize the image fetch for the first paint.
- On mobile, browse categories in a horizontal strip and choose a location from a compact selector; an empty result state always provides a clear reset action.
- Keep the existing `PhotoConfig` shape, photo sync scripts, and remote originals compatible.
- Keep project information factual and do not invent testimonials, metrics, or experiences.

## Brand Commitments

The identity is `ST2EAM`. Existing language and assets include “雨涧听溪，山野春行”, Chinese-first copy, real photography, and a warm natural atmosphere.

## Evidence on Hand

- 58 configured photographs with local thumbnails and real EXIF/location data in `src/config/photos.ts`.
- Public routes for works (`/`), projects (`/projects`), and about (`/about`), with the same order in the primary and footer navigation.
- Existing GitHub, email, board-game site, and notes links in the repository.

## Product Principles

1. Let the photograph lead the experience.
2. Make calm, poetic browsing feel effortless on touch and keyboard.
3. Use only supplied facts, images, and links.
4. Prefer clear editorial structure over decorative UI chrome.

## Accessibility & Inclusion

Target WCAG AA contrast for text and controls, preserve visible keyboard focus, provide meaningful labels and fallbacks, support touch targets, and respect `prefers-reduced-motion`.
