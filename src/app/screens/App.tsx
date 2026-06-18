import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './Home';
import Detalhes from './Detalhes';




const Stack = createStackNavigator();



export default function App() {
return (
<NavigationContainer>
<Stack.Navigator initialRouteName="Home">
  <Stack.Screen
name="Home"
component={Home}
options={{ title: 'Tela Inicial' }}
/>
<Stack.Screen
name="Detalhes"
component={Detalhes}
options={{ title: 'Detalhes' }}
/>
</Stack.Navigator>
</NavigationContainer>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
alignItems: 'center',
justifyContent: 'center',
gap: 16,
},
title: {
fontSize: 24,
fontWeight: 'bold',
},
Image: {
  
}
});

