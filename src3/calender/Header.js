import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import normalize from './normalize';
import dayjs from 'dayjs';

const Header = props => {
  //   console.log('props -- ', props);

  function isToday(date) {
    const today = dayjs();
    return today.isSame(date, 'day');
  }

  const [dateHeader, onPressDateHeader] = useState(null);

  const _onPressHeader = React.useCallback(
    date => {
      onPressDateHeader && onPressDateHeader(date);
    },
    [onPressDateHeader],
  );

  return (
    <View
      style={{
        borderBottomWidth: 1,
        borderColor: '#EBEBEB',
        flexDirection: 'row',
        paddingBottom: normalize(3),
      }}>
      {!props?.hideHours && (
        <View
          style={{
            zIndex: 10,
            borderColor: 'red',
            width: normalize(40),
          }}
        />
      )}
      {props?.dateRange.map(date => {
        const shouldHighlight = props.activeDate
          ? date.isSame(props.activeDate, 'date')
          : isToday(date);

        return (
          <TouchableOpacity
            style={{
              flex: 1,
              paddingTop: 2,
            }}
            onPress={() => _onPressHeader(date.toDate())}
            disabled={true}
            key={date.toString()}>
            <View
              style={{
                height: normalize(40),
                width: normalize(38),
                alignItems: 'center',
                paddingBottom: 3,
              }}>
              <View
                style={{
                  height: '100%',
                  width: '100%',
                  alignItems: 'center',
                  backgroundColor: shouldHighlight
                    ? 'rgba(213, 84, 61,0.1)'
                    : 'transparent',
                  borderRadius: 6,
                }}>
                <Text
                  style={{
                    fontSize: normalize(15),
                    textTransform: 'uppercase',
                    color: shouldHighlight ? 'rgb(213, 84, 61)' : '#000',
                    fontWeight: '500',
                    marginTop: 5,
                  }}>
                  {date.format('DD')}
                </Text>

                <Text
                  style={{
                    fontSize: normalize(9),
                    color: shouldHighlight ? 'rgb(213, 84, 61)' : '#000',
                    fontWeight: '400',
                    textTransform: 'uppercase',
                  }}>
                  {date.format('ddd')}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Header;
