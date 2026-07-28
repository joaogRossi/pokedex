import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import StackPesquisa from './StackPesquisa';
import DrawerRegioes from './DrawerRegioes';
import DrawerTipos from './DrawerTipos';
const Tab = createBottomTabNavigator();

export default function TabRoutes() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Pesquisa"
        component={StackPesquisa}
      />
      <Tab.Screen
        name="Regiões"
        component={DrawerRegioes}
      />
      <Tab.Screen
        name="Tipos"
        component={DrawerTipos}
      />
    </Tab.Navigator>
  );
}