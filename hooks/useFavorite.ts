"use client";

import { useEffect, useState } from "react";
import { Character } from "@/types/character";

const STORAGE_KEY = "favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Character[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (character: Character) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === character.id);
      if (exists) {
        return prev.filter((f) => f.id !== character.id);
      }
      return [...prev, character];
    });
  };

  const isFavorite = (id: string | number) => {
    return favorites.some((f) => String(f.id) === String(id));
  };

  return { favorites, toggleFavorite, isFavorite };
}