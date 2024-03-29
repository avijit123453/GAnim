import {View, Text, Animated, Image} from 'react-native';
import React, {useState} from 'react';
import {GestureHandlerRootView, Swipeable} from 'react-native-gesture-handler';

const ChatItem = ({updateRowRef, setReplyOnSwipeOpen, ...props}) => {
  function Message({index, item}) {
    const isUser = item?.sender == 'Alice';

    return (
      <View
        style={{
          maxWidth: 280,
          backgroundColor: isUser
            ? 'rgba(121, 178, 243,0.3)'
            : 'rgba(116, 208, 103,0.3)',
          alignSelf: isUser ? 'flex-start' : 'flex-end',
          marginVertical: 8,
          borderTopLeftRadius: 20,
          borderBottomLeftRadius: !isUser ? 20 : 0,
          borderTopRightRadius: 20,
          borderBottomRightRadius: isUser ? 20 : 0,
          paddingHorizontal: item?.reply ? 2 : 15,
          paddingTop: item?.reply ? 2 : 8,
          paddingBottom: 8,
          marginHorizontal: 8,
        }}>
        {item?.reply && (
          <View
            style={{
              maxWidth: 280,
              borderRadius: 12,
              marginHorizontal: 6,
              marginVertical: 8,
              borderLeftColor:
                item?.reply?.sender == 'Alice' ? '#2196F3' : 'green',
              backgroundColor: 'rgba(0,0,0,0.06)',
              borderLeftWidth: 3,
              paddingHorizontal: 15,
              paddingVertical: 8,
            }}>
            <Text
              style={{
                fontSize: 14,
                color: 'black',
              }}>
              {item?.reply?.message}
            </Text>
          </View>
        )}
        <Text
          style={{
            marginHorizontal: item?.reply ? 15 : 0,
            fontSize: 14,
            color: 'black',
          }}>
          {item?.message}
        </Text>

        <Image
          source={require('../../images/frame21.png')}
          style={{
            height: 18,
            width: 18,
            resizeMode: 'contain',
            position: 'absolute',
            alignSelf: !isUser ? 'flex-end' : 'flex-start',
            transform: [{scaleX: !isUser ? 1 : -1}, {rotate: '10deg'}],
            bottom: -7,
            tintColor: isUser
              ? 'rgba(121, 178, 243,0.3)'
              : 'rgba(116, 208, 103,0.3)',
            right: isUser ? undefined : -13,
            left: isUser ? -13 : undefined,
          }}
        />
      </View>
    );
  }

  const isNextMyMessage = true;

  const renderRightAction = progressAnimatedValue => {
    // Animated.AnimatedInterpolation
    const size = progressAnimatedValue.interpolate({
      inputRange: [0, 1, 100],
      outputRange: [0, 1, 1],
    });

    const trans = progressAnimatedValue.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [0, -12, -20],
    });

    return (
      <Animated.View
        style={[
          {
            width: 40,
          },
          {transform: [{scale: size}, {translateX: trans}]},
          isNextMyMessage
            ? {
                marginBottom: 2,
                marginLeft: 16,
              }
            : {
                marginBottom: 10,
              },
        ]}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            style={{
              width: 26,
              height: 26,
              tintColor: 'red',
            }}
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/128/11618/11618177.png',
            }}
          />
        </View>
      </Animated.View>
    );
  };

  const onSwipeOpenAction = () => {
    if (props.item) {
      setReplyOnSwipeOpen({...props.item});
    }
  };

  const renderLeftAction = progressAnimatedValue => {
    // Animated.AnimatedInterpolation
    const size = progressAnimatedValue.interpolate({
      inputRange: [0, 1, 100],
      outputRange: [0, 1, 1],
    });

    const trans = progressAnimatedValue.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [0, -12, -20],
    });

    const rotate = progressAnimatedValue.interpolate({
      inputRange: [0, 1, 150],
      outputRange: ['0deg', '180deg', '0deg'],
    });

    return (
      <Animated.View
        style={[
          {
            width: 40,
          },
          {
            transform: [
              {scale: size},
              {translateX: trans},
              {
                rotateY: rotate,
              },
            ],
          },
          isNextMyMessage
            ? {
                marginBottom: 2,
                marginLeft: 16,
              }
            : {
                marginBottom: 10,
              },
        ]}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            style={{
              width: 20,
              height: 20,
              tintColor: 'black',
            }}
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/128/6996/6996004.png',
            }}
          />
        </View>
      </Animated.View>
    );
  };

  return (
    <GestureHandlerRootView>
      <Swipeable
        ref={updateRowRef}
        friction={2}
        // rightThreshold={40}
        leftThreshold={40}
        // renderRightActions={renderRightAction}
        renderLeftActions={renderLeftAction}
        onSwipeableOpen={onSwipeOpenAction}>
        <Message {...props} />
      </Swipeable>
    </GestureHandlerRootView>
  );
};

export default ChatItem;
