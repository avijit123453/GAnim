// import {View, Text, Animated} from 'react-native';
// import React, {useRef} from 'react';

// const Test = () => {
//   const animCircle = useRef(new Animated.Value(0)).current;

//   function onStart() {
//     // Animated.timing(animCircle, {
//     //   toValue: 1,
//     //   duration: 1500,
//     //   useNativeDriver: true,
//     // }).start();

//     // Animated.spring(animCircle, {
//     //   toValue: 1,
//     //   duration: 1500,
//     //   friction: 4,
//     //   tension: 60,
//     //   useNativeDriver: true,
//     // }).start();

//     const translateYAnimation = Animated.timing(translateYValue, {
//       toValue: 1,
//       duration: 1000,
//       useNativeDriver: true,
//     });

//     const opacityAnimation = Animated.timing(opacityValue, {
//       toValue: 1,
//       duration: 1000,
//       useNativeDriver: true,
//     });

//     Animated.stagger([translateYAnimation, opacityAnimation]).start();
//   }

//   const animTranslateY = animCircle.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0, 200],
//   });

//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//       }}>
//       <Animated.View
//         style={{
//           width: 50,
//           height: 50,
//           borderRadius: 50,
//           backgroundColor: 'green',
//           transform: [{translateY: animTranslateY}],
//         }}
//       />
//       <Text onPress={() => onStart()}>Click</Text>
//     </View>
//   );
// };

// export default Test;

// import React, { useRef } from 'react';
// import { View, Animated, StyleSheet, Button } from 'react-native';

// const StaggerAnimationExample = () => {
//   const translateYValue = useRef(new Animated.Value(0)).current;
//   const opacityValue = useRef(new Animated.Value(0)).current;

//   const startAnimation = () => {
//     Animated.stagger(1000, [
//       Animated.timing(translateYValue, {
//         toValue: 1,
//         duration: 1000,
//         useNativeDriver: true,
//       }),
//       Animated.timing(opacityValue, {
//         toValue: 1,
//         duration: 1000,
//         useNativeDriver: true,
//       })
//     ]).start();
//   };

//   return (
//     <View style={styles.container}>
//       <Animated.View
//         style={[
//           styles.box,
//           {
//             transform: [{ translateY: translateYValue.interpolate({
//               inputRange: [0, 1],
//               outputRange: [-100, 0],
//             }) }],
//             opacity: opacityValue,
//           },
//         ]}
//       />
//       <Button title="Start Animation" onPress={startAnimation} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   box: {
//     width: 100,
//     height: 100,
//     backgroundColor: 'red',
//   },
// });

// export default StaggerAnimationExample;

// #####################################################################################

// import React, {useRef, useEffect} from 'react';
// import {View, Animated, StyleSheet, Button} from 'react-native';

// const ContentAnimationExample = () => {
//   const contentArray = ['Item 1', 'Item 2', 'Item 3', 'Item 4']; // Your content array
//   const animatedValues = useRef(
//     contentArray.map(() => new Animated.Value(0)),
//   ).current;

//   const animateContent = () => {
//     const animations = contentArray.map((_, index) => {
//       return Animated.timing(animatedValues[index], {
//         toValue: 1,
//         duration: 500,
//         useNativeDriver: true,
//         delay: index * 200, // Adjust the delay between each item
//       });
//     });

//     Animated.stagger(200, animations).start();
//   };

//   useEffect(() => {
//     animateContent();
//   }, []);

//   return (
//     <View style={styles.container}>
//       {contentArray.map((item, index) => (
//         <Animated.Text
//           key={index}
//           style={[
//             styles.contentItem,
//             {
//               opacity: animatedValues[index],
//               transform: [
//                 {
//                   translateX: animatedValues[index].interpolate({
//                     inputRange: [0, 1],
//                     outputRange: [10, 0],
//                   }),
//                 },
//               ],
//             },
//           ]}>
//           {item}
//         </Animated.Text>
//       ))}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   contentItem: {
//     fontSize: 18,
//     marginBottom: 10,
//   },
// });

// export default ContentAnimationExample;

import {View, Text, TouchableOpacity, Animated} from 'react-native';
import React, {useRef, useState} from 'react';

const Test = () => {
  const animCircle = useRef(new Animated.Value(0)).current;
  const animOpacity = useRef(new Animated.Value(1)).current;

  function onStart() {
    Animated.parallel([
      Animated.loop(
        Animated.timing(animCircle, {
          toValue: 1,
          duration: 2000,
          delay: 1000,
        }),
      ),
      Animated.loop(
        Animated.timing(animOpacity, {
          toValue: 0,
          duration: 2000,
          delay: 1000,
        }),
      ),
    ]).start();
  }

  const size = animCircle.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
  });

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
      }}>
      <Animated.View
        style={{
          height: size,
          width: size,
          opacity: animOpacity,
          borderRadius: 100,
          borderColor: 'white',
          borderWidth: 1,
          position: 'absolute',
        }}
      />
      <TouchableOpacity
        onPress={onStart}
        activeOpacity={0.2}
        style={{
          backgroundColor: 'green',
          width: 45,
          height: 45,
          borderRadius: 45,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: 'white',
            fontSize: 16,
          }}>
          Call
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Test;
