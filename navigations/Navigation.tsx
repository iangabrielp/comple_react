import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import PedidoScreen from '../screens/PedidoScreen';
import LoginSreen from '../screens/LoginSreen';
import OrdenesScreen from '../screens/OrdenesScreen';
import MenuScreen from '../screens/MenuScreen';
import { NavigationContainer } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Pedido" component={PedidoScreen} />
      <Tab.Screen name="Ordenes" component={OrdenesScreen} />
      
      

    </Tab.Navigator>
  );
}

const Stack = createStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Login" component={LoginSreen} />
      <Stack.Screen name="Menu" component={MenuScreen} />
      <Stack.Screen name="Tabs" component={MyTabs} />



    </Stack.Navigator>
  );
}

export default function NavegadorPrincipal() {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  )
}


