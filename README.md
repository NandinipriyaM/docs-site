# Docs Site – Multi-Language Versioned Documentation (Next.js + Docker)

This project is a documentation portal built with **Next.js App Router**.  
It supports:

- Multiple documentation versions (v1, v2, v3)
- Multiple languages (en, es, fr, de)
- Markdown-based content
- Dynamic routing
- Incremental Static Regeneration (ISR)
- Language switcher
- Theme switcher (light/dark)
- Sidebar navigation
- Table of contents
- Code blocks with copy-to-clipboard
- Feedback widget
- Client-side search
- API Reference page using Swagger UI
- Fully containerized with Docker

---

## 1. Project Structure

```
docs_site
├── app
│ └── [locale]
│ ├── layout.tsx
│ └── docs
│ └── [version]
│ └── [slug]
│ └── page.tsx
├── components
│ ├── Sidebar.tsx
│ ├── LanguageSwitcher.tsx
│ ├── ThemeSwitcher.tsx
│ ├── VersionSelector.tsx
│ ├── Search.tsx
│ ├── TableOfContents.tsx
│ ├── CodeBlock.tsx
│ ├── CopyButton.tsx
│ └── FeedbackWidget.tsx
├── lib
│ ├── docs.ts
│ └── i18n.ts
├── _docs
│ ├── v1
│ │ └── en
│ │ ├── introduction.md
│ │ └── getting-started.md
│ └── v2
│ └── en
│ └── introduction.md
├── public
│ └── openapi.json
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```
## 2. Writing Documentation Content

Each page is a Markdown file stored in:
  - _docs/<version>/<language>/<slug>.md
Example URL:
  - /en/docs/v1/getting-started
Corresponding file:
  - _docs/v1/en/getting-started.md
---

## 3. Running Locally with Docker

### Build and start the app

```bash
docker-compose up --build
```
After it starts, open in browser:
```bash
 http://localhost:3000
 ```
Open a documentation page:
```bash
http://localhost:3000/en/docs/v1/introduction
http://localhost:3000/en/docs/v1/getting-started
```
---

## 3. Running Locally with Docker

### Build and start the app

```bash
docker-compose up --build
```

- After it starts, open in your browser:
```
http://localhost:3000
```
- Open documentation pages:
```
http://localhost:3000/en/docs/v1/introduction
http://localhost:3000/en/docs/v1/getting-started
```

## 4. Incremental Static Regeneration (ISR)

Docs pages are pre-rendered and automatically refreshed every 60 seconds
without rebuilding the whole app.

In:
```
app/[locale]/docs/[version]/[slug]/page.tsx

export const revalidate = 60;
```
## 5. Internationalization (i18n)

Supported locales:
```
en, es, fr, de
```
## Tech Stack

- Next.js (App Router)

- React + TypeScript

- Markdown (gray-matter + react-markdown)

- Tailwind CSS (optional styling)

- Swagger UI React

- Docker & Docker Compose