import {
  View,
  Text,
  SafeAreaView,
  ImageBackground,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import firestore from '@react-native-firebase/firestore';
import {useSelector} from 'react-redux';
import normalize from '../../utils/normalize';
import Header from '../../components/Header';
import {Colors, IMAGES, Icons} from '../../themes/Themes';
import {useIsFocused} from '@react-navigation/native';

const Profile = ({navigation}) => {
  const AuthReducer = useSelector(state => state.AuthReducer);
  let [userData, setUserData] = useState({});

  const isFocused = useIsFocused();

  console.log('userData :: ', userData);

  useEffect(() => {
    if (AuthReducer?.uid !== null && isFocused) {
      firestore()
        .collection('Users')
        .doc(AuthReducer?.uid)
        .get()
        .then(documentSnapshot => {
          let userDetails = {};
          // Document fields
          userDetails = documentSnapshot.data();
          // All the document related data
          userDetails['id'] = documentSnapshot.id;
          setUserData(userDetails);
        });
    }
  }, [AuthReducer?.uid, isFocused]);

  const PHOTOS = [
    'https://c0.wallpaperflare.com/preview/650/276/14/beautiful-black-background-bloom-blooming-thumbnail.jpg',
    'https://wc.wallpaperuse.com/wallp/55-553424_s.jpg',
    'https://c4.wallpaperflare.com/wallpaper/837/105/227/nature-flowers-wallpaper-preview.jpg',
    'https://c0.wallpaperflare.com/preview/807/330/543/ireland-bunratty-castle-gardens-plant.jpg',
    'https://w0.peakpx.com/wallpaper/791/488/HD-wallpaper-cosmos-green-flower-yellow-white-pink.jpg',
    'https://w.forfun.com/fetch/0e/0e4e356e1e33c4e257227695950ae2be.jpeg',
    'https://s.itl.cat/pngfile/s/14-144362_good-flower-wallpapers-mobile-full-screen-wallpaper-hd.jpg',
    'https://free4kwallpapers.com/uploads/originals/2015/07/27/sunny-flowers.jpg',
    'https://images8.alphacoders.com/943/943956.jpg',
    'https://c0.wallpaperflare.com/preview/650/276/14/beautiful-black-background-bloom-blooming-thumbnail.jpg',
    'https://wc.wallpaperuse.com/wallp/55-553424_s.jpg',
    'https://c4.wallpaperflare.com/wallpaper/837/105/227/nature-flowers-wallpaper-preview.jpg',
    'https://c0.wallpaperflare.com/preview/807/330/543/ireland-bunratty-castle-gardens-plant.jpg',
    'https://w0.peakpx.com/wallpaper/791/488/HD-wallpaper-cosmos-green-flower-yellow-white-pink.jpg',
    'https://w.forfun.com/fetch/0e/0e4e356e1e33c4e257227695950ae2be.jpeg',
    'https://s.itl.cat/pngfile/s/14-144362_good-flower-wallpapers-mobile-full-screen-wallpaper-hd.jpg',
    'https://free4kwallpapers.com/uploads/originals/2015/07/27/sunny-flowers.jpg',
    'https://images8.alphacoders.com/943/943956.jpg',
    'https://c0.wallpaperflare.com/preview/650/276/14/beautiful-black-background-bloom-blooming-thumbnail.jpg',
    'https://wc.wallpaperuse.com/wallp/55-553424_s.jpg',
    'https://c4.wallpaperflare.com/wallpaper/837/105/227/nature-flowers-wallpaper-preview.jpg',
    'https://c0.wallpaperflare.com/preview/807/330/543/ireland-bunratty-castle-gardens-plant.jpg',
    'https://w0.peakpx.com/wallpaper/791/488/HD-wallpaper-cosmos-green-flower-yellow-white-pink.jpg',
    'https://w.forfun.com/fetch/0e/0e4e356e1e33c4e257227695950ae2be.jpeg',
    'https://s.itl.cat/pngfile/s/14-144362_good-flower-wallpapers-mobile-full-screen-wallpaper-hd.jpg',
    'https://free4kwallpapers.com/uploads/originals/2015/07/27/sunny-flowers.jpg',
    'https://images8.alphacoders.com/943/943956.jpg',
  ];

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <View
        style={{
          paddingHorizontal: normalize(12),
          marginTop: normalize(10),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <Image
          source={{
            uri: userData?.profileImageUrl
              ? userData?.profileImageUrl
              : 'https://us.123rf.com/450wm/fizkes/fizkes2009/fizkes200901023/156165274-vue-rapproch%C3%A9e-de-l-%C3%A9cran-de-la-t%C3%AAte-d-un-homme-caucasien-souriant-dans-des-lunettes-ayant-une.jpg?ver=6',
          }}
          style={{
            height: normalize(65),
            width: normalize(65),
            borderRadius: normalize(100),
          }}
        />
        <View style={{marginLeft: normalize(10)}}>
          <Text
            style={{
              fontSize: normalize(14),
              fontWeight: '500',
              color: 'black',
            }}>
            {userData?.name}
          </Text>
          <Text style={{fontSize: normalize(10), color: 'grey'}}>
            avijitDev
          </Text>
        </View>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('UpdateUserDetails', {
              details: userData,
            })
          }
          style={{
            width: normalize(30),
            height: normalize(30),
            position: 'absolute',
            right: normalize(12),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={Icons.edit}
            style={{
              height: normalize(14),
              width: normalize(14),
              tintColor: Colors.blue,
            }}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          marginHorizontal: normalize(12),
          marginTop: normalize(10),
          borderBottomColor: Colors.nav1,
          borderBottomWidth: 1,
          paddingBottom: normalize(10),
        }}>
        <View style={{flexDirection: 'row', marginTop: normalize(5)}}>
          <Image
            source={Icons.writer}
            style={{
              height: normalize(14),
              width: '10%',
              resizeMode: 'contain',
              tintColor: Colors.blue,
            }}
          />
          <Text
            style={{
              width: '80%',
              fontSize: normalize(10),
              color: 'grey',
              marginLeft: normalize(10),
              flexWrap: 'wrap',
            }}>
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus
          </Text>
        </View>

        <View style={{flexDirection: 'row', marginTop: normalize(5)}}>
          <Image
            source={Icons.phone}
            style={{
              height: normalize(14),
              width: '10%',
              resizeMode: 'contain',
              tintColor: Colors.blue,
            }}
          />
          <Text
            style={{
              fontSize: normalize(10),
              color: 'grey',
              marginLeft: normalize(10),
              flexWrap: 'wrap',
            }}>
            {userData?.contact}
          </Text>
        </View>

        <View style={{flexDirection: 'row', marginTop: normalize(5)}}>
          <Image
            source={Icons.pin}
            style={{
              height: normalize(12),
              width: '10%',
              resizeMode: 'contain',
              tintColor: Colors.blue,
            }}
          />
          <Text
            style={{
              fontSize: normalize(10),
              color: 'grey',
              marginLeft: normalize(10),
              flexWrap: 'wrap',
            }}>
            Haldia
          </Text>
        </View>

        <View style={{flexDirection: 'row', marginTop: normalize(5)}}>
          <Image
            source={Icons.mail}
            style={{
              tintColor: Colors.blue,
              height: normalize(13),
              width: '10%',
              resizeMode: 'contain',
            }}
          />
          <Text
            style={{
              fontSize: normalize(10),
              color: 'grey',
              marginLeft: normalize(10),
              flexWrap: 'wrap',
            }}>
            {userData?.email}
          </Text>
        </View>
      </View>

      <View
        style={{
          paddingVertical: normalize(10),
          borderBottomColor: Colors.nav1,
          borderBottomWidth: 1,
          flexDirection: 'row',
          justifyContent: 'space-around',
          width: '92%',
          alignSelf: 'center',
        }}>
        <View style={{alignItems: 'center', width: '30%'}}>
          <Text
            style={{
              fontSize: normalize(13),
              fontWeight: '600',
              color: 'black',
            }}>
            155k
          </Text>
          <Text style={{fontSize: normalize(10), color: 'grey'}}>
            Following
          </Text>
        </View>
        <View
          style={{
            alignItems: 'center',
            width: '30%',
            borderLeftColor: Colors.nav1,
            borderLeftWidth: normalize(1),
            borderRightColor: Colors.nav1,
            borderRightWidth: normalize(1),
          }}>
          <Text
            style={{
              fontSize: normalize(13),
              fontWeight: '600',
              color: 'black',
            }}>
            30k
          </Text>
          <Text style={{fontSize: normalize(10), color: 'grey'}}>
            Followers
          </Text>
        </View>
        <View style={{alignItems: 'center', width: '30%'}}>
          <Text
            style={{
              fontSize: normalize(13),
              fontWeight: '600',
              color: 'black',
            }}>
            255
          </Text>
          <Text style={{fontSize: normalize(10), color: 'grey'}}>Photos</Text>
        </View>
      </View>

      <Image
        source={IMAGES.line}
        style={{
          width: '40%',
          height: normalize(20),
          tintColor: Colors.blue,
          alignSelf: 'center',
          marginVertical: normalize(10),
        }}
      />

      <FlatList
        data={PHOTOS}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3}
        style={{
          flex: 1,
          alignSelf: 'center',
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: normalize(5),
        }}
        renderItem={({item}) => {
          return (
            <Image
              source={{uri: item}}
              style={{
                width: normalize(100),
                height: normalize(100),
                resizeMode: 'cover',
                margin: normalize(1.5),
              }}
            />
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Profile;
