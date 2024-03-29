import React, {useRef} from 'react';
import {View, Animated, StyleSheet, Button} from 'react-native';

/*

const AnimationTiming = () => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };


  // Animated.spring(animatedValue, {
  //     toValue: 1,
  //     friction: 4, // Controls "bounciness"/"springiness"
  //     tension: 80, // Controls the speed
  //     useNativeDriver: true,
  //   }).start();
  

  const interpolatedValue = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 300],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            opacity: animatedValue,
            transform: [{translateY: interpolatedValue}],
          },
        ]}
      />
      <Button title="Start Animation" onPress={startAnimation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'red',
  },
});

export default AnimationTiming;
*/

/*
const AnimationParallel = () => {
  const translateYValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    const translateYAnimation = Animated.timing(translateYValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    });

    const opacityAnimation = Animated.timing(opacityValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    });

    Animated.parallel([translateYAnimation, opacityAnimation]).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            transform: [{ translateY: translateYValue.interpolate({
              inputRange: [0, 1],
              outputRange: [-100, 0],
            }) }],
            opacity: opacityValue,
          },
        ]}
      />
      <Button title="Start Animation" onPress={startAnimation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'red',
  },
});

export default AnimationParallel;
*/

const AnimationSequence = () => {
  const translateYValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    Animated.sequence([
      Animated.timing(opacityValue, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(translateYValue, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            transform: [
              {
                translateY: translateYValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-100, 0],
                }),
              },
            ],
            opacity: opacityValue,
          },
        ]}
      />
      <Button title="Start Animation" onPress={startAnimation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 55,
    height: 55,
    backgroundColor: 'green',
    borderRadius: 55,
  },
});

export default AnimationSequence;
