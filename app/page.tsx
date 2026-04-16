"use client";

/**
 * Home page — the main character explorer.
 *
 * Requirements (see README.md for the full list):
 *   1. Fetch characters from the Rick and Morty GraphQL API using Apollo Client.
 *      - Use the `useQuery` hook and the `GET_CHARACTERS` query from
 *        `lib/graphql/queries.ts` (you still need to write that query).
 *   2. Render a responsive grid of characters using HeroUI <Card /> components.
 *      - Show: image, name, status (colored Badge), species, gender.
 *   3. Handle the loading state with HeroUI <Skeleton /> components.
 *   4. Handle errors with a friendly HeroUI message (Alert, Card, or similar).
 *   5. Add a HeroUI <Input /> search bar that filters the list by name
 *      on the client side.
 *   6. Add a ❤️ button on each card that toggles a character as favorite
 *      (store favorites in localStorage — see `hooks/` folder).
 *   7. Expose a way to switch to the "My Favorites" view — either a HeroUI
 *      <Tabs /> component here, or a separate route at `/favorites`.
 *
 * Bonus:
 *   - Click a card → open a HeroUI <Modal /> with origin, location, episode count.
 *   - "Load More" button using the `page` argument for pagination.
 *   - Nice empty states when filters or favorites return no results.
 *
 * Rules:
 *   - Use HeroUI v3 components for UI — do not build custom styled divs when
 *     a HeroUI component exists.
 *   - Use `onPress` (not `onClick`) on HeroUI interactive components.
 *   - Extract reusable pieces into `components/` (e.g. CharacterCard, SearchBar,
 *     FavoriteButton, CharacterModal). Keep this page thin.
 */
export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Rick and Morty Explorer</h1>

      {/* TODO: replace this placeholder with the real UI. */}
      <p className="text-foreground/70">
        Start here — implement the character list, search, and favorites.
      </p>
      <p className="text-sm text-foreground/50 mt-4">
        Tip: visit <a className="underline" href="/showcase">/showcase</a> to see the
        HeroUI components already wired to the Tailwind theme and the dark-mode toggle.
      </p>
    </main>
  );
}
