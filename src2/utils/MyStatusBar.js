
import React from 'react';
import { StatusBar, Platform, StyleSheet, SafeAreaView } from 'react-native';
import PropTypes from 'prop-types';
import normalise from '../utils/normalize';
const STATUSBAR_HEIGHT = StatusBar.currentHeight;

const MyStatusBar = ({ backgroundColor, barStyle, ...props }) => (
  <SafeAreaView style={[styles.statusBar, { backgroundColor }]}>
    <StatusBar
      translucent={false}
      backgroundColor={backgroundColor}
      barStyle={barStyle}
      hidden={false} />
    {/* </SafeAreaView> */}
  </SafeAreaView>
);

export default MyStatusBar;
MyStatusBar.PropTypes = {
  backgroundColor: PropTypes.string,
  barStyle: PropTypes.string,
  height: PropTypes.number,
};

MyStatusBar.defaultProps = {
  backgroundColor: 'white',
  barStyle: "dark-content",
};

const styles = StyleSheet.create({
  statusBar: {
    height: Platform.OS === "android" ? normalise(parseInt(STATUSBAR_HEIGHT)) : STATUSBAR_HEIGHT,
  },
});