import { ActivityIndicator, StyleSheet, View } from 'react-native';
import type { ApolloClient } from '@apollo/client';
import { useEffect, useState } from 'react';
import { initializeApolloClient } from './src/apollo/client';
import { colors } from './src/theme/colors';

import { ApolloProvider } from '@apollo/client/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
    const [client, setClient] = useState<ApolloClient | null>(null);
    
    useEffect(() => {
        initializeApolloClient().then(setClient);
    }, []);

    if (!client) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        )
    }

    return (
        <ApolloProvider client={client}>
            <SafeAreaProvider>
                <RootNavigator />
            </SafeAreaProvider>
        </ApolloProvider>
    );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});