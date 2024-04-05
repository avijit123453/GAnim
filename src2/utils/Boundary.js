import React, {useEffect, useState} from 'react';
import {Platform, PermissionsAndroid, Alert} from 'react-native';
let peripherals = [];
let _states = '';
import _ from 'lodash';
import {useDispatch, useSelector} from 'react-redux';
export const BoundaryContext = React.createContext();

export default function (props) {
  const [states, setStates] = useState('');

  const dispatch = useDispatch();
  const AuthReducer = useSelector(state => state.AuthReducer);

  // useEffect(() => {
  //   return () => {
  //     console.log('unmount');
  //   };
  // }, []);

  async function hasPermission(callback = () => {}) {
    try {
      console.log('Permission');
      // if (Platform.OS === 'android' && Platform.Version > 30) {
      //   PermissionsAndroid.check(
      //     PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
      //   ).then(result => {
      //     if (result) {
      //       callback(true);
      //     } else {
      //       PermissionsAndroid.requestMultiple([
      //         PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
      //         PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
      //         PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
      //         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      //       ]).then(result => {
      //         console.log('RESULT', result);
      //         if (
      //           result['android.permission.BLUETOOTH_ADVERTISE'] &&
      //           result['android.permission.BLUETOOTH_CONNECT'] &&
      //           result['android.permission.ACCESS_FINE_LOCATION'] &&
      //           result['android.permission.BLUETOOTH_SCAN'] === 'granted'
      //         ) {
      //           callback(true);
      //         } else if (
      //           result['android.permission.BLUETOOTH_ADVERTISE'] ||
      //           result['android.permission.BLUETOOTH_CONNECT'] ||
      //           result['android.permission.ACCESS_FINE_LOCATION'] ||
      //           result['android.permission.BLUETOOTH_SCAN'] ===
      //             'never_ask_again'
      //         ) {
      //           callback(false);
      //           Alert.alert(
      //             'MGI needs access to sacn nearby device',
      //             'Your bluetooth is used to connect your MGI bluetooth devices.',
      //             [
      //               {
      //                 text: 'OK',
      //                 onPress: () => {},
      //               },
      //             ],
      //             {cancelable: false},
      //           );
      //         }
      //       });
      //     }
      //   });
      // } else if (Platform.OS == 'android' && Platform.Version <= 30) {
      //   PermissionsAndroid.check(
      //     PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      //   ).then(result => {
      //     if (result) {
      //       callback(true);
      //     } else {
      //       PermissionsAndroid.request(
      //         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      //       ).then(result => {
      //         if (result) {
      //           callback(true);
      //         } else {
      //           callback(false);
      //           Alert.alert(
      //             'MGI needs access to sacn nearby device',
      //             'Your bluetooth is used to connect your MGI bluetooth devices.',
      //             [
      //               {
      //                 text: 'OK',
      //                 onPress: () => {},
      //               },
      //             ],
      //             {cancelable: false},
      //           );
      //         }
      //       });
      //     }
      //   });
      // } else {
      //   callback(true);
      // }
    } catch (error) {
      console.log(error);
      callback(false);
    }
  }

  return (
    <BoundaryContext.Provider
      value={{
        hasPermission: hasPermission,
        // setStateData: val => {
        //   console.log('_________', val);
        //   _states = val;
        //   setStates(val);
        // },
      }}>
      {props.children}
    </BoundaryContext.Provider>
  );
}
