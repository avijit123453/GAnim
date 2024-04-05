import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
} from 'react-native';
import {Calendar} from 'react-native-big-calendar';
import moment from 'moment';
import Header from './Header';
import normalize from './normalize';
import _ from 'lodash';

export default function CalenderTimeline() {
  const [mode, setMode] = useState('day');

  const events = [
    {
      title: 'Event 1',
      start: new Date(2024, 3, 2, 10, 0),
      end: new Date(2024, 3, 2, 12, 0),
    },
    {
      title: 'Event 1',
      start: new Date(2024, 3, 3, 13, 0),
      end: new Date(2024, 3, 3, 12, 0),
    },
    // Add more events as needed
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          height: 50,
          width: '100%',
          borderBottomColor: 'grey',
          borderBottomWidth: 0.2,
          marginBottom: 5,
          flexDirection: 'row',
          justifyContent: 'space-evenly',
        }}>
        {['day', '3days', 'week', 'month'].map((item, index) => (
          <TouchableOpacity
            onPress={() => setMode(item)}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
            }}>
            <Text
              style={{
                textTransform: 'capitalize',
                color: item == mode ? 'black' : 'grey',
              }}>
              {index == 1 ? '3 Days' : item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Calendar
        height={600}
        mode={mode}
        events={events}
        ampm={true}
        renderHeader={Header}
        onPressCell={date => {
          console.log('*** ', moment(date).format('DD-MM-YYYY hh:mm'));
        }}
        
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  sc: {
    height: normalize(38),
    width: '92%',
    alignSelf: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    top: normalize(92),
    borderRadius: normalize(8),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(12),
  },
  si: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',
    tintColor: 'grey',
  },
  sinput: {
    flex: 1,
    paddingHorizontal: normalize(10),
    fontSize: normalize(11),
    color: 'black',
  },
  txtCancel: {
    color: 'black',
    fontSize: normalize(11),
  },
  searchItem: {
    width: '92%',
    alignSelf: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    top: normalize(140),
    borderRadius: normalize(8),
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(12),
  },
  eventContainer: {
    padding: 8,
    backgroundColor: 'lightblue',
    borderRadius: 4,
    marginBottom: 4,
  },
  eventTitle: {
    fontWeight: 'bold',
  },
  eventTime: {
    fontSize: 12,
  },
});
