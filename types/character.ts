/**
 * Type definitions for the Rick and Morty GraphQL API.
 *
 * Keep these in sync with the fields you request in `lib/graphql/queries.ts`.
 * Do NOT use `any` — the evaluation criteria explicitly forbid it.
 *
 * TODO: Flesh out these interfaces based on the fields returned by your query.
 * Suggested shape:
 *   - `Character` — id, name, image, status, species, gender, origin, location
 *   - `CharacterStatus` — a union of "Alive" | "Dead" | "unknown"
 *   - `CharactersResponse` — { info: Info; results: Character[] }
 *   - `Info` — count, pages, next, prev
 */

export type CharacterStatus = "Alive" | "Dead" | "unknown";

export interface Origin {
  name: string 
}
export interface Location{
name:string
}

export interface Character {
  id: string;
  name: string;
  status: CharacterStatus
  species: string
  gender: string
  origin: Origin
  location: Location
  image:string
  episode: {id:string}[]
  // TODO: add the remaining fields you request in GET_CHARACTERS.
}

// TODO: define `Info` and `CharactersResponse` here.
export interface Info {
  count: number;
  pages: number;
  next: number | null;
  prev: number | null;
}

export interface CharactersResponse {
  characters: {
    info: Info;
    results: Character[];
  };
}

export interface CharactersByIdsResponse {
  charactersByIds: Character[];
}