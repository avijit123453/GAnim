import {View, Text, SafeAreaView} from 'react-native';
import React from 'react';
import AnimCircle from './components/CircleAnim';
import normalize from './utils/normalize';

const Test = () => {
  return (
    <SafeAreaView
      style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <View
        style={{
          width: '90%',
          height: normalize(130),
          backgroundColor: 'rgba(41,52,56,1)',
          justifyContent: 'center',
          borderRadius: 20,
        }}>
        <View
          style={{
            height: normalize(102),
            width: normalize(120),
          }}>
          <AnimCircle
            height={normalize(34)}
            width={normalize(34)}
            percentage={0.2}
          />
          {/*
              +1 --> 0%
              0.9 --> 10%
              0.8 --> 20%
              0.7 --> 30%
              0.6 --> 40%
              0.5 --> 50%
              0.4 --> 60%
              0.3 --> 70%
              0.2 --> 80%
              0.1 --> 90%
              0 --> 100%

              //-->
              percentage={parseFloat(
                `0.${
                  INPUT_STAUS.length == 0 ? '8' : '' + (8 - INPUT_STAUS.length)
                }`,
              )}
          */}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Test;
