import {colors} from '../theme/colors';

export function getTypeColor(type: string | undefined): string {
    if (type === undefined) {
        return colors.types.normal;
    }
    return colors.types[type as keyof typeof colors.types] || colors.types.normal; 
}

export function formatPokemonId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
}

export function capitalize(text: string): string {
    return text.trimStart().charAt(0).toUpperCase() + text.slice(1);
}

export function getSpriteUrl(sprites: any): string | null {
    return '';
}

export function formatHeight(height: number): string {
    const meters = height / 10;
    return `${meters.toFixed(1)} m`;
}

export function formatWeight(weight: number): string {
    const kg = weight / 10;
    return `${kg.toFixed(1)} kg`;
}

export function formatStatName(statName: string): string {
    const nameMap: Record<string, string> = {
        hp: 'HP',
        attack: 'Attack',
        defense: 'Defense',
        'special-attack': 'Sp. Atk',
        'special-defense': 'Sp. Def',
        speed: 'Speed',
    };

    return nameMap[statName] || capitalize(statName);
}

export function getStatColor(value: number): string {
    if (value >= 120) return '#4CAF50'; // Green
    if (value >= 90) return '#8BC34A'; // Light Green
    if (value >= 60) return '#FFC107'; // Amber
    if (value >= 30) return '#FF9800'; // Orange
    return '#F44336'; // Red
}

export function formatFlavorText(flavorText: string): string {
    return flavorText.replaceAll('\n', '').replaceAll(`\f`, '');
}