import {useState, useEffect} from 'react';
import {View,Text,FlatList} from 'react-native';
import estilos from '../styles/estilos';
import CardPokemon from '../components/CardPokemon';

function pegarNumero(url) {
  const partes = url.split('/').filter(Boolean);
  return partes[partes.length - 1];
}
export default function TelaTipo({ route }) {
  const [pokemons, setPokemons] = useState([]);
  const tipo = route.params.tipo;
  const cor = route.params.cor;
  const titulo = route.name;
  useEffect(() => {
    const url = `https://pokeapi.co/api/v2/type/${tipo}`;
    fetch(url)
      .then(resp => resp.json())
      .then(dados => {
        const lista = dados.pokemon
          .map(item => item.pokemon)
          .filter(pokemon => Number(pegarNumero(pokemon.url)) < 10000)
          .slice(0, 60);
        setPokemons(lista);
      })
      .catch(erro => {
        console.log(erro);
      });
  }, [tipo]);

  return (
    <View style={[estilos.container, { backgroundColor: cor }]}>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.subtitulo}>
        Lista de Pokémon do tipo {titulo}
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