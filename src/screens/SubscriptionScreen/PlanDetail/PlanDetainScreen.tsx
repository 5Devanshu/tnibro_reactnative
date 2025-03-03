import React, {FC, useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import BackWithCenterIcons from '../../../Components/BackButton/BackWithCenterIcons';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';
import RazorpayCheckout from 'react-native-razorpay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CreateSubscription,
  PaymentOrder,
  PaymentVerify,
  resetCoupon,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {useDispatch, useSelector} from 'react-redux';
import {ToastHandler} from '../../../utils/utils';
import SubscriptionPlanList from '../../../Components/FlatList/SubscriptionPlanList';
import {navigation} from '../../../Navigation/NavigationService';
import {ROUTE_NAME, styleBase} from '../../../Constants/enums';
import analytics from '@react-native-firebase/analytics';
import { RAZORPAY_INFORMATION } from '../../../constants';
// import { AppEventsLogger } from 'react-native-fbsdk-next';

interface SubscriptionScreenProps {
  //
  route: any;
}
interface ItemType {
  coupon_code: string;
  final_report: object;
  final_amount: number;
}
const PlanDetailScreen: React.FC<SubscriptionScreenProps> = React.memo(({route}) => {
  const {selectPlanDetail} = route.params;

  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {isCreateSubscSuccess, ispaymentOrderSuccess, isLoading} = paymentData;
  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess} = authenticationData;
  const [couponcode, setCouponCode] = useState<ItemType | null>(null);

  let razorpayKeyId = RAZORPAY_INFORMATION?.RAZORPAY_KEY_SECRET;
  const currency = 'INR';
  const NET_PAYABLE_AMOUNT = couponcode?.final_report?.final_amount
    ? couponcode?.final_report?.final_amount
    : selectPlanDetail?.price;
  useEffect(() => {
    const handleVerifyPlayment = async () => {
      const {
        customer_id,
        child_invoice_id,
        subscription_id,
        plan,
        next_billing_at,
        current_term_starts_at,
      } = isCreateSubscSuccess && isCreateSubscSuccess?.response?.subscription;
      let userid = await AsyncStorage.getItem('userId');
      try {
        var options = {
          description: 'Thanks for paying',
          image: IMAGES.App_Logo,
          currency: currency,
          key: razorpayKeyId,
          amount: ispaymentOrderSuccess?.response?.amount.toString(),
          name: 'StockYaari',
          order_id: ispaymentOrderSuccess?.response?.id,
          prefill: {
            email: getProfileSuccess?.email,
            contact: getProfileSuccess?.phoneno,
            name: getProfileSuccess?.username,
          },
          theme: {color: '#53a20e'},
          hidden: {
            contact: true,
            email: true,
          },
        };
        RazorpayCheckout.open(options)
          .then(data => {
            Alert.alert(`Success: ${data?.razorpay_payment_id}`);
            const dataobj = {
              userid: userid,
              transaction_id: ispaymentOrderSuccess?.user_payment_details?.id,
              razorpay_payment_id: data?.razorpay_payment_id,
              razorpay_order_id: data?.razorpay_order_id,
              razorpay_signature: data?.razorpay_signature,
            };
            const paymentObj = {
              customer_id: customer_id,
              payment_mode: 'online',
              amount: ispaymentOrderSuccess?.user_payment_details?.amount,
              invoice_id: child_invoice_id,
              subscription_id: subscription_id,
              plan_code: plan?.plan_code,
              plan_id: selectPlanDetail?.id,
              start_date: current_term_starts_at,
              billing_date: next_billing_at,
            };
            dispatch(PaymentVerify({...dataobj, ...paymentObj}));
            // AppEventsLogger.logEvent('thankyou_event_fb', {
            //   status: 'Success',
            //   amount: paymentObj.amount,
            //   timestamp: new Date().toISOString()
            // });
            analytics().logEvent('thankyou_event', {
              status: 'Success',
              amount: paymentObj.amount,
              timestamp: new Date().toISOString()
            });
            navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, {status: true});
          })
          .catch(error => {
            Alert.alert(`Error: ${error?.code} | ${error?.description}`);
            ToastHandler(false, error?.description);
            navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, {status: false});
          });
      } catch (e) {
        console.log('errorrrrrr', e);
      }
    };
    if (ispaymentOrderSuccess?.response) {
      handleVerifyPlayment();
    }
  }, [ispaymentOrderSuccess?.response]);

  useEffect(() => {
    const handlePaymentOrder = async () => {
      let userid = await AsyncStorage.getItem('userId');
      dispatch(
        PaymentOrder({
          userid: userid,
          amount: NET_PAYABLE_AMOUNT,
          plan_type: selectPlanDetail?.plan_code,
          paymentmode: 'online',
          currency: 'INR',
        }),
      );
    };
    if (isCreateSubscSuccess?.response) {
      handlePaymentOrder();
    }
  }, [isCreateSubscSuccess?.response]);

  const handlePayment = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(
        CreateSubscription({
          userid: userid,
          plan_id: selectPlanDetail?.id,
          plan_code: selectPlanDetail?.plan_code,
          user_coupon: couponcode?.response?.id || null,
        }),
      );
    }
  };
  const RenderData = selectPlanDetail?.plan_description.split(', ');
  return (
    <MainContainer>
      <BackWithCenterIcons />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
        <Text style={styles.Header} allowFontScaling={false}>
          Buy stockyaari plan{' '}
        </Text>
        <View style={[styles.Plan_1View]}>
          <View style={styles.monthView}>
            <Text style={styles.Text_month} allowFontScaling={false}>
              ₹{selectPlanDetail?.price}/{selectPlanDetail?.interval}
              {selectPlanDetail?.interval_unit}
            </Text>
          </View>
          <Text style={styles.txt_Firstday} allowFontScaling={false}>
            {selectPlanDetail?.description}
          </Text>
        </View>
        <Text style={styles.yourPlan} allowFontScaling={false}>
          Your Plan
        </Text>
        <SubscriptionPlanList data={RenderData} />
        <Text style={styles.yourPlan} allowFontScaling={false}>
          Bill Details
        </Text>
        <View style={styles.billDetailContainer}>
          <View style={styles.itemContainer}>
            <Text style={styles.txtItemTotal} allowFontScaling={false}>
              Base Plan:
            </Text>
            <Text style={styles.textAmount} allowFontScaling={false}>
              ₹{selectPlanDetail?.price}
            </Text>
          </View>
          <View style={styles.itemContainer}>
            <Text style={styles.txtItemTotal} allowFontScaling={false}>
              Discount
            </Text>
            <Text style={styles.textAmount} allowFontScaling={false}>
              {couponcode?.final_report?.discount ? '-₹' : ''}
              {couponcode?.final_report?.discount ? couponcode?.final_report?.discount : '..'}
            </Text>
          </View>

          <Text ellipsizeMode="clip" numberOfLines={1} style={styles.dash} allowFontScaling={false}>
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
          </Text>
          <View style={styles.itemContainer}>
            <Text style={styles.TextPay} allowFontScaling={false}>
              To pay
            </Text>
            <Text style={styles.textAmount} allowFontScaling={false}>
              ₹{NET_PAYABLE_AMOUNT}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => {
            dispatch(resetCoupon());
            setCouponCode(null);
            navigation(ROUTE_NAME.COUPON_SCREEN, {
              setCouponCode: setCouponCode,
              selectPlanDetail: selectPlanDetail,
            });
          }}>
          <View style={styles.applyCouponContaine}>
            <View style={styleBase.inRow}>
              <Image source={IMAGES.couponIcon} style={styles.couponIcon} />
              <Text style={styles.textApplyCoupon} allowFontScaling={false}>
                {couponcode?.response?.coupon_code
                  ? couponcode?.response?.coupon_code
                  : 'Apply coupon code'}
              </Text>
            </View>
            {couponcode && (
              <Text
                style={{fontSize: 12}}
                onPress={() => {
                  dispatch(resetCoupon());
                  setCouponCode(null);
                }}>
                REMOVE
              </Text>
            )}
          </View>
        </TouchableOpacity>
        <View style={styles.payContainer}>
          <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
            <View style={styles.gradientStyle}>
              {isLoading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <TouchableOpacity onPress={handlePayment}>
                  <Text allowFontScaling={false} style={[styles.buttonText]}>
                    Pay ₹{NET_PAYABLE_AMOUNT}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
    </MainContainer>
  );
});
export default React.memo(PlanDetailScreen);
