import { Button, StatusBar, StyleSheet } from 'react-native';
import CategoriesScreen from './screens/CategoriesScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MealsOverviewScreen from './screens/MealsOverviewScreen';
import MealDetailsScreen from './screens/MealDetailsScreen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import FavoritesScreen from './screens/FavoritesScreen';
import { Ionicons } from '@expo/vector-icons';
// import FavoritesContextProvider from './store/context/favorites-context';
import { Provider } from 'react-redux';
import { store } from './store/redux/store';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
  <Drawer.Navigator screenOptions={{
    headerStyle: { backgroundColor: '#351402' },
    headerTintColor: 'white',
    sceneStyle: {backgroundColor: '#3f2f25'},
    headerBackTitle: 'Back',
    drawerContentStyle: {backgroundColor: '#351402'},
    drawerInactiveTintColor: 'white',
    drawerActiveTintColor:  '#351402',
    drawerActiveBackgroundColor: '#e4baa1'
  }}>
    <Drawer.Screen
      name='Categories'
      component={CategoriesScreen}
      options={{
        title: 'All Categories',
        drawerIcon: ({ color, size }) => <Ionicons name='list' color={color} size={size} />
      }}
    />
    <Drawer.Screen
      name='Favorites'
      component={FavoritesScreen}
      options={{
        title: 'Favorites',
        drawerIcon: ({ color, size }) => <Ionicons name='star' color={color} size={size} />
      }}
    />
  </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <>
      <Provider store={store}>
      {/* <FavoritesContextProvider> */}
        <StatusBar style='dark' />
        <NavigationContainer>
          <Stack.Navigator screenOptions={{
            headerStyle: { backgroundColor: '#351402' },
            headerTintColor: 'white',
            contentStyle: {backgroundColor: '#3f2f25'},
            headerBackTitle: 'Back'
          }}>
            <Stack.Screen
              name="Drawer"
              component={DrawerNavigator}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="MealsOverview"
              component={MealsOverviewScreen}
            />
            <Stack.Screen
              name="MealDetailsScreen"
              component={MealDetailsScreen}
              options={{
                title: 'About the Meal',
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      {/* </FavoritesContextProvider> */}
      </Provider>
    </>
  );
}

const styles = StyleSheet.create({

});
