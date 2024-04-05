import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  ActivityIndicator,
  Text,
  View,
  StyleSheet,
  Image,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import normalize from '../../utils/normalize';
import MyStatusBar from '../../utils/MyStatusBar';
import {useDispatch} from 'react-redux';
import {getToken, setToken} from '../../redux/reducer/AuthReducer';

const Splash = ({navigation}) => {
  const [animating, setAnimating] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    setTimeout(() => {
      setAnimating(false);

      // if (auth().currentUser) {
      //   let User = auth().currentUser;
      //   console.log('auth().currentUser : ', User);
      //   dispatch(
      //     setToken({
      //       token: User,
      //       uid: User.uid,
      //     }),
      //   );
      // } else {
      //   navigation.replace('Login');
      // }
      dispatch(getToken());
    }, 2000);
  }, []);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#307ecc',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <MyStatusBar backgroundColor={'#307ecc'} barStyle={'light-content'} />
      <Image
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/128/3800/3800024.png',
        }}
        style={{
          width: normalize(60),
          height: normalize(60),
          resizeMode: 'contain',
          margin: 30,
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 50,
        }}>
        <ActivityIndicator animating={animating} color="#FFFFFF" size="small" />
        <Text
          style={{
            fontSize: 11,
            textAlign: 'center',
            color: 'white',
            marginVertical: 10,
          }}>
          Please Wait ..
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Splash;
