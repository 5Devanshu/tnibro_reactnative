import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, Image, ScrollView, Alert} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import BackWithoutSafeArea from '../../../Components/BackButton/BackWithoutSafeArea';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';
import {RAZORPAY_KEY_ID} from '@env';
import RazorpayCheckout from 'react-native-razorpay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CreateSubscription,
  PaymentOrder,
  PaymentVerify,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {useDispatch, useSelector} from 'react-redux';
import {ToastHandler} from '../../../utils/utils';
interface SubscriptionScreenProps {
  //   navigation: any;
}
const data = [
  {id: '1', title: 'Item 1'},
  {id: '2', title: 'Item 2'},
  {id: '3', title: 'Item 3'},
  // Add more items as needed
];
const PlanDetainScreen: FC<SubscriptionScreenProps> = React.memo(() => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {isCreateSubscSuccess, isCreateSubscFail, isLoadingPaymentOrder, ispaymentOrderSuccess} =
    paymentData;

  const renderItem = ({item}) => (
    <View style={styles.container_plan}>
      <Image source={IMAGES.tickicon_Image} style={styles.tickIcon} />
      <Text style={styles.PremiumPlan}>{item.title}</Text>
    </View>
  );
  let razorpayKeyId = RAZORPAY_KEY_ID;
  const amount = 100;
  const currency = 'INR';
  
  useEffect(() => {
    const handleVerifyPlayment = async () => {
      let userid = await AsyncStorage.getItem('userId');
      try {
        var options = {
          description: 'Credits towards consultation',
          image: 'https://i.imgur.com/3g7nmJC.jpg',
          currency: ispaymentOrderSuccess?.response?.currency,
          key: razorpayKeyId,
          amount: ispaymentOrderSuccess?.response?.amount,
          name: 'StockYaari',
          order_id: ispaymentOrderSuccess?.response.id, //Replace this with an order_id created using Orders API.
          prefill: {
            name: 'bhumikabala',
            email: 'tnibroreactnative@gmail.com',
            contact: '8092902109',
          },
          theme: {color: '#53a20e'},
        };
        RazorpayCheckout.open(options)
          .then(data => {
            // handle success
            Alert.alert(`Success: ${data?.razorpay_payment_id}`);
            const dataobj = {
              userid: userid,
              transaction_id: ispaymentOrderSuccess?.user_payment_details?.id,
              razorpay_payment_id: 'pay_29QQoUBi66xm2f',
              razorpay_order_id: 'order_9A33XWu170gUtm',
              razorpay_signature:
                '9ef4dffbfd84f1318f6739a3ce19f9d85851857ae648f114332d8401e0949a3d',
            };
            const paymentObj = {
              customer_id:
                isCreateSubscSuccess?.subscription_details?.subscription?.customer_id ||
                isCreateSubscSuccess?.response?.customer_id,
              payment_mode: 'online',
              amount: ispaymentOrderSuccess?.user_payment_details?.amount,
              invoice_id:
                isCreateSubscSuccess?.subscription_details?.subscription?.child_invoice_id ||
                isCreateSubscSuccess?.response?.child_invoice_id,
              subscription_id:
                isCreateSubscSuccess?.subscription_details?.subscription?.subscription_id ||
                isCreateSubscSuccess?.response?.subscription_id,
            };
            dispatch(PaymentVerify({...dataobj, ...paymentObj}));
          })
          .catch(error => {
            console.log('error------------PAYMENT', error);
            Alert.alert(`Error: ${error?.code} | ${error?.description}`);
            ToastHandler(false, error?.description);
          });
      } catch (e) {
        console.log('error-PAYMENT', e);
      }
    };
    if (ispaymentOrderSuccess?.response) {
      console.log('3333333333333333333333333333');

      handleVerifyPlayment();
    }
  }, [ispaymentOrderSuccess?.response]);

  useEffect(() => {
    const handlePaymentOrder = async () => {
      let userid = await AsyncStorage.getItem('userId');
      dispatch(
        PaymentOrder({
          userid: userid,
          amount: 500,
          plan_type: 'prem001',
          paymentmode: 'online',
          currency: 'INR',
        }),
      );
    };
    if (isCreateSubscSuccess?.response) {
      console.log('222222222222222222222222222222');

      handlePaymentOrder();
    }
  }, [isCreateSubscSuccess?.response]);

  const handlePayment = async () => {
    console.log('111111111111111111111');
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(
        CreateSubscription({
          userid: userid,
          plan_id: 1,
          plan_code: 'prem001',
        }),
      );
    }
  };
  return (
    <MainContainer>
      <BackWithoutSafeArea />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
        <Text style={styles.Header}>Buy stockyaari plan </Text>
        <TouchableOpacity style={[styles.Plan_1View]}>
          <View style={styles.monthView}>
            <Text style={styles.Text_month}>₹500/12month</Text>
            <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.lineaGradient}>
              <View style={styles.lineaGradientView}>
                <Text style={styles.txt_bestvalue}>Best value</Text>
              </View>
            </LinearGradient>
          </View>
          <Text style={styles.txt_Firstday}>First 14 days free</Text>
        </TouchableOpacity>
        <Text style={styles.yourPlan}>Your Plan</Text>
        <FlatList data={data} renderItem={renderItem} keyExtractor={item => item.id} />
        <Text style={styles.yourPlan}>Bill Details</Text>
        <View style={styles.billDetailContainer}>
          <View style={styles.itemContainer}>
            <Text style={styles.txtItemTotal}>item total:</Text>
            <Text style={styles.textAmount}>$500</Text>
          </View>
          <Text ellipsizeMode="clip" numberOfLines={1} style={styles.dash}>
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
          </Text>
          <View style={styles.itemContainer}>
            <Text style={styles.TextPay}>To pay</Text>
            <Text style={styles.textAmount}>$500</Text>
          </View>
        </View>
        <View style={styles.applyCouponContaine}>
          <Image source={IMAGES.couponIcon} style={styles.couponIcon} />
          <Text style={styles.textApplyCoupon}>Apply coupon code</Text>
        </View>
        <View style={styles.payContainer}>
          <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
            <TouchableOpacity style={styles.gradientStyle} onPress={handlePayment}>
              <Text allowFontScaling={false} style={[styles.buttonText]}>
                Pay $500
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </ScrollView>
    </MainContainer>
  );
});
export default PlanDetainScreen;
