import React, {useState, createRef, useEffect, useRef} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  TextInput,
  View,
  Text,
  Image,
  KeyboardAvoidingView,
  Keyboard,
  TouchableOpacity,
  ScrollView,
  Alert,
  ImageBackground,
  Animated,
  Easing,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import MyStatusBar from '../../utils/MyStatusBar';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import normalize from '../../utils/normalize';
import {Colors, Icons} from '../../themes/Themes';
import Lottie from 'lottie-react-native';
import AnimatedCircle from '../../components/Circle';
import ImagePicker from 'react-native-image-crop-picker';
import moment from 'moment';
import {useDispatch, useSelector} from 'react-redux';
import Toast from '../../utils/Toast';
import isInternetConnected from '../../utils/NetInfo';
import {signUpRequest} from '../../redux/reducer/AuthReducer';
import {useIsFocused} from '@react-navigation/native';

let INPUT_STAUS = [];

const Signup = ({navigation, route}) => {
  const AuthReducer = useSelector(state => state.AuthReducer);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  INPUT_STAUS = route?.params?.status;

  const animationProgress = useRef(new Animated.Value(0));

  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [userImg, setUserImage] = useState({
    uri: '',
    name: '',
  });
  const [about, setAbout] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState('');

  const nameRef = createRef();
  const emailRef = createRef();
  const aboutRef = createRef();
  const addressRef = createRef();
  const passwordInputRef = createRef();

  const [loading, setLoading] = useState(false);
  const [process, setProcess] = useState('');

  const rule = /^[a-zA-Z ]{2,20}$/;
  let checkName = rule.test(userName);
  let emailCheck = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  function submit() {
    if (checkName == '') {
      Toast("First Name can't be blank");
    } else if (!checkName) {
      Toast('Please enter the valid name');
    } else if (userPhone == '') {
      Toast("Phone Number can't be blank");
    } else if (userPhone.length < 10) {
      Toast('Phone Number must be at least 10 numbers');
    } else if (userPhone.length > 14) {
      Toast('Phone Number is not more than 14 digit');
    } else if (userEmail == '') {
      Toast("Email can't be blank");
    } else if (!emailCheck.test(userEmail)) {
      Toast('Please enter the valid Email');
    } else if (userPassword == '') {
      Toast("Password can't be blank");
    } else if (userPassword.length < 6) {
      Toast('Password must be at least 6 numbers');
    } else if (gender == '') {
      Toast('Please select your gender');
    } else if (address == '') {
      Toast("Address can't be blank");
    } else {
      let obj = {};
      obj.name = userName;
      obj.phone = userPhone;
      obj.email = userEmail;
      obj.password = userPassword;
      obj.gender = gender;
      obj.address = address;
      if (about !== '') {
        obj.about = about;
      }
      if (userImg.uri !== '') {
        obj.profileImage = userImg;
      }

      isInternetConnected()
        .then(() => {
          dispatch(signUpRequest(obj));
        })
        .catch(err => {
          Toast('Please Connect To Internet');
        });
    }
  }

  useEffect(() => {
    if (
      userImg.uploadUrl !== '' &&
      userImg.uploadUrl !== undefined &&
      userImg.uploadUrl !== null
    ) {
      UpdateUserDetails(userImg.uploadUrl);
    }
  }, [userImg]);

  function UpdateUserDetails(url) {
    console.log('UPDATE USER DETAILS -- ', url);

    firestore()
      .collection('Users')
      .doc(AuthReducer?.uid)
      .update({
        profileImageUrl: url,
      })
      .then(() => {
        Alert.alert(
          'Success',
          'Updated Successfully',
          [
            {
              text: 'Ok',
              onPress: () => navigation.goBack(),
            },
          ],
          {cancelable: false},
        );
      })
      .catch(error => {
        Alert.alert(
          'Exception',
          error,
          [
            {
              text: 'Ok',
              onPress: () => console.log('Faliure'),
            },
          ],
          {cancelable: false},
        );
      });
  }

  async function getImage() {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
      cropperCircleOverlay: true,
    }).then(image => {
      // console.log(image);
      addStatus('n', 'Image');
      setUserImage({
        uri: image.path,
        name: image.filename + moment().format('MMMM_YYYY_h_mm_ss'),
      });
    });
  }

  useEffect(() => {
    Animated.timing(animationProgress.current, {
      toValue: 1,
      duration: 5000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }, []);

  function remove(arr) {
    var what,
      a = arguments,
      L = a.length,
      ax;
    while (L > 1 && arr.length) {
      what = a[--L];
      while ((ax = arr.indexOf(what)) !== -1) {
        arr.splice(ax, 1);
      }
    }
    return arr;
  }

  function addStatus(value, hint) {
    if (value !== '') {
      if (!INPUT_STAUS.includes(hint)) {
        INPUT_STAUS.push(hint);
      }
    } else {
      remove(INPUT_STAUS, hint);
    }
  }

  console.log('INPUT_STAUS : ',INPUT_STAUS);

  return (
    <SafeAreaView style={{flex: 1}}>
      <View
        style={{
          width: '100%',
          height: normalize(40),
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            marginLeft: normalize(10),
            height: normalize(40),
            alignItems: 'center',
            flexDirection: 'row',
            width: normalize(45),
            justifyContent: 'space-between',
          }}>
          <Image
            source={Icons.back}
            style={{
              height: normalize(14),
              width: normalize(14),
              resizeMode: 'contain',
              tintColor: Colors.blue,
            }}
          />
          <Text
            style={{
              fontSize: normalize(12),
              color: Colors.blue,
              fontWeight: '500',
            }}>
            Back
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            // marginRight: normalize(5),
            height: normalize(40),
            alignItems: 'center',
            width: normalize(45),
            justifyContent: 'center',
          }}>
          <Image
            source={Icons.question}
            style={{
              height: normalize(17),
              width: normalize(17),
              resizeMode: 'contain',
              tintColor: Colors.blue,
            }}
          />
        </TouchableOpacity>
      </View>

      <Text
        style={{
          fontSize: normalize(16),
          fontWeight: '600',
          color: Colors.blue,
          marginLeft: normalize(15),
          marginBottom: normalize(20),
        }}>
        Create Account
      </Text>

      <MyStatusBar backgroundColor={'#307ecc'} barStyle={'light-content'} />

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            // justifyContent: 'center',
            // alignContent: 'center',
            paddingBottom: normalize(50),
          }}>
          <Lottie
            source={require('../../json/circle.json')}
            autoPlay
            loop
            style={{
              height: normalize(120),
              width: normalize(120),
              position: 'absolute',
              alignSelf: 'center',
              top: -normalize(2),
            }}
            colorFilters={[
              {
                keypath: 'asdf',
                color: '#000',
              },
            ]}
          />
          <TouchableOpacity
            style={{
              height: normalize(68),
              width: normalize(68),
              borderRadius: normalize(100),
              alignSelf: 'center',
              justifyContent: 'center',
              marginTop: normalize(20),
              marginBottom: normalize(30),
              shadowColor: Colors.nav1,
              shadowOffset: {
                width: 0,
                height: 0,
              },
              shadowOpacity: 1,
              shadowRadius: 8,
              elevation: 12,
            }}>
            <AnimatedCircle
              height={normalize(34)}
              width={normalize(34)}
              percentage={parseFloat(
                `0.${
                  INPUT_STAUS.length == 0 ? '8' : '' + (8 - INPUT_STAUS.length)
                }`,
              )}
            />
            <Image
              source={
                userImg.uri !== '' ? {uri: userImg.uri} : Icons.userdefault
              }
              style={{
                height: normalize(58),
                width: normalize(58),
                borderRadius: normalize(100),
                position: 'absolute',
                alignSelf: 'center',
              }}
            />
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => getImage()}
              style={{
                height: normalize(30),
                width: normalize(30),
                borderRadius: normalize(30),
                position: 'absolute',
                backgroundColor: 'white',
                justifyContent: 'center',
                alignItems: 'center',
                bottom: -normalize(8),
                right: -normalize(5),
              }}>
              <Image
                source={Icons.image}
                style={{
                  height: normalize(12),
                  width: normalize(12),
                  tintColor: Colors.blue,
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Name</Text>
            <View style={styles.textInput}>
              <Image
                source={Icons.userin}
                style={{
                  resizeMode: 'contain',
                  width: normalize(12),
                  height: normalize(12),
                  marginLeft: normalize(10),
                  tintColor: Colors.blue,
                }}
              />
              <TextInput
                style={styles.input}
                value={userName}
                ref={nameRef}
                onChangeText={n => {
                  setUserName(n);
                  addStatus(n, 'Name');
                }}
                placeholder="Name"
                placeholderTextColor={Colors.nav}
                returnKeyType="next"
                onSubmitEditing={() =>
                  emailRef.current && emailRef.current.focus()
                }
                blurOnSubmit={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Phone</Text>
            <View style={styles.textInput}>
              <Image
                source={Icons.phone}
                style={{
                  resizeMode: 'contain',
                  width: normalize(12),
                  height: normalize(12),
                  marginLeft: normalize(10),
                  tintColor: Colors.blue,
                }}
              />
              <TextInput
                style={styles.input}
                value={userPhone}
                onChangeText={n => {
                  setUserPhone(n);
                  addStatus(n, 'Phone');
                }}
                placeholder="Phone"
                placeholderTextColor={Colors.nav}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Email</Text>
            <View style={styles.textInput}>
              <Image
                source={Icons.mail}
                style={{
                  resizeMode: 'contain',
                  width: normalize(12),
                  height: normalize(12),
                  marginLeft: normalize(10),
                  tintColor: Colors.blue,
                }}
              />
              <TextInput
                style={[styles.input]}
                value={userEmail}
                onChangeText={n => {
                  setUserEmail(n);
                  addStatus(n, 'Email');
                }}
                placeholder="Email"
                placeholderTextColor={Colors.nav}
                ref={emailRef}
                returnKeyType="next"
                onSubmitEditing={() =>
                  passwordInputRef.current && passwordInputRef.current.focus()
                }
                blurOnSubmit={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Password</Text>
            <View style={styles.textInput}>
              <Image
                source={Icons.lock}
                style={{
                  resizeMode: 'contain',
                  width: normalize(12),
                  height: normalize(12),
                  marginLeft: normalize(10),
                  tintColor: Colors.blue,
                }}
              />
              <TextInput
                style={[styles.input, {width: '80%'}]}
                value={userPassword}
                onChangeText={n => {
                  setUserPassword(n);
                  addStatus(n, 'Password');
                }}
                placeholder="Password"
                placeholderTextColor={Colors.nav}
                secureTextEntry={isPasswordVisible}
                ref={passwordInputRef}
                returnKeyType="next"
                onSubmitEditing={() =>
                  aboutRef.current && aboutRef.current.focus()
                }
                blurOnSubmit={false}
              />
              <TouchableOpacity
                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                style={{
                  width: '10%',
                  height: '100%',
                  alignItems: 'center',
                  paddingTop: normalize(7),
                }}>
                <Image
                  source={isPasswordVisible ? Icons.invisible : Icons.visible}
                  style={{
                    resizeMode: 'contain',
                    width: normalize(15),
                    height: normalize(15),
                    tintColor: Colors.blue,
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Gender</Text>

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <TouchableOpacity
                style={styles.touch}
                onPress={() => {
                  setGender('male');
                  addStatus('n', 'Gender');
                }}>
                <View
                  style={{
                    height: normalize(15),
                    width: normalize(15),
                    borderRadius: normalize(15),
                    borderColor: gender == 'male' ? Colors.blue : Colors.nav,
                    borderWidth: normalize(1),
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: normalize(8),
                  }}>
                  {gender == 'male' && (
                    <View
                      style={{
                        height: normalize(10),
                        width: normalize(10),
                        borderRadius: normalize(10),
                        backgroundColor: Colors.blue,
                      }}
                    />
                  )}
                </View>
                <Text style={styles.txt}>Male</Text>
                <Image
                  source={Icons.male_gender}
                  style={{
                    resizeMode: 'contain',
                    width: normalize(12),
                    height: normalize(12),
                    tintColor: Colors.blue,
                    position: 'absolute',
                    right: normalize(10),
                  }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.touch}
                onPress={() => {
                  setGender('female');
                  addStatus('n', 'Gender');
                }}>
                <View
                  style={{
                    height: normalize(15),
                    width: normalize(15),
                    borderRadius: normalize(15),
                    borderColor: gender == 'female' ? Colors.blue : Colors.nav,
                    borderWidth: normalize(1),
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: normalize(8),
                  }}>
                  {gender == 'female' && (
                    <View
                      style={{
                        height: normalize(10),
                        width: normalize(10),
                        borderRadius: normalize(10),
                        backgroundColor: Colors.blue,
                      }}
                    />
                  )}
                </View>
                <Text style={styles.txt}>Female</Text>
                <Image
                  source={Icons.femenine}
                  style={{
                    resizeMode: 'contain',
                    width: normalize(12),
                    height: normalize(12),
                    tintColor: Colors.blue,
                    position: 'absolute',
                    right: normalize(10),
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>About</Text>
            <View style={styles.textInput}>
              <Image
                source={Icons.writer}
                style={{
                  resizeMode: 'contain',
                  width: normalize(12),
                  height: normalize(12),
                  marginLeft: normalize(10),
                  tintColor: Colors.blue,
                  alignSelf: 'flex-start',
                  marginTop: normalize(8),
                }}
              />
              <TextInput
                style={[styles.input, {paddingTop: normalize(9)}]}
                // multiline={about !== '' ? true : false}
                multiline={true}
                scrollEnabled={false}
                value={about}
                ref={aboutRef}
                onChangeText={n => {
                  setAbout(n);
                  addStatus(n, 'About');
                }}
                placeholder="About"
                placeholderTextColor={Colors.nav}
                returnKeyType="next"
                onSubmitEditing={() =>
                  addressRef.current && addressRef.current.focus()
                }
                blurOnSubmit={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Address</Text>
            <View style={styles.textInput}>
              <Image
                source={Icons.location}
                style={{
                  resizeMode: 'contain',
                  width: normalize(12),
                  height: normalize(12),
                  marginLeft: normalize(10),
                  tintColor: Colors.blue,
                  alignSelf: 'flex-start',
                  marginTop: normalize(8),
                }}
              />
              <TextInput
                style={[styles.input, {paddingTop: normalize(9)}]}
                // multiline={address !== '' ? true : false}
                scrollEnabled={false}
                multiline={true}
                value={address}
                ref={addressRef}
                onChangeText={n => {
                  setAddress(n);
                  addStatus(n, 'Address');
                }}
                placeholder="Address"
                placeholderTextColor={Colors.nav}
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.btn}
            activeOpacity={0.5}
            onPress={() => submit()}>
            <Text
              style={{
                fontSize: normalize(12),
                color: Colors.white,
              }}>
              SIGN UP
            </Text>

            <Image
              source={Icons.back}
              style={{
                resizeMode: 'contain',
                width: normalize(12),
                height: normalize(12),
                tintColor: Colors.white,
                transform: [{scaleX: -1}],
              }}
            />
          </TouchableOpacity>

          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              marginVertical: normalize(30),
            }}>
            <Text style={{fontSize: normalize(11), color: Colors.dark_grey}}>
              Already have a account?
            </Text>
            <Text
              style={{fontSize: normalize(11), color: Colors.blue}}
              onPress={() => navigation.navigate('Login')}>
              {' '}
              Sign In
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: '85%',
    alignSelf: 'center',
    marginTop: normalize(15),
  },
  title: {
    fontSize: normalize(9),
    color: Colors.blue,
    marginBottom: normalize(2.5),
    marginLeft: normalize(2.5),
  },
  textInput: {
    width: '100%',
    borderRadius: normalize(6),
    borderColor: Colors.nav,
    borderWidth: normalize(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    width: '90%',
    paddingVertical: normalize(9),
    paddingEnd: normalize(8),
    color: Colors.blue,
    fontSize: normalize(10),
    paddingStart: normalize(3),
  },
  btn: {
    backgroundColor: Colors.blue,
    marginTop: normalize(30),
    borderRadius: normalize(30),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: normalize(110),
    alignSelf: 'flex-end',
    marginRight: normalize(25),
    height: normalize(38),
    shadowColor: Colors.nav,
    shadowOffset: {
      height: 0,
      width: 4,
    },
    shadowOpacity: 1,
    shadowRadius: normalize(10),
    elevation: normalize(10),
    paddingHorizontal: normalize(15),
  },
  touch: {
    width: '49%',
    paddingVertical: normalize(9),
    borderRadius: normalize(6),
    borderColor: Colors.nav,
    borderWidth: normalize(1),
    paddingStart: normalize(8),
    paddingEnd: normalize(8),
    flexDirection: 'row',
    alignItems: 'center',
  },
  txt: {
    color: Colors.blue,
    fontSize: normalize(10),
  },
});

export default Signup;
