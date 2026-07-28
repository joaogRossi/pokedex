import {View, Text, Image} from 'react-native';
import estilos from '../styles/estilos';

function primeiraMaiuscula(texto) {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
function pegarNumero(url) {
  const partes = url.split('/').filter(Boolean);
  return partes[partes.length - 1];
}
function imagemPokemon(numero) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${numero}.png`;
}
export default function CardPokemon({ item }) {
  const numero = pegarNumero(item.url);
  return (
    <View style={estilos.card}>
      <Image source={{ uri: imagemPokemon(numero) }} style={estilos.imagem} />
      <Text style={estilos.numero}>#{numero}</Text>
      <Text style={estilos.nome}>
        {primeiraMaiuscula(item.name)}
      </Text>
      {item.name == 'xerneas' ? (
        <Text style={estilos.textoFavorito}>esse é o meu preferido!!!!</Text>
      ) : null}
    </View>
  );
}