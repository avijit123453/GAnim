import React from 'react';
import {Image, NativeModules, Text, TouchableOpacity, View} from 'react-native';
import {Colors, Icons} from '../themes/Themes';
import PropTypes from 'prop-types';
import normalize from '../utils/normalize';
// import { goBack } from '../utils/helpers/RootNaivgation';

export default function Header(props) {
  function onBackPress() {
    if (props.onBackPress) {
      props.onBackPress();
    }
  }

  function onPress() {
    if (props.onPress) {
      props.onPress();
    }
  }

  return (
    <View
      style={[
        {
          height: normalize(40),
          alignItems: 'center',
          flexDirection: 'row',
          width: '100%',
          // backgroundColor: 'red',
          paddingHorizontal: props?.paddingHorizontal,
          justifyContent: 'space-between',
        },
        props.containerStyle,
      ]}>
      {props.back && (
        <TouchableOpacity
          style={{
            height: '100%',
            width: normalize(30),
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => onBackPress()}>
          <Image
            source={Icons.back}
            style={{
              height: normalize(15),
              width: normalize(16),
              resizeMode: 'contain',
              tintColor: Colors.blue,
            }}
          />
        </TouchableOpacity>
      )}

      <Text
        style={{
          color: Colors.blue,
          fontSize: normalize(16),
          letterSpacing: normalize(1.5),
          fontWeight: '600',
          marginLeft: props.back ? 0 : normalize(10),
        }}>
        {props.title}
      </Text>

      {props.right ? (
        <TouchableOpacity
          style={{
            height: '100%',
            width: normalize(30),
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => onPress()}>
          <Image
            source={props?.rightImg}
            style={[
              {
                height: normalize(17),
                width: normalize(17),
                resizeMode: 'contain',
                tintColor: Colors.blue,
              },
              props.rightImageStyle,
            ]}
          />
        </TouchableOpacity>
      ) : (
        <View
          style={{
            height: '100%',
            width: normalize(30),
          }}
        />
      )}
    </View>
  );
}

Header.propTypes = {
  title: PropTypes.string,
  back: PropTypes.bool,
  onBackPress: PropTypes.func,
  onPress: PropTypes.func,
  rightImg: PropTypes.any,
  rightImageStyle: PropTypes.any,
  containerStyle: PropTypes.any,
  paddingHorizontal: PropTypes.number,
};
Header.defaultProps = {
  title: 'TITLE',
  back: false,
  rightImg: Icons.search,
  paddingHorizontal: normalize(10)
};
