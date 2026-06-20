import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import {
    StyleSheet,
    Text,
    View,
    Image,
    ActivityIndicator
} from 'react-native';
import { useEffect, useState } from 'react';
import { PressStart2P_400Regular, useFonts } from '@expo-google-fonts/press-start-2p';
import { VT323_400Regular } from '@expo-google-fonts/vt323';
import {
    Silkscreen_400Regular,
    Silkscreen_700Bold
} from '@expo-google-fonts/silkscreen';

export default function Detalhes({ route }: any) {

    const { nomePokemon } = route.params;

    const [pokemon, setPokemon] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [fontsLoaded] = useFonts({
        PressStart2P_400Regular,
        VT323_400Regular,
        Silkscreen_400Regular,
        Silkscreen_700Bold
    });

    async function buscarPokemon() {
        setLoading(true);

        try {
            const resposta = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${nomePokemon}`
            );

            const data = await resposta.json();
            setPokemon(data);

        } catch (erro) {
            console.log('Erro:', erro);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        buscarPokemon();
    }, []);

    if (loading || !pokemon) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="red" />
            </View>
        );
    }
    if (!fontsLoaded) {
        return (<View style={styles.loading}>
            <ActivityIndicator size="large" color="red" />
        </View>);
    }
    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                {pokemon.name.toUpperCase()}
            </Text>

            <Image
                source={{
                    uri: pokemon.sprites.front_default
                }}
                style={styles.image}
            />
           
                <Text style={styles.texto}>ID: {pokemon.id}</Text>

                <Text style={styles.texto}>
                    Altura: {pokemon.height}
                </Text>

                <Text style={styles.texto}>
                    Peso: {pokemon.weight}
                </Text>

                <Text style={styles.texto}>
                    Experiência Base: {pokemon.base_experience}
                </Text>

                <Text style={styles.texto}>
                    Tipo: {pokemon.types
                        .map((tipo: any) => tipo.type.name)
                        .join(', ')}
                </Text>
            
            <Text style={styles.texto}>
                Habilidades: {pokemon.abilities
                    .map((habilidade: any) => habilidade.ability.name)
                    .join(', ')}
            </Text>

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: 'PressStart2P_400Regular'
    },
    texto: {
        fontFamily: 'PressStart2P_400Regular'
    },
    image: {
        width: 450,
        height: 450,
    },

    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});