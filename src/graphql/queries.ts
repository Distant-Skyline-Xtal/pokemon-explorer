import {gql} from '@apollo/client';

export const GET_POKEMON_LIST = gql`
  query GetPokemonList($limit: Int!, $offset: Int!) {
    pokemon(
      limit: $limit
      offset: $offset
      order_by: { id: asc }
    ) {
      id
      name
      height
      weight
      pokemonsprites {
        sprites(path: "front_default")
      }
      pokemontypes {
        type {
          id
          name
        }
      }
    }
  }
`;

export const GET_POKEMON_DETAIL = gql`
    query GetPokemonDetail($id: Int!) {
    pokemon(where: { id: { _eq: $id } }) {
      id
      name
      height
      weight
      base_experience
      pokemonsprites {
        sprites
      }
      pokemontypes {
        type {
          id
          name
        }
      }
      pokemonstats {
        base_stat
        stat {
          id
          name
        }
      }
      pokemonabilities {
        ability {
          id
          name
        }
      }
      pokemonspecy {
        pokemonspeciesflavortexts(
          where: { language_id: { _eq: 9 } }
          limit: 1
        ) {
          flavor_text
        }
      }
    }
  }
`;

export const SEARCH_POKEMON = gql`
    query SearchPokemon($name: String!) {
        pokemon(
            where: { name: { _ilike: $name } }
            limit: 20
        ) {
            id
            name
            height
            weight
            pokemonsprites {
                sprites
            }
            pokemontypes {
                type {
                id
                name
                }
            }
        }
    }    
`;