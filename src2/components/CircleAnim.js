import React from 'react';
import {Svg, Circle} from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import GradientPath from 'react-native-svg-path-gradient';
import normalize from '../utils/normalize';
import {Text, View,Keyboard} from 'react-native';

const Anim = Animated.createAnimatedComponent(Circle);

const AnimCircle = ({height, width, percentage}) => {
  const Circle_Length = 622;
  const Radius = 99;
  const progressCircle = useSharedValue(1);
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: Circle_Length * progressCircle.value,
  }));

  React.useEffect(() => {
    progressCircle.value = withTiming(percentage, {duration: 2000});
  }, [percentage]);

  let rx = 100;
  let cx = 145;
  let ry = 100;
  let cy = 125;

  let per = percentage.toString().length == 3 ? percentage.toString() : '';

  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text
        style={{
          position: 'absolute',
          color: 'white',
          fontWeight: '600',
          fontSize: normalize(16),
        }}>
        {percentage !== 0 && percentage !== +1
          ? `${10 - parseInt(per.slice(2, 3))}0%`
          : percentage == +1
          ? '0%'
          : '100%'}
      </Text>
      <Svg
        height={height * 3}
        width={width * 3}
        viewBox="-2 -2 295 256"
        style={{
          transform: [{rotate: '90deg'}, {scaleX: -1}, {scaleY: -1}],
          alignSelf: 'center',
        }}>
        <GradientPath
          d={`M${cx - rx},${cy}a${rx},${ry} 0 1,0 ${
            rx * 2
          },0a${rx},${ry} 0 1,0 -${rx * 2},0 Z`}
          colors={[
            'rgba(44,59,60,1)',
            'rgba(44,59,60,1)',
            'rgba(68,107,94,1)',
            'rgba(68,107,94,1)',
            'rgba(68,107,94,1)',
            'rgba(44,59,60,1)',
          ]}
          strokeWidth={54}
          roundedCorners
        />
        <Anim
          cx={width + 103}
          cy={height + 83}
          r={Radius}
          stroke={'rgba(129,212,175,1)'}
          strokeWidth={55}
          fill="transparent"
          strokeDasharray={Circle_Length}
          animatedProps={animatedProps}
        />
      </Svg>
    </View>
  );
};

export default AnimCircle;
