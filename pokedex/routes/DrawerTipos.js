import {createDrawerNavigator} from '@react-navigation/drawer';
import TelaTipo from '../Telas/TelaTipo';
const Drawer = createDrawerNavigator();

export default function DrawerTipos() {
  return (
    <Drawer.Navigator initialRouteName="Fogo">
      <Drawer.Screen
        name="Normal"
        component={TelaTipo}
        initialParams={{ tipo: 'normal', cor: '#A8A77A' }}
      />
      <Drawer.Screen
        name="Fogo"
        component={TelaTipo}
        initialParams={{ tipo: 'fire', cor: '#EE8130' }}
      />
      <Drawer.Screen
        name="Água"
        component={TelaTipo}
        initialParams={{ tipo: 'water', cor: '#6390F0' }}
      />
      <Drawer.Screen
        name="Elétrico"
        component={TelaTipo}
        initialParams={{ tipo: 'electric', cor: '#F7D02C' }}
      />
      <Drawer.Screen
        name="Planta"
        component={TelaTipo}
        initialParams={{ tipo: 'grass', cor: '#7AC74C' }}
      />
      <Drawer.Screen
        name="Gelo"
        component={TelaTipo}
        initialParams={{ tipo: 'ice', cor: '#96D9D6' }}
      />
      <Drawer.Screen
        name="Lutador"
        component={TelaTipo}
        initialParams={{ tipo: 'fighting', cor: '#C22E28' }}
      />
      <Drawer.Screen
        name="Venenoso"
        component={TelaTipo}
        initialParams={{ tipo: 'poison', cor: '#A33EA1' }}
      />
      <Drawer.Screen
        name="Terra"
        component={TelaTipo}
        initialParams={{ tipo: 'ground', cor: '#E2BF65' }}
      />
      <Drawer.Screen
        name="Voador"
        component={TelaTipo}
        initialParams={{ tipo: 'flying', cor: '#A98FF3' }}
      />
      <Drawer.Screen
        name="Psíquico"
        component={TelaTipo}
        initialParams={{ tipo: 'psychic', cor: '#F95587' }}
      />
      <Drawer.Screen
        name="Inseto"
        component={TelaTipo}
        initialParams={{ tipo: 'bug', cor: '#A6B91A' }}
      />
      <Drawer.Screen
        name="Pedra"
        component={TelaTipo}
        initialParams={{ tipo: 'rock', cor: '#B6A136' }}
      />
      <Drawer.Screen
        name="Fantasma"
        component={TelaTipo}
        initialParams={{ tipo: 'ghost', cor: '#735797' }}
      />
      <Drawer.Screen
        name="Dragão"
        component={TelaTipo}
        initialParams={{ tipo: 'dragon', cor: '#6F35FC' }}
      />
      <Drawer.Screen
        name="Sombrio"
        component={TelaTipo}
        initialParams={{ tipo: 'dark', cor: '#705746' }}
      />
      <Drawer.Screen
        name="Metal"
        component={TelaTipo}
        initialParams={{ tipo: 'steel', cor: '#B7B7CE' }}
      />
      <Drawer.Screen
        name="Fada"
        component={TelaTipo}
        initialParams={{ tipo: 'fairy', cor: '#D685AD' }}
      />
    </Drawer.Navigator>
  );
}