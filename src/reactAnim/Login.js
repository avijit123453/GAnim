import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  Pressable,
  Animated,
  Easing,
} from 'react-native';
import React, {useRef} from 'react';

const Login = () => {
  const loginBtnAnim = useRef(new Animated.Value(0));

  const animate = status => {
    Animated.timing(loginBtnAnim.current, {
      toValue: status ? 15 : 0,
      duration: 200,
      useNativeDriver: false,
      easing: Easing.ease,
    }).start();
  };

  return (
    <View style={styles.container}>
      <View style={styles.v1}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/128/3670/3670330.png',
          }}
          style={styles.logo}
        />
        <Text style={styles.title}>Bing</Text>
      </View>
      <Text style={styles.subtitle}>Create your account</Text>

      <View style={styles.v2}>
        <TextInput placeholder="Name" style={styles.textInput} />
      </View>

      <View style={styles.v2}>
        <TextInput placeholder="Email" style={styles.textInput} />
      </View>

      <View style={styles.v2}>
        <TextInput placeholder="Password" style={styles.textInput} />
      </View>

      <View style={styles.v2}>
        <TextInput placeholder="Confirm Password" style={styles.textInput} />
      </View>

      <Animated.View
        style={{
          width: '90%',
          height: 48,
          marginTop: 50,
          paddingHorizontal: loginBtnAnim.current,
        }}>
        <Pressable
          style={styles.v3}
          onPressIn={() => animate(true)}
          onPressOut={() => animate(false)}>
          <Text style={styles.login}>Login</Text>
        </Pressable>
      </Animated.View>

      <View
        style={{
          backgroundColor: 'red',
          width: 350, // 500
          position: 'absolute',
          height: 1, // 900
          bottom: 275,
          opacity: 0
        }}
      />
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  v1: {
    flexDirection: 'row',
    marginTop: 120,
    alignItems: 'center',
    marginBottom: 60,
  },
  logo: {
    height: 35,
    width: 35,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    alignSelf: 'flex-start',
    marginBottom: 10,
    marginLeft: 18,
  },
  v2: {
    width: '90%',
    height: 48,
    borderColor: 'grey',
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 15,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 15,
  },
  v3: {
    backgroundColor: '#2fab94',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    flex: 1,
  },
  login: {
    fontSize: 18,
    fontWeight: '500',
    color: 'white',
  },
});
