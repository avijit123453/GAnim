import { View, Text } from 'react-native'
import React from 'react'

const ContentDetails = ({ item }) => {
    return (
        <>
            <Text style={{
                textAlign: 'center',
                fontWeight: '800',
                fontSize: 16,
                textTransform: 'uppercase',
                color: 'black'
            }}>Title</Text>
            <Text style={{
                fontSize: 12,
                color: 'black',
                opacity: 0.4
            }}>Description</Text>
            <View style={{
                flexDirection: 'row',
                marginTop: 20
            }}>
                <Text style={{
                    fontSize: 42,
                    letterSpacing: 3,
                    fontWeight: '900',
                    marginRight: 8,
                    color: 'black'
                }}>Note</Text>
                <Text style={{
                    fontSize: 16,
                    fontWeight: '800',
                    alignSelf: 'flex-end',
                    lineHeight: 36,
                    color: 'black'
                }}>Note 2</Text>
            </View>
        </>
    )
}

export default ContentDetails