import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import Loader from '../../utils/Loader';
import showErrorAlert from '../../utils/Toast';
import {useDispatch} from 'react-redux';
import {setToken} from '../../redux/reducer/AuthReducer';
import Header from '../../components/Header';
import {FlatList, TextInput} from 'react-native-gesture-handler';
import normalize from '../../utils/normalize';
import {Colors, Icons} from '../../themes/Themes';
import LinearGradient from 'react-native-linear-gradient';

const Dashboard = ({navigation}) => {
  const dispatch = useDispatch();

  const [text, setText] = useState('');

  const STATUS = [
    'https://www.pngfind.com/pngs/m/69-692697_paige-face-circle-face-in-a-circle-hd.png',
    'https://www.seekpng.com/png/detail/959-9597316_ashely-round-headshot-girl.png',
    'https://www.pngfind.com/pngs/m/490-4905327_round-connolly-cara-girl-hd-png-download.png',
    'https://www.pngkit.com/png/detail/959-9597214_caitlin-circle-headshot-girl.png',
    'https://w7.pngwing.com/pngs/415/765/png-transparent-user-profile-linkedin-netwerk-money-order-fulfillment-round-face-saving-expert-moustache-thumbnail.png',
    'https://www.pngitem.com/pimgs/m/570-5706525_tiffanie-circle-headshot-2018-blond-hd-png-download.png',
    'https://www.nicepng.com/png/detail/137-1379078_lindsey-headshot-circle-small-03-preview-girl.png',
  ];

  const DATA = [
    {
      image:
        'https://cdn.pixabay.com/photo/2023/02/13/01/47/flower-7786307_960_720.jpg',
      likes: '2.5k',
      comments: '1.2k',
      save: '45',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      createdAt: '2 hours ago',
      name: 'Abdul Kayum',
      profileImg:
        'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
    },
    {
      image:
        'https://cdn.pixabay.com/photo/2023/02/13/01/47/flower-7786307_960_720.jpg',
      likes: '2.5k',
      comments: '1.2k',
      save: '45',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      createdAt: '2 hours ago',
      name: 'Abdul Kayum',
      profileImg:
        'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
    },
    {
      image:
        'https://cdn.pixabay.com/photo/2023/02/13/01/47/flower-7786307_960_720.jpg',
      likes: '2.5k',
      comments: '1.2k',
      save: '45',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      createdAt: '2 hours ago',
      name: 'Abdul Kayum',
      profileImg:
        'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
    },
    {
      image:
        'https://cdn.pixabay.com/photo/2023/02/13/01/47/flower-7786307_960_720.jpg',
      likes: '2.5k',
      comments: '1.2k',
      save: '45',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      createdAt: '2 hours ago',
      name: 'Abdul Kayum',
      profileImg:
        'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
    },
    {
      image:
        'https://cdn.pixabay.com/photo/2023/02/13/01/47/flower-7786307_960_720.jpg',
      likes: '2.5k',
      comments: '1.2k',
      save: '45',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      createdAt: '2 hours ago',
      name: 'Abdul Kayum',
      profileImg:
        'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
    },
    {
      image:
        'https://cdn.pixabay.com/photo/2023/02/13/01/47/flower-7786307_960_720.jpg',
      likes: '2.5k',
      comments: '1.2k',
      save: '45',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      createdAt: '2 hours ago',
      name: 'Abdul Kayum',
      profileImg:
        'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
    },
  ];

  const logout = () => {
    Alert.alert(
      'Logout',
      'Are you sure? You want to logout?',
      [
        {
          text: 'Cancel',
          onPress: () => {
            return null;
          },
        },
        {
          text: 'Confirm',
          onPress: () => {
            auth()
              .signOut()
              .then(() => {
                dispatch(
                  setToken({
                    uid: null,
                    token: null,
                  }),
                );
              })
              .catch(error => {
                console.log(error);
                if (error.code === 'auth/no-current-user')
                  dispatch(
                    setToken({
                      uid: null,
                      token: null,
                    }),
                  );
                else Alert.alert(error);
              });
          },
        },
      ],
      {cancelable: false},
    );
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <Header title={'MeetCafe'} right={true} />

      <View
        style={{
          marginTop: normalize(5),
          width: '100%',
          marginBottom: normalize(10),
        }}>
        <FlatList
          data={STATUS}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          contentContainerStyle={{
            marginLeft: normalize(12),
            paddingRight: normalize(18),
            alignItems: 'center',
            paddingTop: normalize(3),
          }}
          showsHorizontalScrollIndicator={false}
          renderItem={({item, index}) => {
            return (
              <View>
                <TouchableOpacity
                  style={{
                    height: normalize(50),
                    width: normalize(50),
                    backgroundColor: 'white',
                    marginHorizontal: normalize(7),
                    borderRadius: normalize(55),
                    borderColor: Colors.blue,
                    borderWidth: index == 1 || index == 3 ? normalize(1) : 0,
                    justifyContent: 'center',
                    alignItems: 'center',
                    shadowColor: Colors.nav,
                    shadowOffset: {
                      width: 0,
                      height: 3,
                    },
                    shadowOpacity: 0.5,
                    shadowRadius: 3,
                    elevation: 10,
                  }}>
                  <Image
                    source={{uri: item}}
                    style={{
                      height: '100%',
                      width: '100%',
                      borderRadius: normalize(55),
                    }}
                  />
                </TouchableOpacity>
                <Text
                  style={{
                    textAlign: 'center',
                    fontSize: normalize(10),
                    marginTop: normalize(5),
                  }}>
                  Title {index}
                </Text>
              </View>
            );
          }}
          ListHeaderComponent={() => {
            return (
              <View
                style={{
                  shadowColor: Colors.nav,
                  shadowOffset: {
                    width: 0,
                    height: 3,
                  },
                  shadowOpacity: 0.5,
                  shadowRadius: 3,
                  elevation: 10,
                }}>
                <LinearGradient
                  colors={[Colors.blue, Colors.nav]}
                  style={{
                    height: normalize(48),
                    width: normalize(48),
                    marginHorizontal: normalize(7),
                    borderRadius: normalize(55),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <TouchableOpacity
                    style={{
                      height: normalize(48),
                      width: normalize(48),
                      marginHorizontal: normalize(7),
                      borderRadius: normalize(55),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={Icons.add}
                      style={{
                        height: normalize(18),
                        width: normalize(18),
                        tintColor: Colors.white,
                      }}
                    />
                  </TouchableOpacity>
                </LinearGradient>
                <Text
                  style={{
                    textAlign: 'center',
                    fontSize: normalize(10),
                    marginTop: normalize(5),
                  }}>
                  Add New
                </Text>
              </View>
            );
          }}
        />
      </View>

      <FlatList
        data={DATA}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{
          marginTop: normalize(8),
          paddingBottom: normalize(30),
        }}
        style={{}}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => {
          return (
            <View
              style={{
                height: normalize(110),
                width: '88%',
                alignSelf: 'center',
                borderRadius: normalize(8),
                borderColor: Colors.nav1,
                borderWidth: normalize(0.5),
                padding: normalize(14),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  borderBottomColor: Colors.nav1,
                  borderBottomWidth: normalize(1),
                  paddingBottom: normalize(8),
                }}>
                <Image
                  source={{
                    uri: 'https://t3.ftcdn.net/jpg/02/10/34/30/360_F_210343095_cz3ryEQXB3xNoMLPc8RgFPxm85VS1WlU.jpg',
                  }}
                  style={{
                    height: normalize(35),
                    width: normalize(35),
                    resizeMode: 'cover',
                    borderRadius: normalize(35),
                  }}
                />
                <TextInput
                  placeholder="Write something here ..."
                  onChangeText={txt => setText(txt)}
                  value={text}
                  placeholderTextColor={Colors.nav}
                  style={{
                    width: '83%',
                    marginLeft: normalize(6),
                  }}
                />
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  marginTop: normalize(8),
                }}>
                <TouchableOpacity
                  style={{
                    width: normalize(30),
                    height: normalize(30),
                    borderRadius: normalize(30),
                    borderColor: Colors.nav,
                    borderWidth: normalize(1),
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: normalize(8),
                  }}>
                  <Image
                    source={Icons.image}
                    style={{
                      height: normalize(16),
                      width: normalize(16),
                      tintColor: Colors.blue,
                    }}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    width: normalize(30),
                    height: normalize(30),
                    borderRadius: normalize(30),
                    borderColor: Colors.nav,
                    borderWidth: normalize(1),
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: normalize(8),
                  }}>
                  <Image
                    source={Icons.video}
                    style={{
                      height: normalize(16),
                      width: normalize(16),
                      tintColor: Colors.blue,
                    }}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    width: normalize(30),
                    height: normalize(30),
                    borderRadius: normalize(30),
                    borderColor: Colors.nav,
                    borderWidth: normalize(1),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Image
                    source={Icons.pin}
                    style={{
                      height: normalize(16),
                      width: normalize(16),
                      tintColor: Colors.blue,
                    }}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => logout()}
                  style={{
                    shadowColor: Colors.blue,
                    shadowOffset: {
                      width: 0,
                      height: 3,
                    },
                    shadowOpacity: 0.3,
                    shadowRadius: 3,
                    elevation: 10,
                    position: 'absolute',
                    right: 0,
                  }}>
                  <LinearGradient
                    useAngle={true}
                    angle={10}
                    colors={[Colors.blue, Colors.blue, Colors.nav]}
                    style={{
                      height: normalize(30),
                      width: normalize(70),
                      borderRadius: normalize(8),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        color: Colors.white,
                        fontSize: normalize(11),
                        fontWeight: '500',
                      }}>
                      Share
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        renderItem={({item, index}) => {
          return (
            <View
              style={{
                width: '88%',
                alignSelf: 'center',
                marginTop: normalize(12),
                borderRadius: normalize(8),
                borderColor: Colors.nav1,
                borderWidth: normalize(0.5),
                padding: normalize(14),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Image
                  source={{uri: item.profileImg}}
                  style={{
                    height: normalize(35),
                    width: normalize(35),
                    resizeMode: 'cover',
                    borderRadius: normalize(35),
                  }}
                />
                <View
                  style={{
                    marginLeft: normalize(8),
                  }}>
                  <Text
                    style={{
                      color: Colors.blue,
                      fontSize: normalize(10),
                      fontWeight: '500',
                    }}>
                    {item.name}
                  </Text>
                  <Text
                    style={{
                      color: Colors.dark_grey,
                      fontSize: normalize(8),
                    }}>
                    {item.createdAt}
                  </Text>
                </View>

                <TouchableOpacity
                  style={{
                    width: normalize(30),
                    height: normalize(30),
                    borderRadius: normalize(30),
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'absolute',
                    right: normalize(-8),
                    top: 0,
                  }}>
                  <Image
                    source={Icons.dots}
                    style={{
                      height: normalize(15),
                      width: normalize(15),
                      tintColor: Colors.blue,
                      opacity: 0.8,
                    }}
                  />
                </TouchableOpacity>
              </View>

              <Image
                source={{uri: item.image}}
                style={{
                  height: normalize(125),
                  width: '100%',
                  marginTop: normalize(6),
                  borderRadius: normalize(8),
                }}
              />

              <View
                style={{
                  flexDirection: 'row',
                  height: normalize(30),
                  marginLeft: normalize(5),
                }}>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginRight: normalize(5),
                  }}>
                  <TouchableOpacity>
                    <Image
                      source={Icons.heart}
                      style={{
                        height: normalize(16),
                        width: normalize(16),
                        tintColor: Colors.blue,
                      }}
                    />
                  </TouchableOpacity>
                  <Text
                    style={{
                      fontSize: normalize(10),
                      marginLeft: normalize(3),
                    }}>
                    {item.likes}
                  </Text>
                </View>

                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                  }}>
                  <TouchableOpacity>
                    <Image
                      source={Icons.comment}
                      style={{
                        height: normalize(20),
                        width: normalize(20),
                        tintColor: Colors.blue,
                      }}
                    />
                  </TouchableOpacity>

                  <Text
                    style={{
                      fontSize: normalize(10),
                      marginLeft: normalize(3),
                    }}>
                    {item.comments}
                  </Text>
                </View>

                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    marginLeft: normalize(5),
                  }}>
                  <TouchableOpacity>
                    <Image
                      source={Icons.save_blank}
                      style={{
                        height: normalize(14),
                        width: normalize(14),
                        tintColor: Colors.blue,
                      }}
                    />
                  </TouchableOpacity>

                  <Text
                    style={{
                      fontSize: normalize(10),
                      marginLeft: normalize(3),
                    }}>
                    {item.save}
                  </Text>
                </View>

                <TouchableOpacity
                  style={{
                    width: normalize(30),
                    height: normalize(30),
                    borderRadius: normalize(30),
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'absolute',
                    right: 0,
                  }}>
                  <Image
                    source={Icons.send}
                    style={{
                      height: normalize(15),
                      width: normalize(15),
                      tintColor: Colors.blue,
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Dashboard;

/*

const [user, setUser] = useState();
  const dispatch = useDispatch();


  useEffect(() => {
    const subscriber = auth().onAuthStateChanged((user) => {
      console.log("user", JSON.stringify(user));
      setUser(user);
    });

    return subscriber;
  }, []);

  const logout = () => {
    Alert.alert(
      "Logout",
      "Are you sure? You want to logout?",
      [
        {
          text: "Cancel",
          onPress: () => {
            return null;
          },
        },
        {
          text: "Confirm",
          onPress: () => {
            auth()
              .signOut()
              .then(() => navigation.replace("Login"))
              .catch((error) => {
                console.log(error);
                if (error.code === "auth/no-current-user")
                  navigation.replace("Login");
                else Alert.alert(error);
              });
          },
        },
      ],
      { cancelable: false }
    );
  };

<SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 16 }}>
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {user ? (
            <Text>
              Welcome{" "}
              {user.displayName
                ? user.displayName
                : user.email}
            </Text>
          ) : null}
          <TouchableOpacity
            style={styles.buttonStyle}
            activeOpacity={0.5}
            onPress={() => {
              // logout()
              dispatch(setToken(null))
              showErrorAlert('Logout Successfully')
            }}
          >
            <Text style={styles.buttonTextStyle}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
*/
