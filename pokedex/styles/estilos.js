import {StyleSheet} from 'react-native';
const fontePadrao = 'sans-serif';
const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  titulo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    fontFamily: fontePadrao,
  },
  subtitulo: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: 'bold',
    fontFamily: fontePadrao,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 7,
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
  },
  imagem: {
    width: 110,
    height: 110,
  },
  numero: {
    color: '#777',
    fontWeight: 'bold',
    fontFamily: fontePadrao,
  },
  nome: {
    color: '#222',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: fontePadrao,
  },
  pesquisaContainer: {
    flex: 1,
    backgroundColor: '#ef233c',
    padding: 25,
    justifyContent: 'center',
  },
  tituloPesquisa: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: fontePadrao,
  },
  label: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
    fontFamily: fontePadrao,
  },
  caixaTexto: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 17,
    fontFamily: fontePadrao,
  },
  botaoPesquisa: {
    backgroundColor: '#2b2d42',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: fontePadrao,
  },
  resultadoContainer: {
    flex: 1,
    backgroundColor: '#ef233c',
    padding: 20,
  },
  resultadoCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 30,
  },
  imagemGrande: {
    width: 220,
    height: 220,
  },
  nomeGrande: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222',
    fontFamily: fontePadrao,
  },
  numeroGrande: {
    fontSize: 20,
    color: '#777',
    fontWeight: 'bold',
    marginBottom: 15,
    fontFamily: fontePadrao,
  },
  infoTitulo: {
    alignSelf: 'flex-start',
    marginTop: 15,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ef233c',
    fontFamily: fontePadrao,
  },
  infoTexto: {
  alignSelf: 'flex-start',
  fontSize: 16,
  color: '#222',
  fontFamily: fontePadrao
  },
  textoFavorito: {
    color: '#581c87',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 5,
    textAlign: 'center',
    fontFamily: fontePadrao
  }
});

export default estilos;