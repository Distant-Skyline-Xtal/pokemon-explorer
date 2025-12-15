import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import type { PokemonDetailScreenProps } from '../types/navigation';
import { useQuery } from '@apollo/client/react';
import { GetPokemonDetailQuery, GetPokemonDetailQueryVariables } from '../graphql/types.generated';
import { GET_POKEMON_DETAIL } from '../graphql/queries';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { capitalize, formatFlavorText, formatHeight, formatPokemonId, formatStatName, formatWeight, getStatColor, getTypeColor } from '../utils/helpers';
import { borderRadius, spacing } from '../theme/spacing';
import { colors } from '../theme/colors';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function PokemonDetailScreen({ route }: PokemonDetailScreenProps) {
  const { pokemonId } = route.params;
  const {data, loading, error, refetch} = useQuery<
    GetPokemonDetailQuery,
    GetPokemonDetailQueryVariables
  >(GET_POKEMON_DETAIL, {
    variables: {
      id: pokemonId
    }
  });

  if (loading) return (<LoadingSpinner/ >);

  if (error || !data?.pokemon[0]) {
    return <ErrorMessage
      message={error?.message || 'Failed to load Pokemon details'}
      onRetry={refetch} 
    />
  }

  const pokemon = data.pokemon[0];
  const primaryType = pokemon.pokemontypes[0].type?.name || 'normal';
  const typeColor = getTypeColor(primaryType);
  const spriteURL = pokemon.pokemonsprites[0].sprites.front_default;
  const flavorText = pokemon.pokemonspecy?.pokemonspeciesflavortexts[0].flavor_text;
  
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, {backgroundColor: typeColor}]}>      
        <View style={[styles.headerContent]}>
          <Text style={styles.pokemonId}>{formatPokemonId(pokemon.id)}</Text>
          <Text style={styles.pokemonName}>{capitalize(pokemon.name)}</Text>

          {/* Type Badges */}
          <View style={styles.typesContainer}>
            {pokemon.pokemontypes.map((typeObj) => (
              <View
                key={typeObj.type?.id}
                style={[
                  styles.typeBadge, {backgroundColor: getTypeColor(typeObj.type?.name)}
                ]}
              >
                <Text style={styles.typeText}>
                  {capitalize(typeObj.type?.name || 'normal')}
                </Text>
              </View>
            ))}
          </View>

          {/* Image */}
          <View style={styles.imageContainer}
          >
            {spriteURL ? (
              <Image source={{uri: spriteURL}} 
                style={styles.image}
                resizeMode='contain'
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.placeholderText}>?</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Content Sections */}
      <View style={styles.content}>
        {/* Flavor Text / Description */}
        {flavorText && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.flavorText}>
              {formatFlavorText(flavorText)}
            </Text>
          </View>
        )}

        {/* Physical Characteristics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Physical Traits</Text>
          <View style={styles.physicalTraits}>
            <View style={styles.traitCard}>
              <Text style={styles.traitLabel}>Height</Text>
              <Text style={styles.traitValue}>
                {pokemon.height && formatHeight(pokemon.height)}
              </Text>
            </View>
            <View style={styles.traitCard}>
              <Text style={styles.traitLabel}>Weight</Text>
              <Text style={styles.traitValue}>
                {pokemon.weight && formatWeight(pokemon.weight)}
              </Text>
            </View>
            {pokemon.base_experience && (
              <View style={styles.traitCard}>
                <Text style={styles.traitLabel}>Base XP</Text>
                <Text style={styles.traitValue}>{pokemon.base_experience}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Abilities */}
        {pokemon.pokemonabilities && pokemon.pokemonabilities.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Abilities</Text>
            <View style={styles.abilitiesList}>
              {pokemon.pokemonabilities.map((abilityObj, index) => (
                <View
                  key={`${abilityObj.ability?.id}-${index}`}
                  style={[
                    styles.abilityChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.flavorText,
                    ]}
                  >
                    {abilityObj.ability && capitalize(abilityObj.ability.name)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Base Stats */}
          {pokemon.pokemonstats && pokemon.pokemonstats.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Base Stats</Text>
              <View style={styles.statsContainer}>
                {pokemon.pokemonstats.map((statObj) => {
                  if (!statObj.stat || !statObj.stat.name) return;

                  const statName = formatStatName(statObj.stat.name);
                  const statValue = statObj.base_stat;
                  const statColor = getStatColor(statValue);
                  const statPercentage = Math.min((statValue / 255) * 100, 100);

                  return (
                    <View key={statObj.stat.id} style={styles.statRow}>
                      <Text style={styles.statName}>{statName}</Text>
                      <Text style={styles.statValue}>{statValue}</Text>
                      <View style={styles.statBarBackground}>
                        <View
                          style={[
                            styles.statBarFill,
                            {
                              width: `${statPercentage}%`,
                              backgroundColor: statColor,
                            },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })}
                
                {/* Total Stats */}
                <View style={styles.totalStatsRow}>
                  <Text style={styles.totalStatsLabel}>Total</Text>
                  <Text style={styles.totalStatsValue}>
                    {pokemon.pokemonstats.reduce((sum, stat) => sum + stat.base_stat, 0)}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  header: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    marginBottom: spacing.md,
  },
  pokemonId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: spacing.xs,
  },
  pokemonName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: spacing.md,
    textTransform: 'capitalize',
  },
  typesContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.lg,
  },
  typeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    textTransform: 'uppercase',
  },
  imageContainer: {
    width: SCREEN_WIDTH * 0.6,
    height: SCREEN_WIDTH * 0.6,
    alignSelf: 'center',
    marginTop: spacing.lg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.lg,
  },
  placeholderText: {
    fontSize: 72,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: 'bold',
  },
  content: {
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  flavorText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  physicalTraits: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  traitCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  traitLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  traitValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  abilitiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  abilityChip: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statsContainer: {
    gap: spacing.md,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  statName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    width: 80,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    width: 40,
    textAlign: 'right',
  },
  statBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: colors.border,
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: borderRadius.sm,
  },
  totalStatsRow: {
    flexDirection: 'row',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing.sm,
    alignContent: 'center',
    justifyContent: 'center',
  },
  totalStatsLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    width: 80,
  },
  totalStatsValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    width: 40,
    textAlign: 'right',
  },
  spritesGallery: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
});