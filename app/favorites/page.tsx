"use client";
import { CharacterStatus } from "@/types/character";
import { Card, Chip, Button } from "@heroui/react";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorite";
import Link from "next/link";
import { useState, useEffect } from "react";
import { CharacterCard } from "@/components/CharacterCard";

export default function FavoritesPage() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getStatusColor = (status: CharacterStatus) => {
    if (status === "Alive") return "success";
    if (status === "Dead") return "danger";
    return "default";
  };

  if (!mounted) return null;

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold">My Favorites ({favorites.length})</h1>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={48} className="mx-auto text-foreground/20 mb-4" />
          <h2 className="text-xl font-semibold mb-2">No favorites yet</h2>
          <p className="text-foreground/60 mb-6">Go back and add some characters to your favorites!</p>
          <Link href="/">
            <Button >Explore Characters</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {favorites.map((character) => (
            <CharacterCard 
              key={character.id} 
              character={character} 
              isFavorite={isFavorite(character.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </main>
  );
}
