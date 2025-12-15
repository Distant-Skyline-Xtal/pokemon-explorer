import React from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, Text, View, Image } from 'react-native';
import { borderRadius, spacing } from '../theme/spacing';
import { capitalize, formatPokemonId, getTypeColor } from '../utils/helpers';
import { GetPokemonDetailQuery, GetPokemonListQuery } from '../graphql/types.generated';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_MARGIN = spacing.sm;
const CARD_WIDTH = (SCREEN_WIDTH - (CARD_MARGIN * 5)) / 2;

type PokemonCardProps = {
    id: number;
    name: string;
    sprites: GetPokemonListQuery['pokemon'][0]['pokemonsprites'][0]['sprites'] | null;
    types: GetPokemonListQuery['pokemon'][0]['pokemontypes'];
    onPress: () => void;
};

export default function PokemonCard({
    id, 
    name, 
    sprites,
    types,
    onPress
}: PokemonCardProps) {
    
    const primaryType = (types[0]?.type?.name) || 'normal';
    const typeColor = getTypeColor(primaryType);
    return (
        <TouchableOpacity
            style={[styles.card, {backgroundColor: typeColor}]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Text style={styles.id}>{formatPokemonId(id)}</Text>

            <View style={styles.nameContainer}>
                <Text style={styles.name} numberOfLines={1}>
                    {capitalize(name)}
                </Text>
            </View>

            <View style={styles.imageContainer}>
                {sprites ? (
                    <Image
                        source={{uri: sprites}}
                        style={styles.image}
                        resizeMode='contain' 
                    />
                ) : (
                    <View style={styles.imagePlaceholder}>
                        <Text style={styles.placeholderText}>?</Text>
                    </View>
                )}
            </View>

            <View style={styles.typesContainer}>
                {types.map((typesObj) => (
                    <View
                        key={typesObj.type?.id}
                        style={[
                            styles.typesBadge,
                            {backgroundColor: `rgba(255, 255, 255, 0.3)`},
                        ]}
                    >
                        <Text style={styles.typesText}>
                            {typesObj.type && capitalize(typesObj.type?.name)}
                        </Text>
                    </View>
                ))

                }
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        margin: CARD_MARGIN,
        borderRadius: borderRadius.lg,
        padding: spacing.sm,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    id: {
        fontSize: 12,
        fontWeight: 'bold',
        color: 'rgba(0, 0, 0, 0.5)',
        marginBottom: spacing.sm,
    },
    imageContainer: {
        width: '100%',
        height: CARD_WIDTH * 0.7,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: borderRadius.md,
        marginBottom: spacing.sm,
    },
    image: {
        width: '100%',
        height: '100%'
    },
    imagePlaceholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 48,
        color: 'rgba(255, 255, 255, 0.5)',
        fontWeight: 'bold',
    }, 
    nameContainer: {
        marginBottom: spacing.sm,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        textTransform: 'capitalize'
    },
    typesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    typesText: {
        fontSize: 10,
        fontWeight: '600',
        color: '#fff',
        textTransform: 'uppercase',
    },
    typesBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.sm / 2,
        borderRadius: borderRadius.sm,
    }
})