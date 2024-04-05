import React, {useState, createRef} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  Image,
  Keyboard,
  TouchableOpacity,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import MyStatusBar from '../../utils/MyStatusBar';
import normalize from '../../utils/normalize';
import {useDispatch} from 'react-redux';
import {setToken} from '../../redux/reducer/AuthReducer';

const Login = ({navigation}) => {
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const dispatch = useDispatch();

  const checkEmail =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const passwordInputRef = createRef();

  const handleSubmitPress = () => {
    if (!userEmail) {
      Alert.alert('Alert', 'Please fill Email');
      return;
    }
    if (!checkEmail.test(userEmail)) {
      Alert.alert('Alert', 'Email is not valid');
      return;
    }
    if (!userPassword) {
      Alert.alert('Alert', 'Please fill Password');
      return;
    }
    auth()
      .signInWithEmailAndPassword(userEmail, userPassword)
      .then(user => {
        console.log(user);
        // If server response message same as Data Matched
        if (user) {
          dispatch(
            setToken({
              uid: user?.user?.uid,
              token: user?.user,
            }),
          );
        }
      })
      .catch(error => {
        console.log(error, error.code);
        if (error.code === 'auth/invalid-email') {
          Alert.alert('Alert', error.message);
        } else if (error.code === 'auth/user-not-found') {
          Alert.alert('Alert', 'No User Found');
        } else {
          Alert.alert('Alert', 'Please check your email id or password');
        }
      });
  };

  return (
    <SafeAreaView style={styles.mainBody}>
      <MyStatusBar backgroundColor={'#307ecc'} barStyle={'light-content'} />

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flex: 1,
            justifyContent: 'center',
            alignContent: 'center',
            paddingBottom: normalize(50),
          }}>
          <View
            style={{
              alignItems: 'center',
              marginHorizontal: normalize(15),
              marginVertical: normalize(30),
            }}>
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

            <Text
              style={{
                color: 'white',
                fontSize: normalize(16),
                fontWeight: 'bold',
                alignSelf: 'flex-start',
                marginLeft: normalize(10),
              }}>
              Login
            </Text>
            <Text
              style={{
                color: 'white',
                fontSize: normalize(12),
                fontWeight: '400',
                alignSelf: 'flex-start',
                marginLeft: normalize(10),
                marginTop: normalize(5),
              }}>
              Please sign in to continue
            </Text>
          </View>
          <View style={styles.sectionStyle}>
            <TextInput
              style={styles.inputStyle}
              onChangeText={UserEmail => setUserEmail(UserEmail)}
              placeholder="Enter Email"
              placeholderTextColor="#8b9cb5"
              autoCapitalize="none"
              keyboardType="email-address"
              returnKeyType="next"
              onSubmitEditing={() =>
                passwordInputRef.current && passwordInputRef.current.focus()
              }
              underlineColorAndroid="#f000"
              blurOnSubmit={false}
            />
          </View>
          <View style={styles.sectionStyle}>
            <TextInput
              style={styles.inputStyle}
              onChangeText={UserPassword => setUserPassword(UserPassword)}
              placeholder="Enter Password"
              placeholderTextColor="#8b9cb5"
              keyboardType="default"
              ref={passwordInputRef}
              onSubmitEditing={Keyboard.dismiss}
              blurOnSubmit={false}
              secureTextEntry={true}
              underlineColorAndroid="#f000"
              returnKeyType="next"
            />
          </View>
          <TouchableOpacity
            style={styles.buttonStyle}
            activeOpacity={0.5}
            onPress={handleSubmitPress}>
            <Text style={styles.buttonTextStyle}>LOGIN</Text>
          </TouchableOpacity>
          <Text
            style={styles.registerTextStyle}
            onPress={() => navigation.navigate('Signup',{status: []})}>
            New Here ? Register
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#307ecc',
    alignContent: 'center',
  },
  sectionStyle: {
    flexDirection: 'row',
    height: 40,
    marginTop: 20,
    marginLeft: 35,
    marginRight: 35,
    margin: 10,
  },
  buttonStyle: {
    backgroundColor: '#7DE24E',
    borderWidth: 0,
    color: '#FFFFFF',
    borderColor: '#7DE24E',
    height: 40,
    alignItems: 'center',
    borderRadius: 30,
    marginLeft: 35,
    marginRight: 35,
    marginTop: 20,
    marginBottom: 25,
  },
  buttonTextStyle: {
    color: '#FFFFFF',
    paddingVertical: 10,
    fontSize: 16,
  },
  inputStyle: {
    flex: 1,
    color: 'white',
    paddingLeft: 15,
    paddingRight: 15,
    borderWidth: 1,
    borderRadius: 30,
    borderColor: '#dadaf6',
  },
  registerTextStyle: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '400',
    fontSize: normalize(12),
    alignSelf: 'center',
    padding: 10,
  },
});
