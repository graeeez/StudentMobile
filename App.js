import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FormScreen from './screen/FormScreen';
import ConfirmationScreen from './screen/ConfirmationScreen';
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen name="Form" component={FormScreen} options={{ title: 'Student Form' }} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Submission Confirmation' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
