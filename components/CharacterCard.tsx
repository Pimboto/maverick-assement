"use client";

import { Card, Chip, Button } from "@heroui/react";
import { Heart } from "lucide-react";
import { Character, CharacterStatus } from "@/types/character";

interface CharacterCardProps {
  character: Character;
  isFavorite: boolean;
  onToggleFavorite: (character: Character) => void;
}

export function CharacterCard({ character, isFavorite, onToggleFavorite }: CharacterCardProps) {
  const getStatusColor = (status: CharacterStatus) => {
    if (status === "Alive") return "success";
    if (status === "Dead") return "danger";
    return "default";
  };

  return (
    <Card className="p-4 relative">
      <img
        src={character.image}
        alt={character.name}
        className="rounded mb-2"
      />
      {/* Option fallback to avoid TypeScript errors if Card.Title isn't strongly exported by HeroUI type definitions */}
      <h3 className="font-bold text-lg mb-1">{character.name}</h3>
      <div className="mb-2">
        <Chip color={getStatusColor(character.status)}>{character.status}</Chip>
      </div>
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>
      <p>Origin: {character.origin?.name}</p>
      <p>Location: {character.location?.name}</p>

      <Button
        isIconOnly
        variant="danger"
        onPress={() => onToggleFavorite(character)}
        className="absolute top-2 right-2"
      >
        <Heart
          size={20}
          fill={isFavorite ? "red" : "none"}
          color={isFavorite ? "red" : "currentColor"}
        />
      </Button>
    </Card>
  );
}
