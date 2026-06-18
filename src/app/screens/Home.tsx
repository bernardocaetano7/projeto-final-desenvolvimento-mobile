import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';


const url = 'https://pokeapi.co/api/v2/pokemon?limit=151';



export default function Home({ navigation }: any) {

    const [pokemon, setPokemon] = useState();
    const [loading, setLoading] = useState(false);

    async function listarPokemons() {
        setLoading(true);
        try {
            const resposta = await fetch(url);
            const data = await resposta.json();
            setPokemon(data.results)
        } catch (erro) {
            console.log('Erro: ', erro)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        listarPokemons()
    }, [])

    if (loading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size={"large"} color={"red"} />
            </View>

        )
    }


    return (

        <View style={styles.container}>
            <Text style={styles.title}>Lista de Pokemons</Text>

            <FlatList
                nestedScrollEnabled
                scrollEnabled
                data={pokemon}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text> Nome: {item.name}</Text>
                    </View>
                )} keyExtractor={(pokemon) => pokemon.url} />

            <Button
                title="Ir para detalhes"
                onPress={() => navigation.navigate('Detalhes')}
            />
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    Image: {

    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        backgroundColor: "#f87777",
        borderRadius: 8,
    },
    loading: {
        flex: 1,
        backgroundColor: "#f1111",
        alignItems: "center",
        justifyContent: "center"
    }
});
