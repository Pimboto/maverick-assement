# Rick and Morty Explorer — Technical Test

Welcome! This repository is the starting point for the **Junior Frontend Developer** technical test.
The base is already wired up — your job is to build the features on top of it.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **HeroUI v3** — `@heroui/react@beta` (Tailwind v4 + React Aria)
- **Tailwind CSS v4**
- **Apollo Client** for GraphQL
- **Rick and Morty GraphQL API** — https://rickandmortyapi.com/graphql

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy the example environment file
cp .env.example .env.local

# 3. Run the dev server
npm run dev
```

Open http://localhost:3000 in your browser.

Useful scripts:

```bash
npm run lint        # Run ESLint
npm run typecheck   # Run the TypeScript compiler without emitting files
npm run build       # Production build
```

## Project Structure

```
app/                  Next.js App Router pages and layouts
  layout.tsx          Root layout (Server Component)
  providers.tsx       Client-side providers (Apollo)
  page.tsx            Home page — start here
  globals.css         Tailwind v4 + HeroUI styles
components/           Reusable React components (create yours here)
hooks/                Custom hooks, including localStorage (create yours here)
lib/
  apollo-client.ts    Apollo Client instance
  graphql/
    queries.ts        GraphQL queries (one placeholder to replace)
types/
  character.ts        TypeScript interfaces for the API response
```

## What You Need to Build

### Core (required)

- [ ] Write the `GET_CHARACTERS` GraphQL query in `lib/graphql/queries.ts`.
- [ ] Define proper TypeScript types in `types/character.ts` (no `any`).
- [ ] Fetch and display characters on the home page using Apollo Client.
- [ ] Render each character in a HeroUI `Card` with: image, name, status
      (colored `Badge`: green / red / gray), species, gender.
- [ ] Loading state using HeroUI `Skeleton`.
- [ ] Error state using a friendly HeroUI component.
- [ ] Search `Input` (HeroUI) to filter characters by name on the client.
- [ ] Heart button on each card that toggles a favorite, persisted in `localStorage`.
- [ ] A "My Favorites" view (a HeroUI `Tabs` or a second route) that lists saved
      characters loaded from `localStorage`, with the option to remove them.
- [ ] Responsive layout (works on mobile).

### Bonus (optional but appreciated)

- [ ] Clicking a card opens a HeroUI `Modal` with origin, location, and episode count.
- [ ] "Load More" button using the `page` argument for pagination.
- [ ] Nice empty states (no search results, no favorites yet).

## Rules

- **Use HeroUI v3 components** for UI. Do not build custom styled `<div>`s when
  an equivalent HeroUI component exists (`Card`, `Button`, `Input`, `Modal`,
  `Badge`, `Skeleton`, `Tabs`, etc.).
- **No `any` types.** Everything must be properly typed.
- **Use `onPress` instead of `onClick`** on HeroUI interactive components.
- **Keep code clean.** Small components, clear names, no dead code.
- **Comments in English only.**

## Delivery

1. Clone the repo.
2. Create a new branch (e.g. `feature/<your-name>`).
3. Commit your work in small, meaningful commits.
4. Push the branch and open a Pull Request.
5. In the PR description, briefly explain what you built and any trade-offs.

## Docs You'll Probably Need

- HeroUI v3 components: https://v3.heroui.com/docs/react/components
- Apollo Client (React): https://www.apollographql.com/docs/react
- Rick and Morty schema: https://rickandmortyapi.com/documentation/#graphql

Good luck, and have fun exploring the multiverse! 🛸
