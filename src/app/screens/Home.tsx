import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import { useState, useEffect } from 'react';

const url = 'https://pokeapi.co/api/v2/pokemon?limit=151';

export default function Home({ navigation }: any) {
    const [pokemon, setPokemon] = useState<any[]>([]);
    const [pokemonsFiltrados, setPokemonsFiltrados] = useState<any[]>([]); 
    const [textoBusca, setTextoBusca] = useState('');
    const [loading, setLoading] = useState(false);

    async function listarPokemons() {
        setLoading(true);
        try {
            const resposta = await fetch(url);
            const data = await resposta.json();
            setPokemon(data.results);
            setPokemonsFiltrados(data.results); 
        } catch (erro) {
            console.log('Erro: ', erro);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        listarPokemons();
    }, []);

    // Função atualizada para filtrar por NOME ou NÚMERO
    const pesquisarPokemon = (texto: string) => {
        setTextoBusca(texto);

        if (texto === '') {
            setPokemonsFiltrados(pokemon);
        } else {
            const listaFiltrada = pokemon.filter((item) => {
                // A URL é algo como: "https://pokeapi.co/api/v2/pokemon/25/"
                // Vamos quebrar a URL pelas barras ("/") e pegar o ID (penúltimo elemento)
                const partesUrl = item.url.split('/');
                const id = partesUrl[partesUrl.length - 2]; 

                const termoBusca = texto.toLowerCase();
                const nomeMatch = item.name.toLowerCase().includes(termoBusca);
                const idMatch = id.includes(termoBusca);

                // Retorna verdadeiro se o texto digitado bater com o nome OU com o ID
                return nomeMatch || idMatch;
            });
            setPokemonsFiltrados(listaFiltrada);
        }
    };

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

            <TextInput
                style={styles.input}
                placeholder="Buscar por nome ou número..."
                placeholderTextColor="#666" // Garante que o placeholder seja visível
                value={textoBusca}
                onChangeText={pesquisarPokemon}
                keyboardType="default"
            />

            <FlatList
                data={pokemonsFiltrados}
                keyExtractor={(item) => item.url}
                renderItem={({ item }) => {
                    // Extraindo o ID para mostrar na lista também, fica mais legal!
                    const id = item.url.split('/')[item.url.split('/').length - 2];

                    return (
                        <TouchableOpacity
                            style={styles.card}
                            onPress={() =>
                                navigation.navigate('Detalhes', {
                                    nomePokemon: item.name,
                                })
                            }
                        >
                            <Text style={styles.cardText}>#{id} - {item.name}</Text>
                            <Text style={styles.cardSubText}> Toque para detalhes</Text>
                        </TouchableOpacity>
                    );
                }}
            />

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16, // Reduzi um pouco o padding
        backgroundColor: '#fff', // Garante o fundo branco independente do tema
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16,
        color: '#333', // Força o texto a ser escuro
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 16,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#f9f9f9',
        color: '#000', // Garante que o texto digitado seja preto
        fontSize: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', // Separa o nome do texto de "detalhes"
        padding: 16,
        marginBottom: 10,
        backgroundColor: '#f87777',
        borderRadius: 8,
    },
    cardText: {
        fontWeight: 'bold',
        textTransform: 'capitalize',
        color: '#fff',
        fontSize: 16,
    },
    cardSubText: {
        color: '#ffe0e0',
        fontSize: 12,
    },
    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});