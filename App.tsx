import React from 'react';
import { Provider } from 'react-redux';
import {  NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { store } from './src/store/store';
import Home from './src/screens/Home';
import Detail from './src/screens/Details';


export type RootStackParamList = {
  Home: undefined;
  Detail: { id: number };  // passing card id
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {

  console.log("Land through share link");
  return (
    <Provider store={store}>
     <NavigationContainer
        linking={{
          prefixes: ['https://extension-pbsweb.netlify.app'],
          config: {
            screens: {
              Home: '',
              Detail: 'share',  // /share?ref=3 → Detail screen
            },
          },
          
  
         getStateFromPath: (path, config) => {
            // path is like "/share?ref=3" — extract query params safely
            const queryString = path.includes('?') ? path.split('?')[1] : '';
            const params = new URLSearchParams(queryString);
            const ref = params.get('ref');

            console.log("Get path", queryString, params, ref);
            if (ref) {
              return {
                routes: [
                  { name: 'Home' },
                  { name: 'Detail', params: { id: Number(ref) } },
                ],
              };
            }
            return { routes: [{ name: 'Home' }] };
          },
          
        }}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Detail" component={Detail} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}

export default App;