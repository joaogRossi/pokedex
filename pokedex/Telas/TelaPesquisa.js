import {useState} from 'react';
import {View, Text, TextInput, Pressable} from 'react-native';
import estilos from '../styles/estilos';

export default function TelaPesquisa({navigation}) {
  const [nome, setNome] = useState('');
  const [numero, setNumero] = useState('');
  function pesquisarNome() {
    navigation.navigate('Resultado', { busca: nome.toLowerCase() });
  }
  function pesquisarNumero() {
    navigation.navigate('Resultado', { busca: numero });
  }
  return (
    <View style={estilos.pesquisaContainer}>
      <Text style={estilos.tituloPesquisa}>Pesquisar Pokémon</Text>
      <Text style={estilos.label}>Pesquisar por nome</Text>
      <TextInput style={estilos.caixaTexto} value={nome} onChangeText={texto => setNome(texto)}
      />
      <Pressable style={estilos.botaoPesquisa} onPress={pesquisarNome}><Text style={estilos.textoBotao}>Pesquisar por nome</Text>
      </Pressable>
      <Text style={estilos.label}>Pesquisar por número</Text>
      <TextInput style={estilos.caixaTexto} value={numero} onChangeText={texto => setNumero(texto)} keyboardType="numeric"/>
      <Pressable style={estilos.botaoPesquisa} onPress={pesquisarNumero}> <Text style={estilos.textoBotao}>Pesquisar por número</Text>
      </Pressable>
    </View>
  );
}