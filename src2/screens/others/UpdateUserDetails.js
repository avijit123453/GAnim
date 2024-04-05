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
import Header from '../../components/Header';
import normalize from '../../utils/normalize';
import {Colors, Icons} from '../../themes/Themes';
import Lottie from 'lottie-react-native';
import AnimatedCircle from '../../components/Circle';
import ImagePicker from 'react-native-image-crop-picker';
import moment from 'moment';
import {useSelector} from 'react-redux';

const UpdateUserDetails = ({navigation, route}) => {
  const {details} = route.params;
  const AuthReducer = useSelector(state => state.AuthReducer);
  console.log('details : ', details); // 7 t  ->> p,n,p,e,g,a,d

  const animationProgress = useRef(new Animated.Value(0));

  const [userName, setUserName] = useState(details.name);
  const [userPhone, setUserPhone] = useState(details.contact);
  const [userImg, setUserImage] = useState({
    uri: details?.profileImageUrl ? details?.profileImageUrl : '',
    name: '',
    uploadUrl: '',
  });
  const [filePath, setFilePath] = useState();
  const [about, setAbout] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState('');

  const aboutRef = createRef();
  const addressRef = createRef();

  const [loading, setLoading] = useState(false);
  const [process, setProcess] = useState('');

  // const _chooseFile = async () => {
  //   // Opening Document Picker to select one file
  //   try {
  //     const fileDetails = await DocumentPicker.pick({
  //       // Provide which type of file you want user to pick
  //       type: [DocumentPicker.types.allFiles],
  //     });
  //     console.log('fileDetails : ' + JSON.stringify(fileDetails));
  //     // Setting the state for selected File
  //     setFilePath(fileDetails);
  //   } catch (error) {
  //     setFilePath({});
  //     // If user canceled the document selection
  //     alert(
  //       DocumentPicker.isCancel(error)
  //         ? 'Canceled'
  //         : 'Unknown Error: ' + JSON.stringify(error),
  //     );
  //   }
  // };

  function submit(path, filePath) {
    if (path !== '') {
      _uploadFile(filePath);
    } else {
      // other data update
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

  console.log('userImg : ', userImg);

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

  // const searchUser = () => {
  //   if (userId) {
  //     firestore()
  //       .collection('Users')
  //       .doc(userId)
  //       .get()
  //       .then((documentSnapshot) => {
  //         /*
  //           A DocumentSnapshot belongs to a specific document,
  //           With snapshot you can view a documents data,
  //           metadata and whether a document actually exists.
  //         */
  //         if (documentSnapshot.exists) {
  //           setUserName(documentSnapshot.data().name);
  //           setUserContact(documentSnapshot.data().contact);
  //           setUserAddress(documentSnapshot.data().address);
  //         } else {
  //           setUserName('');
  //           setUserContact('');
  //           setUserAddress('');
  //         }
  //       });
  //   }
  // };

  // const updateUser = () => {
  //   if (userId && userName && userContact && userAddress) {
  //     /*
  //       Please note update is not just for the update in firebase,
  //       while updating if record not found in firebase then
  //       it will create one, update Method also provides support for
  //       updating deeply nested values via dot-notation
  //       .update({ 'details.address.zipcode': 452012 })
  //     */

  //     firestore()
  //       .collection('Users')
  //       .doc(userId)
  //       .update({
  //         name: userName,
  //         contact: userContact,
  //         address: userAddress
  //       })
  //       .then(() => {
  //         Alert.alert(
  //           'Success',
  //           'Updated Successfully',
  //           [
  //             {
  //               text: 'Ok',
  //               onPress:
  //                 () => props.navigation.navigate('HomeScreen')
  //             },
  //           ],
  //           {cancelable: false},
  //         );
  //       })
  //       .catch((error) => {
  //         Alert.alert(
  //           'Exception',
  //           error,
  //           [
  //             {
  //               text: 'Ok',
  //               onPress:
  //                 () => props.navigation.navigate('HomeScreen'),
  //             },
  //           ],
  //           {cancelable: false},
  //         );
  //       });
  //   } else {
  //     alert('Please fill all fields');
  //   }
  // };

  async function _uploadFile(filePath) {
    try {
      // Check if file selected
      if (Object.keys(filePath).length !== 0) {
        console.log('Uploading ...');
        // const imageName = getUniqueId();
        const imageName = filePath.name;
        const imagePath = 'profile_images/' + imageName + '.jpg';

        let reference = storage().ref(imagePath);
        let task = reference.putFile(filePath.uri);

        // task.on('state_changed', taskSnapshot => {
        //   console.log(
        //     `${taskSnapshot.bytesTransferred} transferred out of ${task.totalBytes}`,
        //   );
        // });

        task
          .then(async () => {
            console.log('Image uploaded to the bucket!');
            const mDownloadUrl = await storage()
              .ref(imagePath)
              .getDownloadURL();
            setUserImage(pre => ({
              ...pre,
              uploadUrl: mDownloadUrl,
            }));
            setFilePath('');
          })
          .catch(e => {
            console.log('uploading image error => ', e);
          });
      }
    } catch (error) {
      console.log('Error->', error);
      Alert.alert(`Error-> ${error}`);
    }

    return '';
  }

  async function getImage() {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
      cropperCircleOverlay: true,
    }).then(image => {
      // console.log(image);
      setUserImage({
        uri: image.path,
        name: image.filename + moment().format('MMMM_YYYY_h_mm_ss'),
      });
      setFilePath(image.path);
    });

    /*
    {
  "creationDate": "1522437259",
  "cropRect": {
    "height": 3024,
    "width": 3024,
    "x": 506,
    "y": 0
  },
  "data": null,
  "duration": null,
  "exif": null,
  "filename": "IMG_0006.HEIC",
  "height": 300,
  "localIdentifier": "CC95F08C-88C3-4012-9D6D-64A413D254B3/L0/001",
  "mime": "image/jpeg",
  "modificationDate": null,
  "path": "/Users/webskitters/Library/Developer/CoreSimulator/Devices/C5F62E70-E0DC-4449-B925-B8B57443E8A7/data/Containers/Data/Application/7DB35500-FE08-4833-B84F-A4A145F71D15/tmp/react-native-image-crop-picker/54274CAD-7A64-44C2-9763-6FE1254DB686.jpg",
  "size": 57312,
  "sourceURL": "file:///Users/webskitters/Library/Developer/CoreSimulator/Devices/C5F62E70-E0DC-4449-B925-B8B57443E8A7/data/Media/DCIM/100APPLE/IMG_0006.HEIC",
  "width": 300
}
    */
  }

  useEffect(() => {
    Animated.timing(animationProgress.current, {
      toValue: 1,
      duration: 5000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }, []);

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

      <MyStatusBar backgroundColor={'#307ecc'} barStyle={'light-content'} />

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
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
              percentage={0.2}
            />
            <Image
              source={{
                uri:
                  userImg.uri !== ''
                    ? userImg.uri
                    : 'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
              }}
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
            <TextInput
              style={styles.textInput}
              value={userName}
              onChangeText={n => setUserName(n)}
              placeholder="Name"
              placeholderTextColor={Colors.nav}
              returnKeyType="next"
              onSubmitEditing={() =>
                aboutRef.current && aboutRef.current.focus()
              }
              blurOnSubmit={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Phone</Text>
            <TextInput
              style={styles.textInput}
              value={userPhone}
              onChangeText={n => setUserPhone(n)}
              placeholder="Phone"
              placeholderTextColor={Colors.nav}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Email</Text>
            <TextInput
              style={[styles.textInput, {backgroundColor: Colors.nav2}]}
              value={details.email}
              placeholder="Email"
              editable={false}
              placeholderTextColor={Colors.nav}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Gender</Text>

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <TouchableOpacity
                style={styles.touch}
                onPress={() => setGender('male')}>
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
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.touch}
                onPress={() => setGender('female')}>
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
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>About</Text>
            <TextInput
              style={[styles.textInput, {paddingTop: normalize(9)}]}
              multiline={true}
              value={about}
              ref={aboutRef}
              onChangeText={n => setAbout(n)}
              placeholder="About"
              placeholderTextColor={Colors.nav}
              returnKeyType="next"
              onSubmitEditing={() =>
                addressRef.current && addressRef.current.focus()
              }
              blurOnSubmit={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.title}>Address</Text>
            <TextInput
              style={[styles.textInput, {paddingTop: normalize(9)}]}
              multiline={true}
              value={address}
              ref={addressRef}
              onChangeText={n => setAddress(n)}
              placeholder="Address"
              placeholderTextColor={Colors.nav}
            />
          </View>

          <TouchableOpacity
            style={styles.btn}
            activeOpacity={0.5}
            onPress={() => submit(filePath, userImg)}>
            <Text
              style={{
                fontSize: normalize(12),
                color: Colors.blue,
              }}>
              SUBMIT
            </Text>
          </TouchableOpacity>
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
    paddingVertical: normalize(9),
    borderRadius: normalize(6),
    borderColor: Colors.nav,
    borderWidth: normalize(1),
    paddingStart: normalize(8),
    paddingEnd: normalize(8),
    color: Colors.blue,
    fontSize: normalize(10),
  },
  btn: {
    paddingHorizontal: normalize(30),
    borderColor: Colors.blue,
    alignSelf: 'center',
    marginTop: normalize(30),
    borderRadius: normalize(6),
    borderWidth: normalize(1),
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: normalize(8),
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

export default UpdateUserDetails;
