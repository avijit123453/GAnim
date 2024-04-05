import { View, Text, ActivityIndicator, Dimensions, FlatList, Image, Animated } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import axios from 'axios';
import ContentDetails from './ContentDetails';
import { Directions, FlingGestureHandler, GestureHandlerRootView, State } from 'react-native-gesture-handler';
const { width, height } = Dimensions.get('screen');

const IMAGE_WIDTH = width * 0.65;
const IMAGE_HEIGHT = IMAGE_WIDTH * 0.7;
const SPACING = 20;

const ListViews = () => {

    const [data, setData] = useState([])

    async function getList() {
        try {
            const response = await axios.get('https://api.unsplash.com/photos/?client_id=-Vk4-4HkmFbviX6-hee7O51EbLojzddFpFvlaKmgVUc');

            if (response?.status == 200) {
                setData(pre => ({
                    ...pre,
                    loading: false,
                    list: response.data
                }));
            } else {
                setData(pre => ({
                    ...pre,
                    loading: false,
                    list: []
                }));
            }
        } catch (error) {
            setData(pre => ({
                ...pre,
                loading: false,
                list: []
            }))
        }
    }

    useEffect(() => {
        getList();
    }, [])

    const [index, setIndex] = useState(0);
    const ref = useRef();
    const scrollx = useRef(new Animated.Value(0)).current;
    const progress = Animated.modulo(Animated.divide(scrollx, width), width)

    function next(indexValue) {
        console.log('TTTTTT', indexValue);
        // const nextSlideIndex = indexValue;
        // if (nextSlideIndex != data.list.length) {
        //     const offset = nextSlideIndex * width;
        //     ref?.current.scrollToOffset({ offset });
        //     setIndex(indexValue);
        // }
        if (index === data.list.length - 1) {
            return;
        }
        setActiveSlide(indexValue)
    }

    const setActiveIndex = useCallback(newIndex => {
        ref?.current.scrollToOffset({
            offset: (newIndex) * width,
            animated: true
        })
    })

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

        return (
            <Animated.View style={{
                width,
                paddingVertical: SPACING,
                opacity,
                transform: [{ translateY }],
                // backgroundColor: 'white'
            }}>
                <Image
                    source={{ uri: item?.urls.full }}
                    style={{
                        width: IMAGE_WIDTH,
                        height: IMAGE_HEIGHT,
                        alignSelf: 'center',
                        // right: 28
                    }}
                />
            </Animated.View>
        )
    }

    return (
        <GestureHandlerRootView style={{
            flex: 1,
            backgroundColor: 'white'
        }}>
            <FlingGestureHandler
                key="left"
                direction={Directions.LEFT}
                onHandlerStateChange={ev => {
                    if (ev.nativeEvent.state === State.END) {
                        if (index === data.length - 1) {
                            return;
                        }
                        setActiveIndex(index + 1);
                    }
                }}>
                <FlingGestureHandler
                    key="right"
                    direction={Directions.RIGHT}
                    onHandlerStateChange={ev => {
                        if (ev.nativeEvent.state === State.END) {
                            if (index === 0) {
                                return;
                            }
                            setActiveIndex(index - 1);
                        }
                    }}>

                    <View style={{ flex: 1, backgroundColor: 'white' }}>
                        <SafeAreaView style={{ marginTop: SPACING * 4 }}>
                            <View style={{ height: IMAGE_HEIGHT * 2.1 }}>
                                {data.list &&
                                    <>
                                        <Animated.FlatList
                                            ref={ref}
                                            data={data.list}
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
                                                height: IMAGE_HEIGHT + SPACING * 2
                                            }}
                                            onMomentumScrollEnd={pre => {
                                                setIndex(Math.floor(pre.nativeEvent.contentOffset.x / width))
                                            }}
                                            style={{
                                                flexGrow: 0,
                                                zIndex: 9999
                                            }}
                                        />
                                        <View style={{
                                            width: IMAGE_WIDTH,
                                            alignItems: 'center',
                                            paddingHorizontal: SPACING * 2,
                                            zIndex: 99,
                                            alignSelf: 'center',
                                        }}>
                                            {data.list.map((item, i) => {
                                                const inputRange = [
                                                    (i - 0.2) * width,
                                                    i * width,
                                                    (i + 0.2) * width,
                                                ]

                                                const opacity = scrollx.interpolate({
                                                    inputRange,
                                                    outputRange: [0, 1, 0]
                                                })

                                                const rotateY = scrollx.interpolate({
                                                    inputRange,
                                                    outputRange: ['90deg', '0deg', '90deg']
                                                })

                                                return (
                                                    <Animated.View
                                                        key={i}
                                                        style={{
                                                            width: IMAGE_WIDTH,
                                                            paddingVertical: SPACING,
                                                            opacity,
                                                            backgroundColor: 'white',
                                                            position: 'absolute',
                                                            transform: [{ rotateY }, {
                                                                perspective: IMAGE_WIDTH + 2
                                                            }],
                                                            paddingHorizontal: 20
                                                        }}>
                                                        <ContentDetails item={item} />
                                                    </Animated.View>
                                                )
                                            })}
                                        </View>
                                        <Animated.View
                                            style={{
                                                width: IMAGE_WIDTH + SPACING * 2,
                                                position: 'absolute',
                                                backgroundColor: '#fff',
                                                zIndex: -1,
                                                top: SPACING * 2,
                                                left: SPACING,
                                                bottom: 0,
                                                shadowColor: 'grey',
                                                shadowOffset: {
                                                    width: 0,
                                                    height: 0,
                                                },
                                                elevation: 14,
                                                shadowRadius: 24,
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

                                        {/* <Animated.View
                                style={{
                                    width: IMAGE_WIDTH + SPACING * 2,
                                    position: 'absolute',
                                    backgroundColor: '#fff',
                                    zIndex: -1,
                                    top: SPACING * 2,
                                    left: SPACING,
                                    bottom: 0,
                                    shadowColor: 'grey',
                                    shadowOffset: {
                                        width: 0,
                                        height: 0,
                                    },
                                    elevation: 14,
                                    shadowRadius: 24,
                                    shadowOpacity: 0.2,
                                    // backfaceVisibility: true,
                                    transform: [{
                                        perspective: IMAGE_WIDTH * 4
                                    }, {
                                        rotateY: progress.interpolate({
                                            inputRange: [0, 0.5, 1],
                                            outputRange: ['180deg', '90deg', '0deg']
                                        })
                                    }]
                                }}
                            /> */}
                                    </>


                                }

                            </View>
                        </SafeAreaView>

                    </View>

                </FlingGestureHandler>
            </FlingGestureHandler>
        </GestureHandlerRootView>
    )
}

export default ListViews;

/*
<SafeAreaView style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'black'
        }}>
            {data.loading ? <ActivityIndicator size={'small'} color={'white'} /> : null}

        </SafeAreaView>
*/