import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import {Dot, Page} from './slide';
// import {screenDiagonal} from '../Utils/helperFunction';

/**calculate diagonal of the screen of device */
const dgl = 0.6 // screenDiagonal();
// CommonStyle
// const PAGE_HEIGHT = Dimensions.get('screen').height;
// const PAGE_WIDTH = Dimensions.get('screen').width

const PAGE_WIDTH = Dimensions.get('window').width;
const PAGE_HEIGHT = Dimensions.get('window').height;

const OnBoarding = props => {
  const WORDS = [
    {head: 'if you see this', des: 'your code is working..'},
    {head: 'Jump in', des: 'create and customize '},
    {head: 'finally', des: 'you have a working code'},
  ];
  const translateX = useSharedValue(0);
  /** handle Translation on scroll event  */
  const scrollHandler = useAnimatedScrollHandler(event => {
    translateX.value = event.contentOffset.x;
  });

  const Skipable = () => {
    return (
      <View
        style={{
          flex: 1,
          position: 'absolute',
          bottom: 25,
          alignSelf: 'flex-end',
          paddingRight: dgl * 0.02,
        }}>
        <Text
          onPress={() => {
            props.navigation.push('Login');
          }}
          style={{
            width: 50,
            height: 30,
            backgroundColor: 'grey',
            color: 'white',
            fontSize: 12,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
          Skip
        </Text>
      </View>
    );
  };
  return (
    <>
      <Animated.FlatList
        data={WORDS}
        onScroll={scrollHandler}
        initialScrollIndex={0}
        snapToInterval={PAGE_WIDTH}
        decelerationRate="fast"
        scrollEventThrottle={16}
        horizontal
        style={style.container2}
        pagingEnabled={true}
        bounces={true}
        bouncesZoom={true}
        initialNumToRender={1}
        keyExtractor={(item, index) => item.key}
        renderItem={({index, item}) => {
          return (
            <Page
              key={index.toString()}
              index={index}
              title={item}
              translateX={translateX}
            />
          );
        }}></Animated.FlatList>
      <Dot data={WORDS} translateX={translateX} color={'blue'} />
      <Skipable />
    </>
  );
};
const style = StyleSheet.create({
  pageContainer: {
    height: PAGE_HEIGHT,
    width: PAGE_WIDTH,
    justifyContent: 'center',
  },
  container2: {flex: 1, backgroundColor: 'grey'},
  text: {
    fontSize: 30,
    color: 'rgba(0,0,250,1)',
    fontWeight: '700',
    textAlign: 'center',
  },
});

export default OnBoarding;
