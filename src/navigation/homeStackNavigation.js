
import React from 'react'
import HomeScreen from '../screens/Home/HomeScreen'
import DetailPage from '../components/DetailPage/DetailPage'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

export default function HomeStackNavigation() {
  const Stack = createNativeStackNavigator()
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} >
      <Stack.Screen name='mainHome' component={HomeScreen} />
      <Stack.Screen name='detailPage' component={DetailPage} />
    </Stack.Navigator>
  )
}
