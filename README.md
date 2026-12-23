# nullhodo.com

Personal portfolio and generative art archive of nullhodo.

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fnullhodo.com&label=nullhodo.com)](https://nullhodo.com/)
[![Deploy](https://github.com/nullhodo/nullhodo.com/actions/workflows/deploy.yml/badge.svg)](https://github.com/nullhodo/nullhodo.com/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![pnpm](https://img.shields.io/badge/pnpm-11-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)

Website: <https://nullhodo.com/>

![nullhodo.com screenshot](public/assets/screenshot.png)

## Contents

1. [Overview](#1-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Getting Started](#4-getting-started)
5. [Internationalization](#5-internationalization)
6. [Adding Artworks](#6-adding-artworks)
7. [Deployment](#7-deployment)

## 1. Overview

A static site built with Astro, consisting of two pages:

-   **Top page**: A short profile and links to social accounts
-   **Artworks page**: Featured works with demo and source links, and a gallery of other generative sketches with a lightbox viewer

Both pages are available in English and Japanese.

## 2. Tech Stack

| Category        | Technology                                              |
| :-------------- | :------------------------------------------------------ |
| Framework       | [Astro](https://astro.build/) 7                         |
| Language        | TypeScript                                              |
| Image pipeline  | `astro:assets` + [sharp](https://sharp.pixelplumb.ing/) |
| Package manager | pnpm                                                    |
| Hosting         | GitHub Pages (custom domain: `nullhodo.com`)            |
| CI/CD           | GitHub Actions (`withastro/action`)                     |
| Font            | Zen Maru Gothic (Google Fonts)                          |

## 3. Project Structure

```text
nullhodo.com/
├── .github/
│   └── workflows/
│       └── deploy.yml             - Builds and deploys to GitHub Pages on push to main
│
├── public/                        - Files served as-is
│   ├── assets/
│   │   ├── ogp.jpg                - OGP image for social previews
│   │   └── screenshot.png         - Screenshot used in this README
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   │   └── artworks/              - Artwork images (optimized at build time)
│   │       ├── golden-ratio-animation.jpg
│   │       ├── bad-apple-console.jpg
│   │       ├── coin-toss.png
│   │       └── genart-misc-*.{png,jpg}   - Sketches for the "Other Sketches" gallery
│   │
│   ├── components/
│   │   ├── LanguageBanner.astro   - Banner suggesting the Japanese version to Japanese-speaking visitors
│   │   ├── LanguageSwitcher.astro - EN / JA toggle in the header
│   │   ├── SketchGallery.astro    - "Other Sketches" grid and lightbox viewer
│   │   └── TextLines.astro        - Paragraph with preferred line breaks
│   │
│   ├── config/
│   │   ├── artworkImage.ts        - Thumbnail optimization options
│   │   └── site.ts                - Site name and social links
│   │
│   ├── i18n/
│   │   └── translations.ts        - All UI text for English and Japanese
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro       - Shared <head>, header and language UI
│   │
│   ├── pages/                     - Routes (each renders a view with its locale)
│   │   ├── index.astro            - Top page (English)
│   │   ├── artworks.astro         - Artworks page (English)
│   │   └── ja/
│   │       ├── index.astro        - Top page (Japanese)
│   │       └── artworks.astro     - Artworks page (Japanese)
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── views/
│   │   ├── HomeView.astro         - Top page content
│   │   └── ArtworksView.astro     - Artworks page content
│   │
│   └── env.d.ts
│
├── astro.config.mjs               - Site URL and i18n routing
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml            - Allows build scripts for esbuild and sharp
└── .prettierrc
```

## 4. Getting Started

### 4-1. Requirements

-   Node.js 22 or later
-   pnpm

### 4-2. Commands

| Command        | Action                                         |
| :------------- | :--------------------------------------------- |
| `pnpm install` | Install dependencies                           |
| `pnpm dev`     | Start the local dev server at `localhost:4321` |
| `pnpm build`   | Build the production site to `./dist/`         |
| `pnpm preview` | Preview the production build locally           |

## 5. Internationalization

English is the default locale, and Japanese pages live under `/ja/`.

| Page     | English      | Japanese        |
| :------- | :----------- | :-------------- |
| Top      | `/`          | `/ja/`          |
| Artworks | `/artworks/` | `/ja/artworks/` |

-   All UI text is defined in `src/i18n/translations.ts`. Edit this file to change wording in either language.
-   Each page sets `hreflang` alternates, a canonical URL and JSON-LD structured data.
-   Visitors whose browser language is Japanese see a banner linking to the Japanese version. Once they follow or dismiss it, the choice is stored in `localStorage` and the banner is not shown again.

## 6. Adding Artworks

### 6-1. Other Sketches

Add an image named `genart-misc-<number>.png` (or `.jpg` / `.jpeg`) to `src/assets/artworks/`. It appears in the gallery automatically, in numerical order. No code changes are needed.

At build time, images are converted to WebP (400px and 800px wide, served via `srcset`) with metadata removed. They are displayed cropped to 4:3 with CSS `object-fit`.

### 6-2. Featured Works

Featured works are listed in `src/views/ArtworksView.astro`, which both languages share. To add one:

1. Put the thumbnail image in `src/assets/artworks/`
2. Add the title and description to both `en` and `ja` in `src/i18n/translations.ts`
3. Add the entry to the `artworks` array in `src/views/ArtworksView.astro`

## 7. Deployment

Pushing to `main` triggers the [Deploy workflow](.github/workflows/deploy.yml), which builds the site with `withastro/action` (Node.js 22) and publishes it to GitHub Pages. It can also be run manually from the Actions tab.
