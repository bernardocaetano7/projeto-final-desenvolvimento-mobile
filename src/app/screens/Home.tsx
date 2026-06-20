import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import {FlatList, StyleSheet, Text, View, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';

const url = 'https://pokeapi.co/api/v2/pokemon?limit=151';

export default function Home({ navigation }: any) {

    const [pokemon, setPokemon] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    async function listarPokemons() {
        setLoading(true);

        try {
            const resposta = await fetch(url);
            const data = await resposta.json();
            setPokemon(data.results);
        } catch (erro) {
            console.log('Erro: ', erro);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        listarPokemons();
    }, []);

    if (loading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="red" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lista de Pokémons</Text>

            <FlatList
                data={pokemon}
                keyExtractor={(item) => item.url}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() =>
                            navigation.navigate('Detalhes', {
                                nomePokemon: item.name,
                            })
                        }
                    >
                        <Text>Nome: {item.name}</Text>
                        <Text> - Toque para ver detalhes</Text>
                    </TouchableOpacity>
                )}
            />

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginTop: 40,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        marginBottom: 10,
        backgroundColor: '#f87777',
        borderRadius: 8,
    },

    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});