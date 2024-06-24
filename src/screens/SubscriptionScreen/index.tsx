import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, Image, ScrollView} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import {COLORS, ROUTE_NAME, normalizeFont, styleBase} from '../../Constants/enums';
import styles from './styles';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {navigation, push} from '../../Navigation/NavigationService';
import {
  getSubscriptionPlan,
  subscription_plan,
} from '../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import BackWithCenterIcons from '../../Components/BackButton/BackWithCenterIcons';
import {Loader} from '../../Components/Loader';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SubscriptionPlanList from '../../Components/FlatList/SubscriptionPlanList';
import UpdateProfileModal from '../../Components/Modal/UpdateProfileModal';
import {getProfileData} from '../../apis/Onboarding/authenticationSlice';
import {WebPagesUrl} from '../../Constants/WebPageUrl';

interface SubscriptionScreenProps {
  //   navigation: any;
}
const SubscriptionScreen: FC<SubscriptionScreenProps> = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const {issubscription_planSuccess, isLoadingsubscription_plan} = paymentData;

  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess} = authenticationData;

  const [planDetail, setPlanDetail] = useState(); /// api plaan data response
  const [selectPlan, setSelectPlan] = useState(null); // on click select plan
  const [planListItem, setPlanListItem] = useState(null); /// listing item
  const [selectedItem, setSelectedItem] = useState(null);

  const [modalVisible, setModalVisible] = useState(false);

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
    push('Profile');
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
    if (!showUpdateModal()) {
      setModalVisible(true);
    }
  }, []);

  useEffect(() => {
    const GetSubsPlan = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        // dispatch(getSubscriptionPlan({userid: userid}));
      }
      if (isFocused) {
        dispatch(subscription_plan());
      }
    };
    GetSubsPlan();
  }, []);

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

  const onPress = (item: any) => {
    setSelectPlan(item?.plan_code);
    setPlanListItem(item?.plan_description.split(', '));
    setSelectedItem(item);
    //
  };
  const onPressNext = () => {
    if (!showUpdateModal()) {
      setModalVisible(true);
    } else {
      navigation(ROUTE_NAME.PLAN_DETAIL_SCREEN, {selectPlanDetail: selectedItem});
    }
    // navigation(ROUTE_NAME.PAYMENT_SUCCESS_SCREEN, {status: true});
  };

  const renderDetail = ({item}) => (
    <>
      <TouchableOpacity
        style={[
          styles.Plan_1View,
          {
            backgroundColor:
              selectPlan && selectPlan === item?.plan_code ? '#D0FFDD' : COLORS.white,
            borderColor:
              selectPlan && selectPlan === item?.plan_code ? '#059D38' : COLORS.borderGray,
            borderWidth: selectPlan && selectPlan === item?.plan_code ? 1 : 1,
          },
        ]}
        onPress={() => {
          onPress(item);
        }}>
        <View style={styles.monthView}>
          <Text allowFontScaling={false} style={styles.Text_month}>
            {item?.interval} {item?.interval_unit}
          </Text>
        </View>
        <View style={styles.plan2_container}>
          <Text allowFontScaling={false} style={styles.txt_Firstday}>
            {item?.description}
          </Text>
          <Text allowFontScaling={false} style={styles.text_12month}>
            ₹{item?.price}/{item?.interval}
            {item?.interval_unit}
          </Text>
        </View>
      </TouchableOpacity>
    </>
  );

  return (
    <MainContainer>
      <LinearGradient colors={['#DFFFE8', '#fff']} style={styles.graidentView1}>
        {/* <BackWithCenterIcons /> */}
        {!showUpdateModal() && (
          <UpdateProfileModal visible={modalVisible} onClose={handleCloseModal} />
        )}
        {isLoadingsubscription_plan ? (
          <Loader />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
            <View style={styleBase.inrowspaceBetween}>
              <Text allowFontScaling={false} style={styles.Header_Text}>
                Choose your plan
              </Text>
              <TouchableOpacity
                onPress={() => {
                  navigation(ROUTE_NAME.SUBSCRIPTION_HISTORY);
                }}>
                <Image source={IMAGES.HISTORY_ICON} style={styles.historyicon} />
              </TouchableOpacity>
            </View>
            <Image
              source={selectedItem?.interval === '12' ? IMAGES.jetImage : IMAGES.Aeroplane_Image}
              style={selectedItem?.interval === '12' ? styles.jetImage : styles.planeImage}
            />
            <Text allowFontScaling={false} style={styles.Text_TryPrem}>
              Try <Text style={{color: COLORS.PrimaryGreen}}>Stockyaari</Text> Premium plan
            </Text>
            <SubscriptionPlanList data={planListItem} />
            <FlatList data={planDetail} renderItem={renderDetail} keyExtractor={item => item.id} />
            <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
              <TouchableOpacity style={styles.gradientStyle} onPress={onPressNext}>
                <Text allowFontScaling={false} style={[styles.buttonText]}>
                  Next
                </Text>
              </TouchableOpacity>
            </LinearGradient>
            <View style={styles.Termandcondition}>
              <TouchableOpacity
                onPress={() => {
                  navigation(ROUTE_NAME.WEB_VIEW_PAGE, {
                    uri: `${WebPagesUrl.TERMS_OF_USE}`,
                  });
                }}>
                <Text
                  style={{color: COLORS.Black, fontSize: normalizeFont(14), fontWeight: '500'}}
                  allowFontScaling={false}>
                  Terms & Conditions
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  navigation(ROUTE_NAME.WEB_VIEW_PAGE, {
                    uri: `${WebPagesUrl.PRIVACY_POLICY}`,
                  });
                }}>
                <Text
                  style={{color: COLORS.Black, fontSize: normalizeFont(14), fontWeight: '500'}}
                  allowFontScaling={false}>
                  Privacy policy
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </LinearGradient>
    </MainContainer>
  );
};
export default React.memo(SubscriptionScreen);
