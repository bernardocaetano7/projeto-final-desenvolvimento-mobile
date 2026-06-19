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

export default function Detalhes({ route }: any) {

    const { nomePokemon } = route.params;

    const [pokemon, setPokemon] = useState<any>(null);
    const [loading, setLoading] = useState(false);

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

            <Text>ID: {pokemon.id}</Text>

            <Text>
                Altura: {pokemon.height}
            </Text>

            <Text>
                Peso: {pokemon.weight}
            </Text>

            <Text>
                Experiência Base: {pokemon.base_experience}
            </Text>

            <Text>
                Tipo: {pokemon.types
                    .map((tipo: any) => tipo.type.name)
                    .join(', ')}
            </Text>

            <Text>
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
        justifyContent: 'center',
        padding: 20,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15,
    },

    image: {
        width: 150,
        height: 150,
        marginBottom: 15,
    },

    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});