import React, {useState, useEffect} from 'react';
import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {useSelector} from 'react-redux';

import Login from '../screens/auth/Login';
import Splash from '../screens/auth/Splash';
import Signup from '../screens/auth/Signup';
import TabNav from './TabNav';
import UpdateUserDetails from '../screens/others/UpdateUserDetails';
import { navigationRef } from '../utils/RootNaivgation';
import Test from '../Test';
import Main from '../anim/Main';
import OnBoardingMain from '../anim2/OnBoardingMain';
import StatusProgress from '../animAll/StatusProgress';
const Stack = createStackNavigator();

export default function StackNavigator() {
  const AuthReducer = useSelector(state => state.AuthReducer);

  // const horizontalAnimation = {
  //   cardStyleInterpolator: ({current, layouts}) => {
  //     return {
  //       cardStyle: {
  //         transform: [
  //           {
  //             translateX: current.progress.interpolate({
  //               inputRange: [0, 1],
  //               outputRange: [layouts.screen.width, 0],
  //             }),
  //           },
  //         ],
  //       },
  //     };
  //   },
  // };

  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: 'white', //transparent
    },
  };

  console.log('AuthReducer?.token : ', AuthReducer?.token);

  const allWelScreens =
    AuthReducer?.token == '' && AuthReducer?.uid == ''
      ? {
          // Test: Test,
          StatusProgress: StatusProgress,
          OnBoardingMain: OnBoardingMain,
          Login: Login,
          Signup: Signup,
        }
      : {
          TabNav: TabNav,
          UpdateUserDetails: UpdateUserDetails,
        };

  if (AuthReducer?.isLoading) {
    return <Splash/>;
  } else {
    return (
      <NavigationContainer ref={navigationRef} theme={theme}>
        <Stack.Navigator screenOptions={{headerShown: false}}>
          {Object.entries({
            ...allWelScreens,
          }).map(([wel, com], index) => (
            <Stack.Screen
              key={index}
              name={wel}
              component={com}
              // options={horizontalAnimation}
            />
          ))}
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}
