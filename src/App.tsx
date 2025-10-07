import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Import screens
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Gallery from "./pages/Gallery";
import Schedule from "./pages/Schedule";
import Grievances from "./pages/Grievances";
import Development from "./pages/Development";
import Login from "./pages/Login";

export type RootStackParamList = {
  Home: undefined;
  Profile: undefined;
  Login: undefined;
  Grievances: undefined;
  Schedule: undefined;
  Gallery: undefined;
  Development: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  Grievances: undefined;
  Schedule: undefined;
  Gallery: undefined;
  Development: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const queryClient = new QueryClient();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' }, // Hide default tab bar since we have custom BottomNav
      }}
    >
      <Tab.Screen name="HomeTab" component={Home} />
      <Tab.Screen name="Grievances" component={Grievances} />
      <Tab.Screen name="Schedule" component={Schedule} />
      <Tab.Screen name="Gallery" component={Gallery} />
      <Tab.Screen name="Development" component={Development} />
    </Tab.Navigator>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  </QueryClientProvider>
);

export default App;
