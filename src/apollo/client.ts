import {ApolloClient, InMemoryCache, HttpLink} from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AsyncStorageWrapper, persistCache } from "apollo3-cache-persist";

const cache = new InMemoryCache({
    typePolicies: {
        Query: {
            fields: {
                pokemon: {
                    keyArgs: false,
                    merge(existing = [], incoming) {
                        return [...existing, ...incoming];
                    }
                },
            },
        },
    },
});

export async function initializeApolloClient() {
    await persistCache({
        cache,
        storage: new AsyncStorageWrapper(AsyncStorage),
        maxSize: 1048576, //1mb
    });

    const client = new ApolloClient({
        link: new HttpLink({
            uri: "https://graphql.pokeapi.co/v1beta2",
        }),
        cache,
        defaultOptions: {
            watchQuery: {
                fetchPolicy: 'cache-and-network',
                errorPolicy: 'all',
            },
            query: {
                fetchPolicy: 'cache-first',
                errorPolicy: 'all',
            },
        },
    });

    return client;
}