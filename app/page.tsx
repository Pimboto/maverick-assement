"use client";
import { useQuery } from "@apollo/client";
import { GET_CHARACTERS } from "@/lib/graphql/queries";
import { CharactersResponse, CharacterStatus,Character } from "@/types/character";
import { Card, Skeleton,Input,  Alert } from "@heroui/react";
import { useState } from "react";
import { useFavorites } from "@/hooks/useFavorite";
import { CharacterCard } from "@/components/CharacterCard";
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
  const { data, loading, error } = useQuery<CharactersResponse>(GET_CHARACTERS);
  const [search, setSearch] = useState("");
  const { toggleFavorite, isFavorite } = useFavorites();
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isOpen, setIsOpen] = useState(false);

if (loading) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <Card key={i} className="p-4 relative">
          <Skeleton className="w-full h-40 mb-4 rounded" />
          <Skeleton className="w-3/4 h-4 mb-2 rounded" />
          <Skeleton className="w-1/2 h-4 rounded" />
        </Card>
      ))}
    </div>
  );
}
  if (error) {
    return <Alert>Error loading information...</Alert>;
  }

  const characters = data?.characters.results ?? [];
  const filteredCharacters = characters.filter((character) =>
  character.name.toLowerCase().includes(search.toLowerCase())
);

const getStatusColor = (status: CharacterStatus) => {
  if (status === "Alive") return "success";
  if (status === "Dead") return "danger";
  return "default";
};
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl  font-bold mb-6">Rick and Morty Explorer</h1>
      <Input type="text" placeholder="Search character..." className="border p-2 mb-6 w-full rounded" value={search} onChange={(e) => setSearch(e.target.value)}/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {filteredCharacters.map((character) => (
          <CharacterCard 
            key={character.id} 
            character={character} 
            isFavorite={isFavorite(character.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
      

      <p className="text-sm text-foreground/50 mt-4">
        Tip: visit{" "}
        <a className="underline" href="/showcase">
          /showcase
        </a>{" "}
        to see the HeroUI components already wired to the Tailwind theme and the
        dark-mode toggle.
      </p>
    </main>
  );
}
