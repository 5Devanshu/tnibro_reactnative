import React, {FC, useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import {
  COLORS,
  ROUTE_NAME,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  styleBase,
} from '../../Constants/enums';
import styles from './styles';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {navigation, push} from '../../Navigation/NavigationService';
import {
  CreateSubscription,
  PaymentOrder,
  PaymentVerify,
  resetCoupon,
  resetSubscriptionState,
  resetTopup,
  subscription_plan,
} from '../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {Loader} from '../../Components/Loader';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UpdateProfileModal from '../../Components/Modal/UpdateProfileModal';
import {
  editProfileData,
  editProfileReset,
  getProfileData,
} from '../../apis/Onboarding/authenticationSlice';
import {WebPagesUrl} from '../../Constants/WebPageUrl';
import FONTS from '../../Constants/enums/Fonts';
import {ToastHandler} from '../../utils/utils';
import {RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET} from '@env';
import RazorpayCheckout from 'react-native-razorpay';
import UpdateProfileField from '../../Components/Modal/UpdateProfileField';

interface SubscriptionScreenProps {
  //   navigation: any;
}
interface ItemType {
  coupon_code: string;
  final_report: object;
  final_amount: number;
}
const SubscriptionScreen: FC<SubscriptionScreenProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  let razorpayKeyId = RAZORPAY_KEY_ID;
  const currency = 'INR';

  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const {
    issubscription_planSuccess,
    isLoadingsubscription_plan,
    isCreateSubscSuccess,
    ispaymentOrderSuccess,
    isCreateSubscFail,
    isPaymentVerifySuccess,
    isLoading,
  } = paymentData;

  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess, profileLoader, editProfileLoader, editProfileSuccess} =
    authenticationData;

  const [couponcode, setCouponCode] = useState<ItemType | null>(null);
  const [planDetail, setPlanDetail] = useState(); /// api plaan data response
  const [selectPlan, setSelectPlan] = useState(null); // on click select plan
  const [planListItem, setPlanListItem] = useState(null); /// listing item
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isPaymentInProgress, setIsPaymentInProgress] = useState(false); // New state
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

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const showUpdateModal = () => {
    let isShow = false;
    if (getProfileSuccess?.email && getProfileSuccess?.username && getProfileSuccess?.phoneno) {
      return (isShow = true);
    }
    return (isShow = false);
  };

  
  useEffect(() => {
    const GetSubsPlan = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (isFocused) {
        dispatch(subscription_plan());
      }
    };
    GetSubsPlan();
  }, [isFocused]);

  useEffect(() => {
    if (issubscription_planSuccess?.response) {
      setPlanDetail(issubscription_planSuccess?.response);
    }
  }, [issubscription_planSuccess]);

  useEffect(() => {
    // show initally
    setSelectPlan(issubscription_planSuccess?.response?.[0]?.plan_code);
    setPlanListItem(issubscription_planSuccess?.response?.[0]?.plan_description.split(', '));
    setSelectedItem(issubscription_planSuccess?.response?.[0]);
  }, [issubscription_planSuccess, isFocused]);

  useEffect(() => {
    dispatch(resetTopup());
    dispatch(resetSubscriptionState());
    dispatch(editProfileReset());
    dispatch(resetCoupon());
  }, []);

  const onPressNext = async () => {
    let userid = await AsyncStorage.getItem('userId');

    if (!showUpdateModal()) {
      setModalVisible(true);
    } else {
      if (userid) {
        dispatch(
          CreateSubscription({
            userid: userid,
            plan_id: selectedItem?.id,
            plan_code: selectedItem?.plan_code,
            user_coupon: couponcode?.response?.id || null,
          }),
        );
      }
    }
  };

  const onSubmitProfileDetail = async (values: any) => {
    AsyncStorage.getItem('userId').then(userId => {
      dispatch(
        editProfileData({
          userId: userId,
          request: values,
        }),
      );
    });
  };

  useEffect(() => {
    const handleSubscription = async () => {
      if (editProfileSuccess === 'success') {
        try {
          setModalVisible(false);
          const userId = await AsyncStorage.getItem('userId');
          if (userId) {
            dispatch(
              CreateSubscription({
                userid: userId,
                plan_id: selectedItem?.id,
                plan_code: selectedItem?.plan_code,
                user_coupon: couponcode?.response?.id || null,
              }),
            );
          }
          setTimeout(() => {
            dispatch(editProfileReset());
          }, 2000);
        } catch (error) {
          console.error('Failed to get user ID:', error);
        }
      }
    };

    handleSubscription();
  }, [editProfileSuccess === 'success']);

  const NET_PAYABLE_AMOUNT = couponcode?.final_report?.final_amount
    ? couponcode?.final_report?.final_amount
    : selectedItem?.price;

  const handlePaymentOrder = async () => {
    let userid = await AsyncStorage.getItem('userId');
    dispatch(
      PaymentOrder({
        userid: userid,
        amount: NET_PAYABLE_AMOUNT,
        plan_type: selectedItem?.plan_code,
        paymentmode: 'online',
        currency: 'INR',
      }),
    );
    setIsPaymentInProgress(true);
  };
  useEffect(() => {
    if (isCreateSubscSuccess?.response && !isPaymentInProgress) {
      handlePaymentOrder();
    }
  }, [isCreateSubscSuccess?.response, setIsPaymentInProgress]);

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
        image: 'https://stockyaari.s3.ap-south-1.amazonaws.com/Payment/stockyaari_logo.jpg',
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
            plan_id: selectedItem?.id,
            start_date: current_term_starts_at,
            billing_date: next_billing_at,
          };
          dispatch(PaymentVerify({...dataobj, ...paymentObj}));
          navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, {status: true});
          setIsPaymentInProgress(false);
        })
        .catch(error => {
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
          setIsPaymentInProgress(false);
        });
    } catch (e) {
      console.log('error', e);
      setIsPaymentInProgress(false);
    }
  };
  useEffect(() => {
    if (ispaymentOrderSuccess?.response && isPaymentInProgress) {
      handleVerifyPlayment();
    }
  }, [ispaymentOrderSuccess?.response, isPaymentInProgress]);

  const PlanContainer = ({item}) => {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#4BD673', '#2E8447']} style={styles.gradientBorder}>
          <View style={styles.innerContainer}>
            <Text
              style={{
                color: '#393939',
                fontSize: normalizeFont(37.176),
                fontFamily: FONTS.RobotoBlack,
                textAlign: 'center',
              }}>
              ₹{item?.[0]?.price}/-{' '}
              <Text
                style={{
                  color: '#017F38',
                  fontSize: normalizeFont(37.176),
                  fontFamily: FONTS.RobotoBold,
                }}>
                Yearly
              </Text>
            </Text>
            <View style={[styleBase.inRow, styleBase.inCenter]}>
              <Text style={styles.txttotalamount} allowFontScaling={false}>
                ₹10000
              </Text>
              <LinearGradient
                colors={['#4BD874', '#2E8447']}
                style={{marginHorizontal: 15, borderRadius: 5}}>
                <View style={styles.offerView}>
                  <Text style={styles.offertxt} allowFontScaling={false}>
                    65%
                    <Text style={styles.offertxtoff} allowFontScaling={false}>
                      OFF
                    </Text>
                  </Text>
                </View>
              </LinearGradient>
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };
  const CenterContent = () => {
    return (
      <View style={{marginTop: scaleHeight(20)}}>
        <Text style={styles.mainheader} allowFontScaling={false}>
          Join Premium Now
        </Text>
        <Text style={styles.centermessage} allowFontScaling={false}>
          <Text style={{fontWeight: '900'}}>30 Days </Text>100%{'\n'}Guaranteed
          <Text style={{fontWeight: '900', color: '#017F38'}}> Refund</Text>
        </Text>
        <Text style={styles.lastMessage} allowFontScaling={false}>
          "No Questions will be asked !"
        </Text>
      </View>
    );
  };

  const RenderNewPlans = ({item, index, length}) => {
    const isFirstItem = index === 0;
    const isLastItem = index === length - 1;
    return (
      <View
        style={[
          styles.planContainer,
          {backgroundColor: index % 2 === 0 ? '#fff' : '#CCFFCE'},
          isFirstItem && styles.firstItem,
          isLastItem && styles.lastItem,
        ]}>
        <Image source={IMAGES.tickicon_Image} style={styles.tickIcon} />
        <Text style={styles.PremiumPlan} allowFontScaling={false}>
          {item}
        </Text>
      </View>
    );
  };

  return (
    <MainContainer bgColor="#fff">
      {isLoadingsubscription_plan ? (
        <Loader />
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
            <View style={styleBase.inrowspaceBetween}>
              <Text allowFontScaling={false} style={styles.Header_Text}>
                Subscription
              </Text>
              <View style={{position: 'absolute', right: 0, alignItems: 'center'}}>
                <TouchableOpacity
                  onPress={() => {
                    navigation(ROUTE_NAME.SUBSCRIPTION_HISTORY);
                  }}>
                  <Image source={IMAGES.HISTORY_ICON} style={styles.historyicon} />
                </TouchableOpacity>
              </View>
            </View>
            <CenterContent />
            <PlanContainer item={planDetail} />
            <Text style={styles.txtunlock}>
              Unlock all the power of this mobile tool and enjoy digital experience like never
              before!
            </Text>
            <FlatList
              data={planListItem}
              renderItem={({item, index}) => (
                <RenderNewPlans item={item} index={index} length={planListItem.length} />
              )}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={{
                borderWidth: 1,
                borderColor: '#4BD874',
                borderRadius: scaleWidth(12),
                marginTop: scaleHeight(30),
              }}
            />
            <TouchableOpacity
              onPress={() => {
                dispatch(resetCoupon());
                setCouponCode(null);
                navigation(ROUTE_NAME.COUPON_SCREEN, {
                  setCouponCode: setCouponCode,
                  selectPlanDetail: selectedItem,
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
                    style={{fontSize: 12, color: COLORS.gray, fontFamily: FONTS.RobotoRegular}}
                    onPress={() => {
                      dispatch(resetCoupon());
                      setCouponCode(null);
                    }}>
                    REMOVE
                  </Text>
                )}
              </View>
            </TouchableOpacity>
            <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
              <TouchableOpacity onPress={onPressNext}>
                <View style={styles.gradientStyle}>
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text allowFontScaling={false} style={[styles.buttonText]}>
                      Pay now ₹{NET_PAYABLE_AMOUNT}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            </LinearGradient>
            <Text
              style={{
                marginTop: scaleHeight(30),
                textAlign: 'center',
                fontSize: normalizeFont(9),
                marginBottom: scaleHeight(40),
                color: '#000',
              }}
              allowFontScaling={false}>
              By placing this order, you agree to our{' '}
              <Text
                style={{fontFamily: FONTS.RobotoBold}}
                onPress={() => {
                  navigation(ROUTE_NAME.WEB_VIEW_PAGE, {
                    uri: `${WebPagesUrl.TERMS_OF_USE}`,
                  });
                }}>
                Terms of Service, Refund Policy, Disclaimer
              </Text>
              and{' '}
              <Text
                style={{fontFamily: FONTS.RobotoBold}}
                onPress={() => {
                  navigation(ROUTE_NAME.WEB_VIEW_PAGE, {
                    uri: `${WebPagesUrl.PRIVACY_POLICY}`,
                  });
                }}>
                Privacy Policy
              </Text>
              . Your subscription will auto-renew unless you cancel your subscription at least 24
              hours before the current term expires.
            </Text>
          </ScrollView>
          {!showUpdateModal() && (
            <UpdateProfileField
              isVisible={modalVisible}
              onClose={handleCloseModal}
              onSubmit={onSubmitProfileDetail}
            />
          )}
        </>
      )}
    </MainContainer>
  );
};
export default React.memo(SubscriptionScreen);
