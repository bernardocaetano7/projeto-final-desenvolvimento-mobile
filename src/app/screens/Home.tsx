
import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View, ActivityIndicator, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { PressStart2P_400Regular, useFonts } from '@expo-google-fonts/press-start-2p';
import { VT323_400Regular } from '@expo-google-fonts/vt323';
import {
    Silkscreen_400Regular,
    Silkscreen_700Bold
} from '@expo-google-fonts/silkscreen';

const url = 'https://pokeapi.co/api/v2/pokemon?limit=151';
const IMAGE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/"

export default function Home({ navigation }: any) {

    const [pokemon, setPokemon] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    //definindo a fonte
    const [fontsLoaded] = useFonts({
        PressStart2P_400Regular,
        VT323_400Regular,
        Silkscreen_400Regular,
        Silkscreen_700Bold
    });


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
            console.log(pokemon?.length);
        }
    }

    useEffect(() => {
        listarPokemons();
    }, []);

    function getPokemonImage(url: string) {
        const pokemonId = url.split('/').filter(Boolean).pop();
        return `${IMAGE}${pokemonId}.png`
    };

    if (loading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="red" />
            </View>
        );
    }


    //caso a fonte não seja carregada, retornará nulo
    if (!fontsLoaded) {
        return (<View style={styles.loading}>
            <ActivityIndicator size="large" color="red" />
        </View>);
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lista de Pokémons</Text>

            <FlatList
                data={pokemon}
                keyExtractor={(item) => item.url}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        activeOpacity={0.7}
                        style={styles.card}
                        onPress={() =>
                            navigation.navigate('Detalhes', {
                                nomePokemon: item.name,
                            })
                        }
                    >
                        <Text style={styles.nomePoke}>
                            Nome:
                            {item.name.toUpperCase()}
                        </Text>
                        <Image style={styles.image} source={{ uri: getPokemonImage(item.url) }} />
                        <Text style={styles.detalhes}>
                            Toque para ver detalhes
                        </Text>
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
        marginTop: 40
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        fontFamily: 'PressStart2P_400Regular'
    },

    card: {
        alignItems: 'center',
        padding: 12,
        marginBottom: 10,
        backgroundColor: '#f87777',
        borderRadius: 15,
        borderStyle: 'solid',
        borderColor: 'black',
        alignSelf: 'center',
        width: 400
    },

    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    nomePoke: {
        fontFamily: 'PressStart2P_400Regular',
        fontWeight: '700'
    },
    detalhes: {
        fontFamily: 'VT323_400Regular',
    },
    image: {
        width: 350,
        height: 250,
    }
});