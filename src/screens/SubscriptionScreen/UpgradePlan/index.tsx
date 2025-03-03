import React, {FC, useEffect, useState} from 'react';
import {
  Text,
  TouchableOpacity,
  ScrollView,
  View,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import {ROUTE_NAME} from '../../../Constants/enums';
import styles from './styles';
import LinearGradient from 'react-native-linear-gradient';
import {Loader} from '../../../Components/Loader';
import {
  Topup_plan,
  topup_payment_order,
  topup_payment_verify,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import UpgradePlanList from '../../../Components/FlatList/UpgradePlanList';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RazorpayCheckout from 'react-native-razorpay';
import {ToastHandler} from '../../../utils/utils';
import {navigation, popToBack} from '../../../Navigation/NavigationService';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {getProfileData} from '../../../apis/Onboarding/authenticationSlice';
import { addCommaToCurrency } from '../../../utils/digitCommaSeparator';
import analytics from '@react-native-firebase/analytics';
import { RAZORPAY_INFORMATION } from '../../../constants';
// import { AppEventsLogger } from 'react-native-fbsdk-next';

interface UpGradePlanScreenProps {
  //   navigation: any;
}
interface ItemType {
  id: number;
  price: string;
}
const UpGradePlanScreen: FC<UpGradePlanScreenProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const paymentData = useSelector(state => state.CreateSubscSlice);

  const {
    istopup_planSuccess,
    isLoadingtopup_plan,
    isuser_subscriptionSuccess,
    istopup_payment_orderSuccess,
    isLoad,
  } = paymentData;
  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess} = authenticationData;

  const [upgradePlandata, setUpgradePlanData] = useState([]);
  const [selectItem, setSelectItem] = useState<ItemType | null>(null);
  let razorpayKeyId = RAZORPAY_INFORMATION?.RAZORPAY_KEY_SECRET;

  const getProfileDetails = () => {
    AsyncStorage.getItem('userId').then(userId => {
      dispatch(
        getProfileData({
          userId: userId,
        }),
      );
    });
  };
  useEffect(() => {
    if (isFocused) {
      getProfileDetails();
    }
  }, [isFocused]);
  useEffect(() => {
    const getDATA = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(Topup_plan({userid: userid}));
      }
    };
    getDATA();
  }, []);

  useEffect(() => {
    if (istopup_planSuccess?.response) {
      setUpgradePlanData(istopup_planSuccess?.response);
    }
  }, [istopup_planSuccess]);

  const onPressNext = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(
        topup_payment_order({
          userid: userid,
          amount: selectItem?.price,
          plan_id: selectItem?.id,
          currency: 'INR',
          paymentmode: 'online',
        }),
      );
    }
  };

  useEffect(() => {
    const handleVerifyPlayment = async () => {
      let userid = await AsyncStorage.getItem('userId');
      try {
        var options = {
          description: 'Thanks for paying',
          image: 'https://stockyaari.s3.ap-south-1.amazonaws.com/Payment/stockyaari_logo.jpg',
          currency: istopup_payment_orderSuccess?.response?.currency,
          key: razorpayKeyId,
          amount: istopup_payment_orderSuccess?.response?.amount.toString(),
          name: 'StockYaari',
          order_id: istopup_payment_orderSuccess?.response?.id,
          prefill: {
            email: getProfileSuccess && getProfileSuccess?.email,
            contact: getProfileSuccess && getProfileSuccess?.phoneno,
            name: getProfileSuccess && getProfileSuccess?.username,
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
              razorpay_payment_id: data?.razorpay_payment_id,
              razorpay_order_id: data?.razorpay_order_id,
              razorpay_signature: data?.razorpay_signature,
              amount: selectItem?.price,
              user_subscription_id: isuser_subscriptionSuccess?.response?.id,
            };
            const paymentObj = {
              payment_mode: 'online',
              transaction_id: istopup_payment_orderSuccess?.user_payment_details?.id,
              topup_price: selectItem?.price,
              topup_plan_id: selectItem?.id,
            };
            dispatch(topup_payment_verify({...dataobj, ...paymentObj}));
            // AppEventsLogger.logEvent('thankyou_event_fb', {
            //   status: 'Success',
            //   amount: paymentObj.amount,
            //   timestamp: new Date().toISOString()
            // });
            analytics().logEvent('thankyou_event', {
              status: 'Success',
              amount: paymentObj.topup_price,
              timestamp: new Date().toISOString()
            });
            navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, {status: true});
          })
          .catch(error => {
            Alert.alert(`Error: ${error?.code} | ${error?.description}`);

            if (Platform.OS === 'android') {
              ToastHandler(
                false,
                error?.error?.description ||
                  'You may have cancelled the payment or there was a delay in response from the UPI app',
              );
            } else if (Platform.OS === 'ios') {
              ToastHandler(false, error?.description);
            }
            navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, {status: false});
          });
      } catch (e) {
        // console.log('errorrrrrr', e);
      }
    };
    if (istopup_payment_orderSuccess?.response) {
      handleVerifyPlayment();
    }
  }, [istopup_payment_orderSuccess?.response]);

  const onSelectPlan = (item: any) => {
    setSelectItem(item);
  };
  const onPressBackArrow = () => {
    popToBack();
  };

  return (
    <MainContainer>
      <TitleWithBackBtnHeader onPressBackArrow={onPressBackArrow} centerTitle="" />
      {isLoadingtopup_plan ? (
        <Loader />
      ) : (
        <View style={{flex: 1}}>
          <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
            <Text style={styles.Header_Text} allowFontScaling={false}>
              It's time to upgrade alert
            </Text>
            <UpgradePlanList data={upgradePlandata} onSelectPlan={onSelectPlan} />
          </ScrollView>
          {selectItem && (
            <View style={styles.bottomContainer}>
              <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
                <View style={styles.gradientStyle}>
                  {isLoad ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <TouchableOpacity onPress={onPressNext}>
                      <Text allowFontScaling={false} style={[styles.buttonText]}>
                        Proceed with ₹ {addCommaToCurrency(selectItem?.price)}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </LinearGradient>
            </View>
          )}
        </View>
      )}
    </MainContainer>
  );
};
export default React.memo(UpGradePlanScreen);
