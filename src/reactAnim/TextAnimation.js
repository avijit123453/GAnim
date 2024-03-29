// import React, {Component, useRef, useState} from 'react';
// import {StyleSheet, View, Animated, Button} from 'react-native';

// export default function RNAnimations() {
//   const [isAnim, setIsAnim] = useState(false);
//   const marginTop = useRef(new Animated.Value(20));

//   const animate = () => {
//     Animated.timing(marginTop.current, {
//       toValue: isAnim ? 20 : 200,
//       duration: 500,
//       useNativeDriver: false,
//     }).start();
//     setIsAnim(!isAnim);
//   };

//   return (
//     <View style={styles.container}>
//       <Button title="Animate Box" onPress={animate} />
//       <Animated.View style={[styles.box, {marginTop: marginTop.current}]} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 10,
//     paddingTop: 50,
//   },
//   box: {
//     width: 150,
//     height: 150,
//     backgroundColor: 'red',
//   },
// });



// ***********************************************************************************

// import React, { Component } from 'react';
// import {
//   StyleSheet,
//   View,
//   Animated
// } from 'react-native';

// export default class RNAnimations extends Component {
//   componentDidMount() {
//     this.animate();
//   }
//   AnimatedValue1 = new Animated.Value(-30);
//   AnimatedValue2 = new Animated.Value(-30);
//   AnimatedValue3 = new Animated.Value(-30);
//   animate = () => {
//     const createAnimation = (value) => {
//       return Animated.timing(
//         value, {
//           toValue: 290,
//           duration: 500
//         })
//     }
//     Animated.sequence([
//       createAnimation(this.AnimatedValue1),
//       createAnimation(this.AnimatedValue2),
//       createAnimation(this.AnimatedValue3)
//     ]).start()
//   }
//   render() {
//     return (
//       <View style={styles.container}>
//         <Animated.Text style={[styles.text,
//                               { marginTop: this.AnimatedValue1}]}>
//           1
//         </Animated.Text>
//         <Animated.Text style={[styles.text,
//                               { marginTop: this.AnimatedValue2}]}>

//           2
//         </Animated.Text>
//         <Animated.Text style={[styles.text,
//                               { marginTop: this.AnimatedValue3}]}>
//           3
//         </Animated.Text>
//       </View>
//     );
//   }
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     flexDirection: 'row',
//   },
//   text: {
//     marginHorizontal: 20,
//     fontSize: 26
//   }
// });

// import React, {Component} from 'react';
// import {
//   Easing,
//   StyleSheet,
//   View,
//   Animated,
//   Text,
//   TouchableHighlight,
// } from 'react-native';

// export default class RNAnimations extends Component {
//   animatedTitle = new Animated.Value(-200);
//   animatedSubtitle = new Animated.Value(600);
//   animatedButton = new Animated.Value(800);

//   componentDidMount() {
//     this.animate();
//   }
//   animate = () => {
//     Animated.parallel([
//       Animated.timing(this.animatedTitle, {
//         toValue: 200,
//         duration: 800,
//         useNativeDriver: true
//       }),
//       Animated.timing(this.animatedSubtitle, {
//         toValue: 0,
//         duration: 1400,
//         delay: 800,
//         useNativeDriver: true
//       }),
//       Animated.timing(this.animatedButton, {
//         toValue: 0,
//         duration: 1000,
//         delay: 2200,
//         useNativeDriver: true
//       }),
//     ]).start();
//   };
//   render() {
//     return (
//       <View style={styles.container}>
//         <Animated.Text style={[styles.title, {marginTop: this.animatedTitle}]}>
//           Welcome
//         </Animated.Text>
//         <Animated.Text
//           style={[styles.subTitle, {marginLeft: this.animatedSubtitle}]}>
//           Thanks for visiting our app!
//         </Animated.Text>
//         <Animated.View style={{marginTop: this.animatedButton}}>
//           <TouchableHighlight style={styles.button}>
//             <Text>Get Started</Text>
//           </TouchableHighlight>
//         </Animated.View>
//       </View>
//     );
//   }
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   title: {
//     textAlign: 'center',
//     fontSize: 20,
//     marginBottom: 12,
//   },
//   subTitle: {
//     width: '100%',
//     textAlign: 'center',
//     fontSize: 18,
//     opacity: 0.8,
//   },
//   button: {
//     marginTop: 25,
//     backgroundColor: '#ddd',
//     height: 55,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginHorizontal: 10,
//   },
// });
