import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import FavouriteScreen from './src/screens/Favourite/FavouriteScreen';
import { Image } from 'react-native';
import HomeStackNavigation from './src/navigation/homeStackNavigation';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { Cart } from './src/screens/Cart/Cart';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './src/screens/Splash/SplashScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName='home'
      screenOptions={{
        tabBarStyle: { backgroundColor: '#141921' },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#aaa',
        headerShown: false,
      }}
    >
      <Tab.Screen name='home' component={HomeStackNavigation} options={
        {
          tabBarIcon: () => (
            <Image source={require('./src/assests/images/home.png')} tintColor={'#D17842'} style={{ width: 24, height: 24 }} />
          ),
        }

      } />
      <Tab.Screen name='favourite' component={FavouriteScreen}
        options={
          {
            tabBarIcon: () => (
              <Image source={require('./src/assests/images/heart.png')} tintColor={'#D17842'} style={{ width: 24, height: 24 }} />
            ),
          }
        }
      />
      <Tab.Screen name='Cart' component={Cart}
        options={
          {
            tabBarIcon: () => (
              <Image source={require('./src/assests/images/shopping-cart-outline.png')} tintColor={'#D17842'} style={{ width: 24, height: 24 }} />
            ),
          }
        }
      />
    </Tab.Navigator>
  );
};

const App = () => {
  return (
    <>
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name='splash' component={SplashScreen} />
            <Stack.Screen name='mainApp' component={TabNavigator} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </>)

}

export default App
