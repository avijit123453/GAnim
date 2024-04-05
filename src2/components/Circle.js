import React from 'react';
import {Svg, Circle} from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {Colors} from '../themes/Themes';

const Anim = Animated.createAnimatedComponent(Circle);

const AnimatedCircle = ({height, width, percentage}) => {
  const Circle_Length = 238;
  const Radius = height - 4;
  const progressCircle = useSharedValue(1);
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: Circle_Length * progressCircle.value,
  }));

  React.useEffect(() => {
    progressCircle.value = withTiming(percentage, {duration: 2000});
  }, [percentage]);

  return (
    <Svg>
      <Circle
        cx={width}
        cy={height}
        r={Radius}
        stroke={Colors.nav}
        fill="#fff"
        strokeWidth={3}
      />
      <Circle
        cx={width}
        cy={height}
        r={Radius}
        stroke={Colors.nav}
        strokeWidth={4}
        fill="transparent"
        strokeDasharray={Circle_Length}
        strokeLinecap="round"
      />

      <Anim
        cx={width}
        cy={height}
        r={Radius}
        stroke={Colors.blue}
        strokeWidth={4}
        fill="transparent"
        strokeDasharray={Circle_Length}
        animatedProps={animatedProps}
        strokeLinecap="round"
      />
    </Svg>
  );
};

export default AnimatedCircle;
