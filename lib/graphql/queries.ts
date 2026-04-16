import { gql } from "@apollo/client";

/**
 * GraphQL queries for the Rick and Morty API.
 *
 * Explore the schema interactively here: https://rickandmortyapi.com/graphql
 *
 * TODO: Write a query named `GET_CHARACTERS` that accepts an optional `page: Int`
 * argument and returns at least the following fields for each character:
 *   - id
 *   - name
 *   - image
 *   - status
 *   - species
 *   - gender
 *   - origin { name }
 *   - location { name }
 * Also return the `info` object (pages, next, prev) so you can implement
 * pagination for the optional "Load More" bonus.
 *
 * Hint: the root field is `characters(page: $page)` and it returns `{ info, results }`.
 */
export const GET_CHARACTERS = gql`
  query GetCharacters($page: Int) {
    characters(page: $page) {
      info {
        count
        pages
        next
        prev
      }
      results {
        id
        name
        status
        species
        gender
        image
        origin {
          name
        }
        location {
          name
        }
        episode {
          id
        }
      }
    }
  }
`;

export const GET_CHARACTERS_BY_IDS = gql`
  query GetCharactersByIds($ids: [ID!]!) {
    charactersByIds(ids: $ids) {
      id
      name
      status
      species
      gender
      image
      origin {
        name
      }
      location {
        name
      }
      episode {
        id
      }
    }
  }
`;
