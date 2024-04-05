import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Easing, SafeAreaView, StyleSheet, View } from 'react-native';
import PropTypes from 'prop-types';
import Lottie from 'lottie-react-native';

export default function Loader(props) {

  const [isVisible, setIsVisible] = useState(false);
  const animationProgress = useRef(new Animated.Value(0))
  let id;

  // useEffect(() => {
  //   Animated.timing(animationProgress.current, {
  //     toValue: 1,
  //     duration: 5000,
  //     easing: Easing.linear,
  //     useNativeDriver: false
  //   }).start();
  // }, [])

  // useEffect(() => {
  //   if (props.visible) {
  //     id = setInterval(() => {
  //       setIsVisible(!isVisible);
  //     }, 10000);
  //   } else {
  //     clearInterval(id);
  //   }

  // }, [props.visible]);

  return props.visible ? (
    <View
      style={{
        ...StyleSheet.absoluteFillObject,
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 10,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {/* <ActivityIndicator size="large" color={'white'} /> */}
      <Lottie
        source={require("../json/loader.json")}
        autoPlay
        loop
        style={{
          height: 100,
          width: 100,
        }}
        colorFilters={
          [
            {
            keypath: "asdf",
            color: "#000",
            }
          ]
        }
      />
    </View>
  ) : null;
}

Loader.propTypes = {
  visible: PropTypes.bool,
};

Loader.defaultProps = {
  visible: true,
};
