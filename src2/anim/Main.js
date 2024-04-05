import { View, Text, ActivityIndicator, Dimensions, FlatList, Image, Animated, Platform } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import axios from 'axios';
import ContentDetails from './ContentDetails';
import { Directions, FlingGestureHandler, GestureHandlerRootView, State } from 'react-native-gesture-handler';
const { width, height } = Dimensions.get('screen');

const IMAGE_WIDTH = width * 0.65;
const IMAGE_HEIGHT = IMAGE_WIDTH * 0.7;
const SPACING = 20;

const DATA = [
    {
        "userId": 1,
        "id": 1,
        'url': 'https://cdn.pixabay.com/photo/2016/12/13/00/13/rabbit-1903016_960_720.jpg',
        "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
    },
    {
        "userId": 1,
        "id": 2,
        'url': 'https://cdn.pixabay.com/photo/2014/11/23/10/49/rabbit-542554_960_720.jpg',
        "title": "qui est esse",
        "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
    },
    {
        "userId": 1,
        "id": 3,
        'url': 'https://cdn.pixabay.com/photo/2023/04/24/17/48/bird-7948712_960_720.jpg',
        "title": "ea molestias quasi exercitationem repellat qui ipsa sit aut",
        "body": "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
    },
    {
        "userId": 1,
        "id": 4,
        'url': 'https://cdn.pixabay.com/photo/2023/03/27/18/06/bird-7881393_960_720.jpg',
        "title": "eum et est occaecati",
        "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
    },
    {
        "userId": 1,
        "id": 5,
        'url': 'https://cdn.pixabay.com/photo/2023/04/24/17/42/bird-7948699_960_720.jpg',
        "title": "nesciunt quas odio",
        "body": "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque"
    },
    {
        "userId": 1,
        "id": 6,
        'url': 'https://cdn.pixabay.com/photo/2023/04/28/05/43/polar-bear-7955893_960_720.jpg',
        "title": "dolorem eum magni eos aperiam quia",
        "body": "ut aspernatur corporis harum nihil quis provident sequi\nmollitia nobis aliquid molestiae\nperspiciatis et ea nemo ab reprehenderit accusantium quas\nvoluptate dolores velit et doloremque molestiae"
    },
    {
        "userId": 1,
        "id": 7,
        'url': 'https://cdn.pixabay.com/photo/2023/04/28/14/31/anemone-ranunculoides-7956776_960_720.jpg',
        "title": "magnam facilis autem",
        "body": "dolore placeat quibusdam ea quo vitae\nmagni quis enim qui quis quo nemo aut saepe\nquidem repellat excepturi ut quia\nsunt ut sequi eos ea sed quas"
    },
    {
        "userId": 1,
        "id": 8,
        'url': 'https://cdn.pixabay.com/photo/2023/04/27/14/27/butterfly-7954767_960_720.jpg',
        "title": "dolorem dolore est ipsam",
        "body": "dignissimos aperiam dolorem qui eum\nfacilis quibusdam animi sint suscipit qui sint possimus cum\nquaerat magni maiores excepturi\nipsam ut commodi dolor voluptatum modi aut vitae"
    }]

const Main = () => {
    const [index, setIndex] = useState(0);
    const ref = useRef();
    const scrollx = useRef(new Animated.Value(0)).current;
    const progress = Animated.modulo(Animated.divide(scrollx, width), width);

    function renderItem({ item, index }) {

        const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
        ]

        const opacity = scrollx.interpolate({
            inputRange,
            outputRange: [0, 1, 0]
        })

        const translateY = scrollx.interpolate({
            inputRange,
            outputRange: [50, 0, 20]
        })

        const translateX = scrollx.interpolate({
            inputRange,
            outputRange: [600, 0, 600]
        })

        return (
            <Animated.View style={{
                width,
                paddingVertical: SPACING,
                opacity,
                transform: [{ translateY }],
                // backgroundColor: 'black',
                height: IMAGE_HEIGHT / 5 * 6,
                // borderColor: 'grey',
                // borderWidth: 3
            }}>
                <Image
                    source={{ uri: item?.url }}
                    style={{
                        width: IMAGE_WIDTH,
                        height: IMAGE_HEIGHT,
                        alignSelf: 'center',
                    }}
                />

                <Animated.View
                    style={{
                        width: 50,
                        height: 50,
                        borderRadius: 50,
                        position: 'absolute',
                        backgroundColor: '#fff',
                        left: '20%',
                        bottom: 0,
                        opacity,
                        transform: [{ translateX }],
                        shadowColor: 'grey',
                        shadowOffset: {
                            width: 0,
                            height: 0,
                        },
                        elevation: 14,
                        shadowRadius: 24,
                        shadowOpacity: 0.2,
                        padding: 3
                    }}
                >
                    <Image
                        source={{ uri: item?.url }}
                        style={{
                            width: '100%',
                            height: '100%',
                            alignSelf: 'center',
                            borderRadius: 80
                        }}
                    />
                </Animated.View>
            </Animated.View>
        )
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <SafeAreaView
            // style={{ marginTop: SPACING * 4 }}
            >
                <>
                    <Animated.FlatList
                        ref={ref}
                        data={DATA}
                        keyExtractor={(item, index) => index.toString()}
                        pagingEnabled
                        horizontal
                        bounces={false}
                        showsHorizontalScrollIndicator={false}
                        renderItem={renderItem}
                        onScroll={Animated.event(
                            [{ nativeEvent: { contentOffset: { x: scrollx } } }],
                            { useNativeDriver: true }
                        )}
                        contentContainerStyle={{
                            height: height,
                            paddingVertical: SPACING * 7
                        }}
                        onMomentumScrollEnd={pre => {
                            setIndex(Math.floor(pre.nativeEvent.contentOffset.x / width))
                        }}
                        style={{
                            flexGrow: 0,
                            zIndex: 9999
                        }}
                    />

                    <Animated.View
                        style={{
                            width: IMAGE_WIDTH,
                            height: IMAGE_HEIGHT,
                            position: 'absolute',
                            backgroundColor: '#fff',
                            // zIndex: -1,
                            top: SPACING * 7,
                            left: SPACING * 2.5,
                            // bottom: 0,
                            shadowColor: 'rgba(0,0,0,0.2',
                            shadowOffset: {
                                width: 0,
                                height: 0,
                            },
                            elevation: 14,
                            shadowRadius: 18,
                            shadowOpacity: 0.2,
                            // backfaceVisibility: true,
                            transform: [{
                                perspective: IMAGE_WIDTH * 4
                            }, {
                                rotateY: progress.interpolate({
                                    inputRange: [0, 0.5, 1],
                                    outputRange: ['0deg', '90deg', '180deg']
                                })
                            }]
                        }}
                    />
                </>
            </SafeAreaView>
        </View>
    )
}

export default Main