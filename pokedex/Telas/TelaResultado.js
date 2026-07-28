import {useState, useEffect} from 'react';
import {View,Text,Image,ScrollView} from 'react-native';
import estilos from '../styles/estilos';

function primeiraMaiuscula(texto) {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
export default function TelaResultado({ route }) {
  const [pokemon, setPokemon] = useState(null);
  const [mensagem, setMensagem] = useState('');
  const busca = route.params.busca;
  useEffect(() => {
    setPokemon(null);
    setMensagem('');
    const url = `https://pokeapi.co/api/v2/pokemon/${busca}`;

    fetch(url)
      .then(resp => resp.json())
      .then(dados => {
        if (dados.name) {
          setPokemon(dados);
        } else {
          setMensagem('Pokémon não encontrado.');
        }
      })
      .catch(erro => {
        console.log(erro);
        setMensagem('Pokémon não encontrado.');
      });
  }, [busca]);

  if (pokemon == null) {
    return (
      <View style={estilos.pesquisaContainer}>
        <Text style={estilos.avisoPesquisa}>{mensagem}</Text>
      </View>
    );
  }
  return (
    <ScrollView style={estilos.resultadoContainer}>
      <View style={estilos.resultadoCard}>
        <Image
          source={{
            uri: pokemon.sprites.other['official-artwork'].front_default
          }}
          style={estilos.imagemGrande}
        />
        <Text style={estilos.nomeGrande}>
          {primeiraMaiuscula(pokemon.name)}
        </Text>
        <Text style={estilos.numeroGrande}>#{pokemon.id}</Text>
        <Text style={estilos.infoTitulo}>Tipos</Text>
        <Text style={estilos.infoTexto}>
          {pokemon.types
            .map(item => primeiraMaiuscula(item.type.name))
            .join(', ')}
        </Text>
        <Text style={estilos.infoTitulo}>Ataques</Text>
        <Text style={estilos.infoTexto}>
          {pokemon.moves
            .slice(0, 6)
            .map(item => primeiraMaiuscula(item.move.name))
            .join(', ')}
        </Text>
        <Text style={estilos.infoTitulo}>Jogos</Text>
        <Text style={estilos.infoTexto}>
          {pokemon.game_indices
            .slice(0, 6)
            .map(item => primeiraMaiuscula(item.version.name))
            .join(', ')}
        </Text>
      </View>
    </ScrollView>
  );
}