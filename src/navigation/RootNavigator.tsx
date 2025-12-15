import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { NavigationContainer } from "@react-navigation/native";
import { colors } from "../theme/colors";
import PokemonListScreen from "../screens/PokemonListScreen";
import PokemonDetailScreen from "../screens/PokemonDetailScreen";


const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="PokemonList"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: colors.primary,
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                    headerShadowVisible: true,
                    animation: 'slide_from_right'
                }}
            >
                <Stack.Screen
                    name='PokemonList'
                    component={PokemonListScreen}
                    options={{
                        title: 'Pokemon List',
                        headerLargeTitleEnabled: true,
                    }}
                />
                <Stack.Screen
                    name='PokemonDetail'
                    component={PokemonDetailScreen}
                    options={({route}) => ({
                        title: route.params.pokemonName,
                        headerBackTitle: 'Back',
                    })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}