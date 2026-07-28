import {useState, useEffect} from 'react';
import {View,Text,FlatList} from 'react-native';
import estilos from '../styles/estilos';
import CardPokemon from '../components/CardPokemon';

export default function TelaRegiao({ route }) {
  const [pokemons, setPokemons] = useState([]);
  const limite = route.params.limite;
  const offset = route.params.offset;
  const cor = route.params.cor;
  const titulo = route.name;
  useEffect(() => {
    const url = `https://pokeapi.co/api/v2/pokemon?limit=${limite}&offset=${offset}`;

    fetch(url)
      .then(resp => resp.json())
      .then(dados => {
        setPokemons(dados.results);
      })
      .catch(erro => {
        console.log(erro);
      });
  }, [limite, offset]);

  return (
    <View style={[estilos.container, { backgroundColor: cor }]}>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.subtitulo}>
        Pokémon por região / temporada
      </Text>
      <FlatList
        data={pokemons}
        keyExtractor={item => item.name}
        renderItem={({ item }) => <CardPokemon item={item} />}
        numColumns={2}
      />
    </View>
  );
}