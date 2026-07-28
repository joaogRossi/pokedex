import {createStackNavigator} from '@react-navigation/stack';
import TelaPesquisa from '../Telas/TelaPesquisa';
import TelaResultado from '../Telas/TelaResultado';
const Stack = createStackNavigator();

export default function StackPesquisa() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Pesquisar"
        component={TelaPesquisa}
        options={{ title: 'Pesquisar Pokémon' }}
      />
      <Stack.Screen
        name="Resultado"
        component={TelaResultado}
        options={{ title: 'Resultado da Pesquisa' }}
      />
    </Stack.Navigator>
  );
}