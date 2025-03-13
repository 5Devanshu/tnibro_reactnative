import React, { FC, useEffect, useState } from 'react';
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
  SafeAreaView,
} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import { COLORS, ROUTE_NAME, normalizeFont, scaleHeight, scaleWidth, styleBase } from '../../Constants/enums';
import styles from './styles';
import IMAGES from '../../Constants/enums/ImagesEnum';
import LinearGradient from 'react-native-linear-gradient';
import { goBack, navigation } from '../../Navigation/NavigationService';
import {
  PaymentOrder,
  PaymentVerify,
  resetCoupon,
  resetSubscriptionState,
  resetTopup,
  subscription_plan,
} from '../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import { Loader } from '../../Components/Loader';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  editProfileData,
  editProfileReset,
  getProfileData,
} from '../../apis/Onboarding/authenticationSlice';
import { ToastHandler } from '../../utils/utils';
import RazorpayCheckout from 'react-native-razorpay';
import UpdateProfileField from '../../Components/Modal/UpdateProfileField';
import SubscriptionAgreementText from '../../Components/DisclamerContainer/PrivacyPolicy';
import SubscriptionPlanContainer from './CustomComponent/SubscriptionPlanContainer';
import SubscriptionPrize from './CustomComponent/SubscriptionPrize';
import FeaturesList from './CustomComponent/FeaturesList';
import BillContainer from './CustomComponent/BillContainer';
import { addCommaToCurrency } from '../../utils/digitCommaSeparator';
import analytics from '@react-native-firebase/analytics';
import { RAZORPAY_INFORMATION } from '../../constants';
import BannerCarousel from '../HomeScreen/Banner';
import { AppEventsLogger } from 'react-native-fbsdk-next';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';

