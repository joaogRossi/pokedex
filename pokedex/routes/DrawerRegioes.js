import {createDrawerNavigator} from '@react-navigation/drawer';
import TelaRegiao from '../Telas/TelaRegiao';
const Drawer = createDrawerNavigator();

export default function DrawerRegioes() {
  return (
    <Drawer.Navigator initialRouteName="Kanto">
      <Drawer.Screen
        name="Kanto"
        component={TelaRegiao}
        initialParams={{ limite: 151, offset: 0, cor: '#e63946' }}
      />
      <Drawer.Screen
        name="Johto"
        component={TelaRegiao}
        initialParams={{ limite: 100, offset: 151, cor: '#f4a261' }}
      />
      <Drawer.Screen
        name="Hoenn"
        component={TelaRegiao}
        initialParams={{ limite: 135, offset: 251, cor: '#2a9d8f' }}
      />
      <Drawer.Screen
        name="Sinnoh"
        component={TelaRegiao}
        initialParams={{ limite: 107, offset: 386, cor: '#457b9d' }}
      />
      <Drawer.Screen
        name="Unova"
        component={TelaRegiao}
        initialParams={{ limite: 156, offset: 493, cor: '#6d6875' }}
      />
      <Drawer.Screen
        name="Kalos"
        component={TelaRegiao}
        initialParams={{ limite: 72, offset: 649, cor: '#9d4edd' }}
      />
      <Drawer.Screen
        name="Alola"
        component={TelaRegiao}
        initialParams={{ limite: 88, offset: 721, cor: '#00b4d8' }}
      />
      <Drawer.Screen
        name="Galar"
        component={TelaRegiao}
        initialParams={{ limite: 96, offset: 809, cor: '#588157' }}
      />
      <Drawer.Screen
        name="Paldea"
        component={TelaRegiao}
        initialParams={{ limite: 120, offset: 905, cor: '#c1121f' }}
      />
    </Drawer.Navigator>
  );
}