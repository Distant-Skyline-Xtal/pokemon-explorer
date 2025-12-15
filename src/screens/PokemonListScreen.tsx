import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import type { PokemonListScreenProps } from '../types/navigation';
import { useQuery } from '@apollo/client/react';
import { GetPokemonListQuery, GetPokemonListQueryVariables, useGetPokemonListQuery } from '../graphql/types.generated';
import { GET_POKEMON_LIST } from '../graphql/queries';
import { colors } from '../theme/colors';
import PokemonCard from '../components/PokemonCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { spacing } from '../theme/spacing';
import { capitalize } from '../utils/helpers';


const ITEMS_PER_PAGE = 20;

export default function PokemonListScreen({ navigation }: PokemonListScreenProps) {
    const {data, loading, error, fetchMore, refetch, networkStatus} = 
    useQuery<
        GetPokemonListQuery,
        GetPokemonListQueryVariables
    >(GET_POKEMON_LIST, {
        variables: {
            limit: ITEMS_PER_PAGE,
            offset: 0,
        },
        notifyOnNetworkStatusChange: true,
    });

    const pokemonList = data?.pokemon || [];
    const isRefetching = networkStatus === 4;

    const handleRefresh = useCallback(() => {
        refetch();
    }, [refetch]);

    const handleLoadMore = useCallback(() => {
        if (loading || !pokemonList.length) return;
        fetchMore({
            variables: {
                offset: pokemonList.length,
                limit: ITEMS_PER_PAGE,
            }
        })
    }, [loading, pokemonList.length, fetchMore]);

    const handlePokemonPress = useCallback((id: number, name: string) => {
        navigation.navigate('PokemonDetail', {
            pokemonId: id,
            pokemonName: name
        });
    }, [navigation]);

    const renderPokemonCard = useCallback(
        ({item}: {item: GetPokemonListQuery['pokemon'][0]}) => {
            return (
                <PokemonCard
                    id={item.id}
                    name={item.name}
                    types={item.pokemontypes}
                    sprites={item.pokemonsprites[0].sprites}
                    onPress={() => handlePokemonPress(item.id, capitalize(item.name))}
                />
            );
        }
    , [handlePokemonPress]);

    const renderFooter = useCallback(() => {
        if (!loading) return;
        return (
            <View
                style={styles.footer}
            >
                <ActivityIndicator size="small" color={colors.primary} />
            </View>
        )
    }, [loading]);

    const keyExtractor = useCallback(
        (item: GetPokemonListQuery['pokemon'][0]) => `pokemon=${item.id}-${Math.random()}`
    , []);

    if (loading && !pokemonList.length) {
        return (<LoadingSpinner />);
    };

    if (error && !pokemonList.length) {
        return (<ErrorMessage />);
    };



    return (
        <View style={styles.container}>
            <FlatList
                data={pokemonList}
                renderItem={renderPokemonCard}
                keyExtractor={keyExtractor}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
                refreshControl={
                    <RefreshControl 
                        refreshing={isRefetching}
                        onRefresh={handleRefresh}
                        tintColor={colors.primary}
                        colors={[colors.primary]}
                    />
                }
                showsVerticalScrollIndicator={true}

                removeClippedSubviews={true}
                maxToRenderPerBatch={10}
                updateCellsBatchingPeriod={50}
                initialNumToRender={10}
                windowSize={10}
            >

            </FlatList>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    footer: {
        paddingVertical: spacing.lg,
        alignItems: 'center',
    },
    listContent: {
        padding: spacing.xs
    }
});