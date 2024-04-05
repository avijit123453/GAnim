import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Image, Dimensions, ImageBackground, Platform } from 'react-native';
import normalize from '../utils/normalize';
import { Colors, Icons } from '../themes/Themes';
import { createStackNavigator } from '@react-navigation/stack';
import Dashboard from '../screens/main/Dashboard';
import People from '../screens/main/People';
import Chats from '../screens/main/Chats';
import Profile from '../screens/main/Profile';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

export default function TabNav(props) {

  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: '#fff', //borderRadius:30,
          height: Platform.OS == 'android' ? normalize(40) : normalize(65),
          elevation: 0,
          shadowColor: '#000000',
          shadowOpacity: 0.15,
          shadowOffset: { width: 3, height: 3 },
          shadowRadius: 8,
          borderTopWidth: 0,
        },
      }}>
      <Tab.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          unmountOnBlur: false,
          tabBarIcon: ({ focused }) => (
            <Image
              source={Icons.home}
              resizeMode="stretch"
              style={{
                width: normalize(19),
                height: normalize(20),
                tintColor: focused ? Colors.blue : Colors.nav,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="People"
        component={People}
        options={{
          unmountOnBlur: false,
          tabBarIcon: ({ focused }) => (
            <Image
              source={Icons.people}
              resizeMode="contain"
              style={{
                width: normalize(25),
                height: normalize(25),
                tintColor: focused ? Colors.blue : Colors.nav,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Chats"
        component={Chats}
        options={{
          unmountOnBlur: false,
          tabBarIcon: ({ focused }) => (
            <Image
              source={Icons.chat}
              resizeMode="contain"
              style={{
                width: normalize(21),
                height: normalize(21),
                transform: [
                  { scaleX: -1 }
                ],
                tintColor: focused ? Colors.blue : Colors.nav,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          unmountOnBlur: false,
          tabBarIcon: ({ focused }) => (
            <Image
              source={Icons.user}
              resizeMode="contain"
              style={{
                width: normalize(19),
                height: normalize(19),
                tintColor: focused ? Colors.blue : Colors.nav,
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
