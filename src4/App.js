import {View, Text, Platform} from 'react-native';
import React, {useEffect, useState} from 'react';
import * as RNIap from 'react-native-iap';
import moment from 'moment';

const App = () => {
  const [ispaid, setIspaid] = useState(undefined);
  //--------------

  const [monthSubDetails, setMonthSubDetails] = useState([]);
  const [yearSubDetails, setYearSubDetails] = useState([]);

  const [offerToken, setOfferToken] = useState(undefined);
  const [offerTokenYear, setOfferTokenYear] = useState(undefined);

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
    console.log('monthly initialize', _outcome);
    try {
      const productDetails = await RNIap.getSubscriptions({skus: subscription});
      console.log('productDetails -- ', productDetails);
      if (Platform.OS === 'ios') {
        let _skuForUser = productDetails.find(item => {
          console.log('item', item);
          setMonthSubDetails(item);
          return item.productId === 'paddletapMonthlySub';
        });
        setProductList(_skuForUser);
      } else {
        let _skuForUser = productDetails.find(item => {
          setOfferToken(item?.subscriptionOfferDetails[0].offerToken);
          console.log('item', item);
          setMonthSubDetails(item);
          return item.productId === 'paddletapp_android_month_sub';
        });
        setProductList(_skuForUser);
      }
    } catch (error) {
      console.log('Products error: ', error);
    }
  }

  async function getSubscriptionsFun() {
    let _outcome = await RNIap.initConnection().then();
    console.log('Yearly _outcome', _outcome);
    try {
      const productDetails = await RNIap.getSubscriptions({skus: subscription});
      console.log(
        'Yearly productDetails',
        productDetails?.subscriptionOfferDetails,
      );
      if (Platform.OS === 'ios') {
        let _skuForUser = productDetails.find(item => {
          setYearSubDetails(item);
          return item.productId === 'paddletapYearlySub';
        });
        setProductList(_skuForUser);
      } else {
        let _skuForUser = productDetails.find(item => {
          setOfferTokenYear(item?.subscriptionOfferDetails[0].offerToken);
          console.log('yearSub details -- ', item);
          setYearSubDetails(item);
          return item.productId === 'paddletapp_android_sub';
        });
        setProductList(_skuForUser);
      }
    } catch (error) {
      console.log('Products error: ', error);
    }
  }

  /* ------------------------------------------------------------- */

  // Monthly
  useEffect(() => {
    getMonthSubscriptionsFun();
    purchaseUpdateSubscriptionMonth = RNIap.purchaseUpdatedListener(
      purchase => {
        let obj = {
          transaction_id: purchase?.transactionId,
          transaction_date: new Date(),
          renew_date:
            Platform.OS == 'android'
              ? purchase?.productId == 'paddletapp_android_sub'
                ? moment(new Date(), 'DD-MM-YYYY').add(365, 'days')
                : moment(new Date(), 'DD-MM-YYYY').add(30, 'days')
              : purchase?.productId == 'paddletapYearlySub'
              ? moment(new Date(), 'DD-MM-YYYY').add(365, 'days')
              : moment(new Date(), 'DD-MM-YYYY').add(7, 'days'),
          product_id: purchase?.productId,
        };

        // isApicall == false && dispatch(subscribedAppReq(obj));
        /* call api for store obj */
        acknowledgeSubscription(purchase);
      },
    );

    // ERROR LISTENER
    purchaseErrorSubscriptionMonth = RNIap.purchaseErrorListener(error => {
      // setisVisible(false);
      console.log('PURCHASE ERROR: ' + JSON.stringify(error));
    });
  }, []);

  // Yearly
  useEffect(() => {
    getSubscriptionsFun();
    purchaseUpdateSubscription = RNIap.purchaseUpdatedListener(purchase => {
      console.log('PURCHASE DONE SUCCESSFULLY >>>>>>>: ', purchase);

      let obj = {
        transaction_id: purchase?.transactionId,
        transaction_date: new Date(),
        renew_date:
          Platform.OS == 'android'
            ? purchase?.productId == 'paddletapp_android_sub'
              ? moment(new Date(), 'DD-MM-YYYY').add(365, 'days')
              : moment(new Date(), 'DD-MM-YYYY').add(30, 'days')
            : purchase?.productId == 'paddletapYearlySub'
            ? moment(new Date(), 'DD-MM-YYYY').add(365, 'days')
            : moment(new Date(), 'DD-MM-YYYY').add(7, 'days'),
        product_id: purchase?.productId,
      };

      // isApicall == false && dispatch(subscribedAppReq(obj));
      /* call api for store obj */
      acknowledgeSubscription(purchase);
    });

    // ERROR LISTENER
    purchaseErrorSubscription = RNIap.purchaseErrorListener(error => {
      // setisVisible(false);
      console.log('PURCHASE ERROR: ' + JSON.stringify(error));
    });
  }, []);

  /* ------------------------------------------------------------- */
  // ACKNOWLEDGE SUBSCRIPTION
  async function acknowledgeSubscription(data) {
    console.log('data?.transactionDate -->> ', data?.transactionDate);
    setIspaid(data?.transactionDate);
    try {
      let response = await RNIap.finishTransaction(data);
      console.log('acknowledgeSubscription res: ', response);
    } catch (err) {
      console.log('acknowledgeSubscription err: ', err);
    }
  }

  return (
    <View>
      {/* <View style={styles.topHeader}>
            <Text style={[styles.headerText, { fontSize: normalize(12), textAlign: 'center', marginTop: normalize(5) }]}>{
              Platform.OS == 'ios' ? yearSubDetails?.localizedPrice :
                yearSubDetails?.subscriptionOfferDetails?.[0].pricingPhases?.pricingPhaseList[0]?.formattedPrice} billed annually or{' '}
              {Platform.OS == 'ios' ? monthSubDetails?.localizedPrice : monthSubDetails?.subscriptionOfferDetails?.[0].pricingPhases?.pricingPhaseList[0]?.formattedPrice} billed monthly</Text>
            <Text style={[styles.headerText, { fontSize: normalize(12), textAlign: 'center', }]}>(cancel anytime)</Text>
          </View> 
      */}
    </View>
  );
};

export default App;
