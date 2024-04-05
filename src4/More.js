import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
  Platform,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
  FlatList,
  Dimensions,
} from 'react-native';
import { Fonts, Colors, Icons, Sizes, css, M_Icons } from '../themes/Themes';
import normalize from '../utils/helpers/normalize';
import { Images } from '../themes/Themes';
import Separator from '../components/Separator';
import Icons_Manish from '../themes/Icons_Manish';
import Footer from '../components/Footer';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { logoutRequest } from '../redux/reducer/AuthReducer';
import { getProfileDetailsReq, subscribedAppReq } from '../redux/reducer/ProfileReducer';
import constants from '../utils/helpers/constants';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import * as RNIap from 'react-native-iap';
import Modal from 'react-native-modal';
import moment from 'moment';
import CustomButton from '../components/CustomButton';
import CustomNoButton from '../components/CustomNoButton';

let status = ''
const More = props => {
  const isFocus = useIsFocused()
  const dispatch = useDispatch()
  const [ispaid, setIspaid] = useState(undefined)
  const [offerToken, setOfferToken] = useState(undefined)
  const [offerTokenYear, setOfferTokenYear] = useState(undefined)
  const ProfileReducer = useSelector(state => state.ProfileReducer);
  let isSubscribe = ProfileReducer?.getProfileDetailsRes.data?.isSubscribe
  const [isModalVisible, setModalVisible] = useState(false);
  const [yearSubDetails, setYearSubDetails] = useState([]);
  const [monthSubDetails, setMonthSubDetails] = useState([]);
  const [isApicall, setIsApicall] = useState(false);



  const [orientation, setOrientation] = useState("PORTRAIT");
  const [feature, setFeature] = useState([
    {
      id: 1,
      features: 'No ads displayed',
      freeFeatures: '',
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },
    {
      id: 2,
      features: 'Create player groups',
      freeFeatures: '',
      subscribes: 'TRUE',
      iocn: Icons.greenCheck

    },
    {
      id: 3,
      features: 'View leaderboard groups',
      freeFeatures: '',
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },
    {
      id: 4,
      features: 'Exclusive access to new features',
      freeFeatures: '',
      subscribes: 'TRUE',
      iocn: Icons.greenCheck,
      iocn: Icons.greenCheck
    },
    {
      id: 5,
      features: 'Create unlimited sessions',
      freeFeatures: Icons.greenCheck,
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },
    {
      id: 6,
      features: 'View session history',
      freeFeatures: Icons.greenCheck,
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },
    {
      id: 7,
      features: 'Create your own players list',
      freeFeatures: Icons.greenCheck,
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },
    {
      id: 8,
      features: 'Search and view all public locations',
      freeFeatures: Icons.greenCheck,
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },
    {
      id: 9,
      features: 'Add new public locations',
      freeFeatures: Icons.greenCheck,
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },
    {
      id: 10,
      features: 'View your personal stats',
      freeFeatures: Icons.greenCheck,
      subscribes: 'TRUE',
      iocn: Icons.greenCheck
    },




  ]);

  const renderDetails = ({ item, index }) => {
    return (
      <View style={{
        flex: 1, flexDirection: 'row', justifyContent: 'space-between',
        backgroundColor: item?.freeFeatures ? '#D9D2E9' : '#b6e6e6',
        marginBottom: normalize(5),
        borderRadius: normalize(5),
        paddingVertical: normalize(5)
      }}>
        <View style={{ flex: .6, padding: normalize(4) }}>
          <Text style={styles.contentText}>{item.features}</Text>
        </View>
        <View style={{ flex: .2, alignItems: 'center', justifyContent: 'center' }}>
          <Image
            source={item.freeFeatures}
            style={{
              height: normalize(15),
              width: normalize(15),
              tintColor: '#000'
            }}
          />
        </View>
        <View style={{ flex: .2, alignItems: 'center', justifyContent: 'center' }}>
          <Image
            source={item.iocn}
            style={{
              height: normalize(15),
              width: normalize(15),
              tintColor: '#000'
            }}
          />
        </View>
      </View>
    );
  };
  useFocusEffect(
    useCallback(() => {
      if (Dimensions.get('window').width < Dimensions.get('window')?.height) {
        setOrientation("PORTRAIT")
      } else {
        setOrientation("LANDSCAPE")

      }
      const subscription = Dimensions.addEventListener('change', ({ window: { width, height } }) => {
        if (width < height) {
          setOrientation("PORTRAIT")
        } else {
          setOrientation("LANDSCAPE")

        }
        return () => subscription?.remove();
      });
    })
  )

  const logoOutHndle = () => {
    GoogleSignin.signOut()
    dispatch(logoutRequest())
  }

  useEffect(() => {
    dispatch(getProfileDetailsReq())
  }, [isFocus])

  // in-app-purchase
  const [productLitst, setProductList] = useState(null);
  const [isSubOption, setSubOption] = useState(false);


  // SKUS
  const subscription = Platform.select({
    ios: ['paddletapYearlySub', 'paddletapMonthlySub'],
    android: ['paddletapp_android_sub', 'paddletapp_android_month_sub'],

  });
  let purchaseUpdateSubscription = null;
  let purchaseErrorSubscription = null;
  let purchaseUpdateSubscriptionMonth = null;
  let purchaseErrorSubscriptionMonth = null;

  // GET SUBSCRIPTIONS

  async function getMonthSubscriptionsFun() {
    let _outcome = await RNIap.initConnection().then();
    console.log('54 initialize', _outcome);
    try {

      const productDetails = await RNIap.getSubscriptions({ skus: subscription });
      console.log(productDetails, 'asasasas')
      if (Platform.OS === 'ios') {
        let _skuForUser = productDetails.find(item => {
          console.log('aaasassasas', item)
          setMonthSubDetails(item)
          return item.productId === 'paddletapMonthlySub';

        });
        setProductList(_skuForUser);
      } else {
        let _skuForUser = productDetails.find(item => {
          setOfferToken(item?.subscriptionOfferDetails[0].offerToken)
          console.log(item, 'monthsub details xxxxxxx')
          setMonthSubDetails(item)
          return item.productId === 'paddletapp_android_month_sub';
        });
        setProductList(_skuForUser);
      }

    } catch (error) {
      console.log("Products error: ", error)
    }


  }
  async function getSubscriptionsFun() {
    let _outcome = await RNIap.initConnection().then();
    console.log('54 initialize', _outcome);
    try {

      const productDetails = await RNIap.getSubscriptions({ skus: subscription });
      console.log(productDetails?.subscriptionOfferDetails, 'asasasas')
      if (Platform.OS === 'ios') {
        let _skuForUser = productDetails.find(item => {
          setYearSubDetails(item)
          return item.productId === 'paddletapYearlySub';
        });
        setProductList(_skuForUser);
      } else {
        let _skuForUser = productDetails.find(item => {
          setOfferTokenYear(item?.subscriptionOfferDetails[0].offerToken)
          console.log(item, 'yearSub details xxxxxxx')
          setYearSubDetails(item)
          return item.productId === 'paddletapp_android_sub';
        });
        setProductList(_skuForUser);
      }

    } catch (error) {
      console.log("Products error: ", error)
    }


  }

  // SUBMIT
  async function submitYear() {
    // setisVisible(true);
    console.log('calling')
    let subName;
    if (Platform.OS === 'android') {
      subName = 'paddletapp_android_sub';
    } else {
      subName = 'paddletapYearlySub';
    }

    requestSubscriptionFromUserYearly(subName);
  }
  // SUBMIT
  async function submiMonth() {
    // setisVisible(true);
    console.log('calling')
    let subName;
    if (Platform.OS === 'android') {
      subName = 'paddletapp_android_month_sub';
    } else {
      subName = 'paddletapMonthlySub';
    }

    requestSubscriptionFromUser(subName);
  }


  useEffect(() => {
    getSubscriptionsFun();
    purchaseUpdateSubscription = RNIap.purchaseUpdatedListener(purchase => {
      // setisVisible(false);
      console.log('158 PURCHASE DONE SUCCESSFULLY >>>>>>>: ', purchase);

      let obj = {
        transaction_id: purchase?.transactionId,
        transaction_date: new Date(),
        renew_date: Platform.OS == 'android' ? (purchase?.productId == 'paddletapp_android_sub' ? moment(new Date(), "DD-MM-YYYY").add(365, 'days') : moment(new Date(), "DD-MM-YYYY").add(30, 'days')) : purchase?.productId == 'paddletapYearlySub' ? moment(new Date(), "DD-MM-YYYY").add(365, 'days') : moment(new Date(), "DD-MM-YYYY").add(7, 'days'),
        product_id: purchase?.productId
      }

      isApicall == false && dispatch(subscribedAppReq(obj))
      acknowledgeSubscription(purchase);
      //  let obj = {
      //    transactionId: purchase.transactionId,
      //    transactionDate: purchase.transactionDate / 1000,
      //    productId: purchase.productId,
      //  };
      //  console.log(' 165 >>>>>>>>>.', obj);
      // dispatch(subcrIAPRequest(obj));
    });

    // ERROR LISTENER
    purchaseErrorSubscription = RNIap.purchaseErrorListener(error => {
      // setisVisible(false);
      console.log('PURCHASE ERROR: ' + JSON.stringify(error));
      if (Platform.OS == 'android') {
      } else {

      }
    });
  }, [])
  useEffect(() => {
    getMonthSubscriptionsFun();
    purchaseUpdateSubscriptionMonth = RNIap.purchaseUpdatedListener(purchase => {
      let obj = {
        transaction_id: purchase?.transactionId,
        transaction_date: new Date(),
        renew_date: Platform.OS == 'android' ? (purchase?.productId == 'paddletapp_android_sub' ? moment(new Date(), "DD-MM-YYYY").add(365, 'days') : moment(new Date(), "DD-MM-YYYY").add(30, 'days')) : purchase?.productId == 'paddletapYearlySub' ? moment(new Date(), "DD-MM-YYYY").add(365, 'days') : moment(new Date(), "DD-MM-YYYY").add(7, 'days'),
        product_id: purchase?.productId
      }

      isApicall == false && dispatch(subscribedAppReq(obj))
      acknowledgeSubscription(purchase);
      //  let obj = {
      //    transactionId: purchase.transactionId,
      //    transactionDate: purchase.transactionDate / 1000,
      //    productId: purchase.productId,
      //  };
      //  console.log(' 165 >>>>>>>>>.', obj);
      // dispatch(subcrIAPRequest(obj));
    });

    // ERROR LISTENER
    purchaseErrorSubscriptionMonth = RNIap.purchaseErrorListener(error => {
      // setisVisible(false);
      console.log('PURCHASE ERROR: ' + JSON.stringify(error));
      if (Platform.OS == 'android') {
      } else {

      }
    });
  }, [])

  // REQUEST SUBSCRIPTION
  async function requestSubscriptionFromUser(sku) {
    console.log('productId 109: ' + sku);
    const sub = [{ sku, offerToken, }]
    let subscriptionOffers = Platform.OS == 'android' ? sub : sku

    // console.log('productId 109: ' + productSku);
    try {
      Platform.OS == 'android' && await RNIap.requestSubscription({ subscriptionOffers });
      Platform.OS == 'ios' && await RNIap.requestSubscription({ sku });
    } catch (err) {
      console.log(err);
      // console.warn(err.code, err.message);
    }
  }


  // REQUEST SUBSCRIPTION
  async function requestSubscriptionFromUserYearly(sku) {
    console.log('productId 109: ' + sku);
    const sub = [{ sku, offerToken: offerTokenYear, }]
    let subscriptionOffers = Platform.OS == 'android' ? sub : sku

    // console.log('productId 109: ' + productSku);
    try {
      Platform.OS == 'android' && await RNIap.requestSubscription({ subscriptionOffers });
      Platform.OS == 'ios' && await RNIap.requestSubscription({ sku });
    } catch (err) {
      console.log(err);
      // console.warn(err.code, err.message);
    }
  }
  // ACKNOWLEDGE SUBSCRIPTION
  async function acknowledgeSubscription(data) {
    console.log('134 /////////////', data?.transactionDate);
    setIspaid(data?.transactionDate)
    try {
      let response = await RNIap.finishTransaction(data);
      console.log('res: 137', response);
    } catch (err) {
      console.log('err 139', err);
      // CustomToast(err.message);
    }
  }



  const asyncSubmitMonthly = async () => {
    try {
      await setSubOption(false);
      // await getMonthSubscriptionsFun();
      // await submiMonth();
      setTimeout(() => {
        getMonthSubscriptionsFun()
      }, 1000)
      setTimeout(() => {
        submiMonth();
      }, 1000)
    } catch (error) {
      console.error('Error in asyncSubmitMonthly:', error);
    }
  };

  const asyncSubmitYearly = async () => {
    try {
      await setSubOption(false);
      setTimeout(() => {
        getSubscriptionsFun()
      }, 1000)
      setTimeout(() => {
        submitYear();
      }, 1000)

    } catch (error) {
      console.error('Error in asyncSubmitYearly:', error);
    }
  };


  {/* end in-app-purchase */ }



  if (status === '' || ProfileReducer.status !== status) {
    switch (ProfileReducer.status) {
      case 'Profile/subscribedAppReq':
        status = ProfileReducer.status;
        setIsApicall(true)
        break;
      case 'Profile/subscribedAppSucces':
        status = ProfileReducer.status;
        dispatch(getProfileDetailsReq())
        break;
      case 'Profile/subscribedAppFailure':
        status = ProfileReducer.status;
        break;
    }
  }

  return (
    <>
      <StatusBar
        translucent
        backgroundColor={Colors.blue}
        {...props}
        barStyle={'light-content'}
      />
      <SafeAreaView style={styles.SafeAreaView}>
        <View style={css.mainScreen}>
          <KeyboardAwareScrollView
            scrollEnabled={false}
            behavior={Platform.OS == 'ios' ? 'position' : null}>
            <ImageBackground
              style={[css.mainContainer, { paddingBottom: normalize(50) }]}
              resizeMode="stretch"
              source={Images.bg2}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                colors={['#1c1854', '#191852', '#1c2c5f']}
                style={styles.screenHeader}>
                <View
                  style={[
                    styles.rowContainer,
                    styles.contentCenter,
                    styles.contentSpaceBetween,
                  ]}>
                  <Text style={styles.screenTitle}>PaddleTapp</Text>
                  <TouchableOpacity
                    style={styles.profileWrapper}
                    onPress={() => {
                      props.navigation.navigate('Profile');
                    }}>
                    <Image
                      source={
                        ProfileReducer?.getProfileDetailsRes?.data?.profile_pic ? { uri: `${constants.Media_Url}/uploads/user/profile_pic/${ProfileReducer?.getProfileDetailsRes?.data?.profile_pic}` }
                          : Images.noUser}

                      style={styles.profile} />
                  </TouchableOpacity>
                </View>
              </LinearGradient>
              <ScrollView
                style={[styles.flexContainer]}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  paddingBottom: Platform.isPad ? (orientation == 'PORTRAIT' ? normalize(80) : normalize(360)) : normalize(90)
                }}

              >
                <TouchableOpacity
                  onPress={() => {
                    props?.navigation.navigate('Leaderboard');
                  }}
                  style={[
                    styles.rowContainer,
                    css.py2,
                    css.mt2,
                    {
                      marginHorizontal: normalize(10),
                      paddingHorizontal: normalize(10),
                    },
                  ]}>
                  <View>
                    <Image style={styles.addRound} source={Icons.leaderBoard} />
                  </View>
                  <View
                  >
                    <Text style={styles.playerTxt}>Leaderboard</Text>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    borderStyle: 'dotted',
                    borderWidth: 1,
                    marginVertical: normalize(10),
                    backgroundColor: '#ffffff',
                    opacity: 0.1,
                  }}
                />

                <TouchableOpacity
                  onPress={() => {
                    props?.navigation.navigate('SessionHistory');
                  }}
                  style={[
                    styles.rowContainer,
                    css.py2,
                    {
                      marginHorizontal: normalize(10),
                      paddingHorizontal: normalize(10),
                    },
                  ]}>
                  <View>
                    <Image
                      style={styles.addRound}
                      source={Icons.sessionHistory}
                    />
                  </View>
                  <View>
                    <Text style={styles.playerTxt}>Sessions</Text>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    borderStyle: 'dotted',
                    borderWidth: 1,
                    marginVertical: normalize(10),
                    backgroundColor: '#ffffff',
                    opacity: 0.1,
                  }}
                />

                <TouchableOpacity

                  onPress={() => {
                    props?.navigation.navigate('OfficialRule');
                  }}
                  style={[
                    styles.rowContainer,
                    css.py2,
                    {
                      marginHorizontal: normalize(10),
                      paddingHorizontal: normalize(10),
                    },
                  ]}>
                  <View>
                    <Image
                      style={styles.addRound}
                      source={Icons.officialRules}
                    />
                  </View>
                  <View>
                    <Text style={styles.playerTxt}>Official Rules</Text>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    borderStyle: 'dotted',
                    borderWidth: 1,
                    marginVertical: normalize(10),
                    backgroundColor: '#ffffff',
                    opacity: 0.1,
                  }}
                />

                <TouchableOpacity
                  onPress={() => {
                    props?.navigation.navigate('Faq');
                  }}
                  style={[
                    styles.rowContainer,
                    css.py2,
                    {
                      marginHorizontal: normalize(10),
                      paddingHorizontal: normalize(10),
                    },
                  ]}>
                  <View>
                    <Image style={styles.addRound} source={Icons.help} />
                  </View>
                  <View
                  >
                    <Text style={styles.playerTxt}>Help/FAQ</Text>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    borderStyle: 'dotted',
                    borderWidth: 1,
                    marginVertical: normalize(10),
                    backgroundColor: '#ffffff',
                    opacity: 0.1,
                  }}
                />
                <TouchableOpacity
                  onPress={() => {
                    props?.navigation.navigate('Setting');
                  }}
                  style={[
                    styles.rowContainer,
                    css.py2,
                    {
                      marginHorizontal: normalize(10),
                      paddingHorizontal: normalize(10),
                    },
                  ]}>
                  <View>
                    <Image style={[styles.addRound, {
                      tintColor: '#0BD3D3'
                    }]} source={Icons.settings} />
                  </View>
                  <View
                  >
                    <Text style={styles.playerTxt}>Settings</Text>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    borderStyle: 'dotted',
                    borderWidth: 1,
                    marginVertical: normalize(10),
                    backgroundColor: '#ffffff',
                    opacity: 0.1,
                  }}
                />


                {
                  isSubscribe ? (null) : (

                    <>

                      <View

                        style={[
                          styles.rowContainer,
                          css.py2,
                          {
                            marginHorizontal: normalize(10),
                            paddingHorizontal: normalize(10),
                            alignItems: 'center',
                            justifyContent: 'space-between'
                          },
                        ]}>
                        <View>
                          <Image
                            style={styles.addRound}
                            source={Icons.paddleTapLogo}
                          />
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            //2
                            setSubOption(true)
                          }}
                          style={{
                            flex: 1
                          }}
                        >
                          <Text style={styles.playerTxt}>Upgrade to PaddleTapp Pro</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => {
                            setModalVisible(true)
                          }}
                        >
                          <Image
                            style={styles.addRound}
                            source={Icons.info}
                            tintColor={'#FFF'}
                          />
                        </TouchableOpacity>
                      </View>
                      <View
                        style={{
                          borderStyle: 'dotted',
                          borderWidth: 1,
                          marginVertical: normalize(10),
                          backgroundColor: '#ffffff',
                          opacity: 0.1,
                        }}
                      />
                    </>

                  )
                }


                <TouchableOpacity
                  onPress={() => {
                    props?.navigation.navigate('About');
                  }}
                  style={[
                    styles.rowContainer,
                    css.py2,
                    {
                      marginHorizontal: normalize(10),
                      paddingHorizontal: normalize(10),
                    },
                  ]}>
                  <View>
                    <Image style={styles.addRound} source={Icons.about} />
                  </View>
                  <View
                  >
                    <Text style={styles.playerTxt}>About</Text>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    borderStyle: 'dotted',
                    borderWidth: 1,
                    marginVertical: normalize(10),
                    backgroundColor: '#ffffff',
                    opacity: 0.1,
                  }}
                />

                <TouchableOpacity

                  onPress={() => {
                    logoOutHndle()
                  }}
                  style={[
                    styles.rowContainer,
                    css.py2,
                    {
                      marginHorizontal: normalize(10),
                      paddingHorizontal: normalize(10),
                    },
                  ]}>
                  <View>
                    <Image style={styles.addRound} source={Icons.logout} />
                  </View>
                  <View>
                    <Text style={styles.playerTxt}>Logout</Text>
                  </View>
                </TouchableOpacity>
              </ScrollView>
            </ImageBackground>
          </KeyboardAwareScrollView>
        </View>


        <Modal isVisible={isModalVisible}
          onBackButtonPress={() => {
            setModalVisible(false)
          }}

          onBackdropPress={() => {
            setModalVisible(false)
          }}

          style={{
            margin: 0
          }}

        >
          <SafeAreaView style={[styles.modalWrap]}>
            <KeyboardAvoidingView
              behavior={Platform.OS == 'ios' ? 'position' : null}>
              <ImageBackground
                style={styles.modalContainer}
                resizeMode="stretch"
                source={Images.bg2}>
                <LinearGradient
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  colors={['#1c1854', '#191852', '#1c2c5f']}
                  style={[styles.screenHeader, {
                    // marginTop: StatusBar.currentHeight
                  }]}>
                  <View
                    style={[
                      styles.rowContainer,
                      styles.contentCenter,
                      styles.contentSpaceBetween,
                    ]}>
                    <TouchableOpacity
                      style={styles.profileWrapper}
                      onPress={() => {
                        setModalVisible(false)
                      }}>
                      <Image source={Icons.backArrow} style={css.backArrow} />
                    </TouchableOpacity>

                    <Text style={[styles.screenTitle, {
                      fontFamily: Fonts.robotoMedium,
                    }]}>
                      PaddleTapp Pro
                    </Text>
                    <TouchableOpacity
                      style={[styles.btn]}
                    >
                      <Text style={styles.saveActionText}
                      >

                      </Text>
                    </TouchableOpacity>
                  </View>
                </LinearGradient>
                <ScrollView
                  style={[styles.flexContainer]}
                  showsVerticalScrollIndicator={false}
                >
                  <View style={[styles.ph10]}>
                    <View style={{ width: '100%', paddingVertical: normalize(5) }}>
                      <Text style={[styles.screenTitle, {
                        fontSize: normalize(18),
                        marginTop: normalize(10),
                        fontFamily: Fonts.robotoMedium,

                      }]}>
                        Get the best overall experience with an upgrade to PaddleTapp Pro.
                      </Text>

                      <View style={styles.tableHeader}>
                        <View style={{
                          flex: .6
                        }}>
                          <Text style={[styles.commonTetx, {
                            marginLeft: normalize(8)
                          }]}>Features</Text>
                        </View>
                        <View style={{
                          flex: .2,
                          alignItems: 'center'
                        }}>
                          <Text style={styles.commonTetx}>Free</Text>
                        </View>
                        <View style={{
                          flex: .2,
                          alignItems: 'center',
                          flexDirection: 'row',
                          justifyContent: 'center',


                        }}>
                          <View style={styles.paddleupLogoWrapper}>
                            <Image
                              source={Icons.paddleupLogo}
                              style={styles.paddleupLogo}
                            />
                          </View>
                          <Text style={styles.commonTetx}>ro</Text>
                        </View>
                      </View>

                      <FlatList
                        data={feature}
                        contentContainerStyle={{
                          width: '100%',
                          marginTop: normalize(5),
                          alignSelf: 'center',
                        }}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={renderDetails}
                      />
                    </View>

                  </View>

                </ScrollView>
                <Separator />
                <View
                  style={[
                    {
                      paddingHorizontal: normalize(10),
                      marginBottom: normalize(10)
                    }
                  ]}>
                  <CustomButton
                    titleStyle={{
                      textTransform: 'none'
                    }}
                    borderRadius={normalize(10)}
                    btnText="Upgrade to PaddleTapp Pro"
                    onPress={() => {
                      setModalVisible(false)
                      setTimeout(() => {
                        setSubOption(true)
                      }, 1000)
                    }}
                  />
                  <View style={styles.topHeader}>
                    <Text style={[styles.headerText, { fontSize: normalize(12), textAlign: 'center', marginTop: normalize(5) }]}>{
                      Platform.OS == 'ios' ? yearSubDetails?.localizedPrice :
                        yearSubDetails?.subscriptionOfferDetails?.[0].pricingPhases?.pricingPhaseList[0]?.formattedPrice} billed annually or{' '}
                      {Platform.OS == 'ios' ? monthSubDetails?.localizedPrice : monthSubDetails?.subscriptionOfferDetails?.[0].pricingPhases?.pricingPhaseList[0]?.formattedPrice} billed monthly</Text>
                    <Text style={[styles.headerText, { fontSize: normalize(12), textAlign: 'center', }]}>(cancel anytime)</Text>
                  </View>
                </View>
              </ImageBackground>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </Modal>



        <Modal isVisible={isSubOption}
          onBackButtonPress={() => {
            setSubOption(false)
          }}

          onBackdropPress={() => {
            setSubOption(false)
          }}
          style={{
            margin: 0
          }}

        >



          <View style={styles.subOptionModalInner}>

            <View style={{
              borderBottomColor: '#c7c7c7',
              borderBottomWidth: 1,
              padding: normalize(10),
              paddingVertical: normalize(15)
            }}>
              <Text style={{
                color: "#474747",
                fontFamily: Fonts.robotoMedium,
                fontSize: normalize(14)
              }}>Choose Subscription</Text>
            </View>
            <View style={{
            }}>
              <TouchableOpacity style={[styles.optionWrapper, {
              }]}
                onPress={asyncSubmitMonthly}

              >
                <Text style={styles.optionText}>Monthly Subscription</Text>
                <Text style={styles.priceText}>{Platform.OS == 'ios' ? monthSubDetails?.localizedPrice : monthSubDetails?.subscriptionOfferDetails?.[0].pricingPhases?.pricingPhaseList[0]?.formattedPrice}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.optionWrapper}
                onPress={asyncSubmitYearly}>
                <Text style={styles.optionText}>Yearly Subscription</Text>
                <Text style={styles.priceText}>{Platform.OS == 'ios' ? yearSubDetails?.localizedPrice : yearSubDetails?.subscriptionOfferDetails?.[0].pricingPhases?.pricingPhaseList[0]?.formattedPrice}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  SafeAreaView: {
    backgroundColor: Colors.blue,
    flex: 1,
  },
  mainContainer: {
    maxHeight: Sizes.height - normalize(100),
    minHeight: Sizes.height - normalize(200),
    width: '100%',
    borderRadius: normalize(30),
    paddingVertical: normalize(10),
  },
  mainPage: {
    height: Sizes.height - normalize(100),
    width: Sizes.width - normalize(40),
    borderRadius: normalize(30),
    justifyContent: 'center',
  },
  flexContainer: {
    width: '100%',
  },

  backArrow: {
    height: normalize(28),
    width: normalize(28),
    resizeMode: 'contain',
    borderRadius: normalize(5),
  },
  rowContainer: {
    flexDirection: 'row',
  },
  contentCenter: {
    alignItems: 'center',
  },

  contentSpaceBetween: {
    justifyContent: 'space-between',
  },
  screenHeader: {
    width: '100%',
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(3),

  },
  profileWrapper: {
    height: normalize(40),
    width: normalize(40),
    justifyContent: 'center'
  },
  profile: {
    height: normalize(38),
    width: normalize(38),
    borderRadius: normalize(38) / 2,
    resizeMode: 'cover',
    borderWidth: normalize(2),
    borderColor: '#303a6a',
  },
  screenTitle: {
    fontFamily: Fonts.RighteousRegular,
    fontSize: normalize(14),
    color: '#FFFF',
  },
  playerTxt: {
    color: '#FFF',
    fontSize: normalize(14),
    fontFamily: Fonts.robotoMedium,
    marginLeft: normalize(20),
  },
  bottomBorder: {
    width: '100%',
    height: normalize(1),
    backgroundColor: '#313370',
    marginTop: normalize(5),
  },
  actionText: {
    color: Colors.actionText,
    fontSize: normalize(11),
    fontFamily: Fonts.robotoMedium,
    textDecorationLine: 'underline',
  },
  headerText: {
    color: '#FFF',
    fontSize: normalize(12),
    fontFamily: Fonts.robotoMedium,
    textTransform: 'capitalize',
  },
  w100Percent: {
    width: '100%',
  },
  ph10: {
    paddingHorizontal: normalize(10),
  },
  pv15: {
    paddingVertical: normalize(15),
  },
  linearGradient: {
    paddingHorizontal: normalize(10),
    borderRadius: normalize(15),
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: normalize(10),
    width: '100%',
    paddingVertical: normalize(12),
    marginBottom: normalize(10),
  },
  batIcon: {
    height: normalize(38),
    width: normalize(42),
    resizeMode: 'contain',
  },
  gameTitle: {
    color: '#FFF',
    fontFamily: Fonts.robotoMedium,
    fontSize: normalize(14),
    marginBottom: normalize(5),
    textTransform: 'uppercase',
  },
  calander: {
    height: normalize(14),
    width: normalize(14),
    resizeMode: 'contain',
  },
  linkIcon: {
    height: normalize(18),
    width: normalize(18),
    resizeMode: 'contain',
  },
  gameDate: {
    color: '#FFF',
    fontFamily: Fonts.robotoMedium,
    fontSize: normalize(10),
  },
  flex1: {
    flex: 1,
  },
  btnContainer: {
    marginTop: normalize(20),
    marginBottom: normalize(20),
  },
  modalWrap: {
    resizeMode: 'stretch',
  },

  navText: {
    textAlign: 'center',
    color: '#FFF',
    fontSize: normalize(14),
    fontFamily: Fonts.robotoMedium,
  },
  dashedLine: {
    height: normalize(2),
    resizeMode: 'contain',
    marginTop: normalize(20),
    marginBottom: normalize(15),
    resizeMode: 'contain',
    width: '80%',
    alignSelf: 'center',
  },
  crossIcon: {
    height: normalize(15),
    width: normalize(15),
    resizeMode: 'contain',
  },
  crossIconWrapper: {
    alignItems: 'flex-end',
    paddingBottom: 0,
  },

  userProfile: {
    width: normalize(55),
    height: normalize(55),
    resizeMode: 'contain',
    borderWidth: normalize(2),
    borderColor: '#5f5b99',
    borderRadius: normalize(55) / 2,
  },
  userInfo: {
    alignSelf: 'flex-start',
    paddingVertical: normalize(12),
  },

  addressTitle: {
    fontFamily: Fonts.robotoMedium,
    color: '#FFF',
    fontSize: normalize(14),
    textTransform: 'capitalize',
    marginBottom: normalize(5),
  },
  address: {
    fontFamily: Fonts.robotoRegular,
    color: '#D4D4D4',
    fontSize: normalize(10),
  },
  userMetaInfo: {
    marginLeft: normalize(8),
  },
  addRound: {
    height: normalize(18),
    width: normalize(18),
    resizeMode: 'contain',
  },
  modalBody: {
    justifyContent: 'center',
    marginTop: normalize(30),
    marginBottom: normalize(20),
  },
  modalBodyText: {
    color: '#fff',
    fontSize: normalize(20),
    fontFamily: Fonts.robotoMedium,
    lineHeight: normalize(30),
    textAlign: 'center',
  },



  headerText: {
    color: '#FFFF',
    fontSize: normalize(12),
    fontFamily: Fonts.robotoRegular
  },
  headerText1: {
    color: '#FFFF',
    fontSize: normalize(12),
    textAlign: 'center',
    fontFamily: Fonts.robotoRegular
  },


  topHeader: {
    paddingVertical: normalize(5),
    marginBottom: normalize(5),

  },
  modalContainer: {
    height: '100%'
  },
  subOptionModalInner: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderTopLeftRadius: normalize(5),
    borderTopRightRadius: normalize(5),
  },
  optionText: {
    fontSize: normalize(14),
    fontFamily: Fonts.robotoRegular,
    color: '#111'
  },
  priceText: {
    fontSize: normalize(14),
    fontFamily: Fonts.robotoRegular,
    color: '#1f1f1f'
  },
  optionWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: '#c7c7c7',
    borderBottomWidth: .5,
    padding: normalize(10),
    paddingVertical: normalize(18)
  },
  tableHeader: {
    flexDirection: 'row',
    marginTop: normalize(30)
  },
  commonTetx: {
    fontFamily: Fonts.robotoMedium,
    fontSize: normalize(15),
    color: '#FFFF',
  },
  paddleupLogoWrapper: {
    height: normalize(20),
    width: normalize(20),
    marginRight: normalize(1.5),
    // borderWidth:2,
    borderRadius: normalize(20 / 2),
    justifyContent: 'center',
    // borderLeftColor: '#4d1277',
    // borderBottomColor: '#4d1277',
    // borderRightColor: '#29608c',
    // borderTopColor: '#29608c',
    transform: [{ rotate: '45deg' }],

  },
  paddleupLogo: {
    height: '100%',
    width: '100%',
    transform: [{ rotate: '-45deg' }],
  },
  contentText: {
    color: '#090c0c',
    fontSize: normalize(13),
    textAlign: 'left',
    fontFamily: Fonts.robotoRegular
  },
});

export default More;