interface SubscriptionScreenProps {
  //   navigation: any;
  isShowBack?: boolean;
}
interface ItemType {
  coupon_code: string;
  final_report: object;
  final_amount: number;
}
const SubscriptionScreen: FC<SubscriptionScreenProps> = isShowBack => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  let razorpayKeyId = RAZORPAY_INFORMATION?.RAZORPAY_KEY_SECRET;
  const currency = 'INR';

  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const { issubscription_planSuccess, isLoadingsubscription_plan, ispaymentOrderSuccess, isLoading } =
    paymentData;

  const authenticationData = useSelector((state: any) => state.authentication);
  const { getProfileSuccess, profileLoader, editProfileLoader, editProfileSuccess } =
    authenticationData;

  const [couponcode, setCouponCode] = useState<ItemType | null>(null);
  const [planDetail, setPlanDetail] = useState(); /// api plaan data response
  const [selectPlan, setSelectPlan] = useState(null); // on click select plan code,
  const [planListItem, setPlanListItem] = useState(null); /// listing item  description (alerts,ads)
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isChecked, setIsChecked] = useState(true); // Track the checkbox state
  const [paymentVerified, setPaymentVerified] = useState(false);
  const [user_id, setUser_id] = useState(false);
  const toggleCheckbox = () => {
    setIsChecked(!isChecked); // Toggle the state when the checkbox is pressed
  };

  const getProfileDetails = async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');
      if (userId) {
        dispatch(getProfileData({ userId }));
        setUser_id(userId);
      }
    } catch (error) {
      console.error('Error fetching userId:', error);
    }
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
      setPlanDetail(issubscription_planSuccess?.response?.plans);
    }
  }, [issubscription_planSuccess]);

  useEffect(() => {
    // show initally
    setSelectPlan(
      issubscription_planSuccess?.response?.plans?.[0]?.data?.[0]?.plan_description.split(', '),
    );
    setPlanListItem(issubscription_planSuccess?.response?.plans?.[0]);
    setSelectedItem(issubscription_planSuccess?.response?.plans?.[0]?.data?.[0]);
  }, [issubscription_planSuccess, isFocused]);

  useEffect(() => {
    dispatch(resetTopup());
    dispatch(resetSubscriptionState());
    dispatch(editProfileReset());
    dispatch(resetCoupon());
  }, []);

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
  };
  const onPressNext = async () => {
    let userid = await AsyncStorage.getItem('userId');

    if (!showUpdateModal()) {
      setModalVisible(true);
    } else {
      setPaymentVerified(false); // Reset verification status
      handlePaymentOrder();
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
          handlePaymentOrder();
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

  const handleVerifyPlayment = async () => {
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
        theme: { color: '#53a20e' },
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
            plan_id: selectedItem?.id,
            user_coupon: couponcode?.response?.id || null,
            order_id: ispaymentOrderSuccess?.response?.id,
            razorpay_payment_id: data?.razorpay_payment_id,
            razorpay_signature: data?.razorpay_signature,
            transaction_id: ispaymentOrderSuccess?.user_payment_details?.id,
            start_date: ispaymentOrderSuccess?.user_payment_details?.payment_date,
            billing_date: ispaymentOrderSuccess?.user_payment_details?.payment_date,
            razorpay_order_id: data?.razorpay_order_id,
          };
          const paymentObj = {
            amount: ispaymentOrderSuccess?.user_payment_details?.amount,
          };
          dispatch(PaymentVerify({ ...dataobj, ...paymentObj }));
          AppEventsLogger.logEvent('thankyou_event_fb', {
            status: 'Success',
            amount: paymentObj.amount,
            timestamp: new Date().toISOString()
          });
          analytics().logEvent('thankyou_event', {
            status: 'Success',
            amount: paymentObj.amount,
            timestamp: new Date().toISOString()
          });
          setPaymentVerified(true);
          navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, { status: true });
        })
        .catch(error => {
          setSelectedItem(null);
          setCouponCode(null);
          setPaymentVerified(true);
          dispatch(resetSubscriptionState());
          if (Platform.OS === 'android') {
            ToastHandler(
              false,
              error?.error?.description ||
              'You may have cancelled the payment or there was a delay in response from the UPI app',
            );
          } else if (Platform.OS === 'ios') {
            ToastHandler(false, error?.description);
          }
          navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, { status: false });
        });
    } catch (e) {
      setSelectedItem(null);
      setCouponCode(null);
      dispatch(resetSubscriptionState());
    }
  };
  useEffect(() => {
    if (ispaymentOrderSuccess?.response && !paymentVerified) {
      handleVerifyPlayment();
    }
  }, [ispaymentOrderSuccess, paymentVerified]);
  const handleSubscriptionContainer = item => {
    setPlanListItem(item);
    setSelectedItem(item?.data?.[0]); ///used to show tick by default 1 box in price container
    setCouponCode(null);
    setSelectPlan(item?.data?.[0]?.plan_description.split(', '));
  };
  const handleubscriptionPrize = item => {
    setSelectPlan(item?.plan_description.split(', '));
    setSelectedItem(item);
    setCouponCode(null);
  };
  return (
    <>
      {user_id === '35821' ? (
        <SafeAreaView style={{ flex: 1,marginTop:10 }}>
          <TitleWithBackBtnHeader
            centerTitle={''}
            onPressBackArrow={() => goBack()}
          />
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Image source={IMAGES.HOME_SCREEN_ICON.PREMIUM_Icon} style={{ resizeMode: 'contain', width: 200, height: 200 }} />
            <Text style={{ fontSize: normalizeFont(26), }}>Coming Soon</Text>
          </View>
        </SafeAreaView>
      ) : <SafeAreaView style={{ flex: 1, backgroundColor: '#F4F5F7' }}>
        {isLoadingsubscription_plan ? (
          <Loader />
        ) : (
          <View style={{ flex: 1 }}>
            <View style={[styleBase.inrowspaceBetween, { paddingHorizontal: 20 }]}>
              {isShowBack && (
                <TouchableOpacity onPress={goBack}>
                  <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
                </TouchableOpacity>
              )}
              <Text allowFontScaling={false} style={styles.Header_Text}>
                Subscription Plans
              </Text>
              <View style={{ position: 'absolute', right: 25, alignItems: 'center' }}>
                <TouchableOpacity
                  onPress={() => {
                    navigation(ROUTE_NAME.SUBSCRIPTION_HISTORY);
                  }}>
                  <Image source={IMAGES.HISTORY_ICON} style={styles.historyicon} />
                </TouchableOpacity>
              </View>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* {false && <BannerCarousel height={120} carouselStyle={{ flex: 1, marginBottom: scaleHeight(10),marginTop:10}} bannerData={[{ "image": "https://stockyaaristaging.s3.ap-south-1.amazonaws.com/Banners/WAHMHlpd_6c6bf223-fdc7-4391-b260-8bfae779225f.jpg", "modified_at": "2025-02-21T12:03:24.623522Z", "redirect_url": "" }]} />} */}
              <View style={styles.scrollviewDe}>
                <FlatList
                  data={planDetail}
                  renderItem={({ item }) => (
                    <SubscriptionPlanContainer
                      item={item}
                      planListItem={planListItem}
                      handleSubscriptionContainer={handleSubscriptionContainer}
                      setSelectPlan={setSelectPlan}
                      setSelectedItem={setSelectedItem}
                      setCouponCode={setCouponCode}
                      selectedItem={selectedItem}
                      handleubscriptionPrize={handleubscriptionPrize}
                      selectPlan={selectPlan}
                    />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                  showsVerticalScrollIndicator={false}
                />
                {/* <ScrollView horizontal style={{}} showsHorizontalScrollIndicator={false}>
              <FlatList
                horizontal
                data={planListItem?.data}
                renderItem={({ item }) => (
                  <SubscriptionPrize
                    item={item}
                    setSelectPlan={setSelectPlan}
                    setSelectedItem={setSelectedItem}
                    setCouponCode={setCouponCode}
                    selectedItem={selectedItem}
                    handleubscriptionPrize={handleubscriptionPrize}
                  />
                )}
                keyExtractor={(item, index) => index.toString()}
                showsHorizontalScrollIndicator={false}
              />
            </ScrollView> */}
                {selectedItem?.is_coupon_visible && (
                  <TouchableOpacity
                    onPress={() => {
                      dispatch(resetCoupon());
                      setCouponCode(null);
                      navigation(ROUTE_NAME.COUPON_SCREEN, {
                        setCouponCode: setCouponCode,
                        selectPlanDetail: selectedItem,
                      });
                    }}>
                    <View style={styles.couponContainer}>
                      <View style={styleBase.inRow}>
                        <Image source={IMAGES.couponIcon} style={styles.couponIcon} />
                        <Text style={styles.textApplyCoupon} allowFontScaling={false}>
                          {couponcode?.response?.coupon_code
                            ? couponcode?.response?.coupon_code
                            : 'Apply Coupon Code'}
                        </Text>
                      </View>
                      {couponcode && (
                        <TouchableOpacity onPress={() => {
                          dispatch(resetCoupon());
                          setCouponCode(null);
                        }}>
                          <Image source={IMAGES.Cross} style={{ resizeMode: 'contain', height: 22, width: 22 }} />
                        </TouchableOpacity>

                      )}
                    </View>
                  </TouchableOpacity>
                )}
                <BillContainer
                  selectedItem={selectedItem}
                  couponcode={couponcode}
                  NET_PAYABLE_AMOUNT={NET_PAYABLE_AMOUNT}
                />

              </View>
            </ScrollView>
            <View style={styles.bottomContainer}>
              <View style={styles.bottominnercontainer}>
                <TouchableOpacity onPress={toggleCheckbox}>
                  {isChecked ? (
                    <Image source={IMAGES.ActiveCheck} style={styles.iconTick} />
                  ) : (
                    <Image source={IMAGES.InActiveCheck} style={styles.iconTick} />
                  )}
                </TouchableOpacity>
                <Text
                  style={{ fontSize: normalizeFont(12), color: '#151716', fontWeight: '500' }}
                  allowFontScaling={false}>
                  {' '}
                  I Agree To The Terms And Conditions
                </Text>
              </View>
              <TouchableOpacity style={{ backgroundColor: '#228B22', borderRadius: 9, height: 50, marginTop: 15, paddingTop: 5 }} onPress={onPressNext} disabled={!isChecked}>
                <View style={styles.gradientStyle}>
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text allowFontScaling={false} style={[styles.buttonText]}>
                      Pay  ₹ {addCommaToCurrency(NET_PAYABLE_AMOUNT)}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
              <SubscriptionAgreementText />
            </View>

            {!showUpdateModal() && (
              <UpdateProfileField
                isVisible={modalVisible}
                onClose={handleCloseModal}
                onSubmit={onSubmitProfileDetail}
              />
            )}
          </View>
        )}
      </SafeAreaView>}
    </>

  );
};
export default React.memo(SubscriptionScreen);
