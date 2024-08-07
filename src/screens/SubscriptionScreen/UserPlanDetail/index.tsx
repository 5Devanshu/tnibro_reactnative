import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView, Image} from 'react-native';
import styles from './styles';
import MainContainer from '../../../Components/MainContainer';
import {ROUTE_NAME, normalizeFont, scaleHeight, styleBase} from '../../../Constants/enums';
import {navigation, push} from '../../../Navigation/NavigationService';
import {Loader} from '../../../Components/Loader';
import {
  Topup_plan,
  user_subscription,
  user_topup_plan,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import SubscriptionPlanList from '../../../Components/FlatList/SubscriptionPlanList';
import BackWithCenterIcons from '../../../Components/BackButton/BackWithCenterIcons';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UserTopUpList from '../../../Components/FlatList/TopupList';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import UpdateProfileModal from '../../../Components/Modal/UpdateProfileModal';
import {getProfileData} from '../../../apis/Onboarding/authenticationSlice';

interface UserPlanDetailScreenProps {
  //   navigation: any;
}
const UserPlanDetailScreen: FC<UserPlanDetailScreenProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {
    isuser_subscriptionSuccess,
    isLoadinguser_subs,
    isuser_topup_planSuccess,
    getuserTopup,
    topup_plan_length,
  } = paymentData;
  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess} = authenticationData;
  const [userPlanDetail, setUserPlanDetail] = React.useState(); /// api plaan data response
  const [planListItem, setPlanListItem] = React.useState(null); /// plan listing item
  const [modalVisible, setModalVisible] = useState(false);

  // const [topupList, setTopUpList] = useState(null); /// user topup plan
  const topupList = isuser_topup_planSuccess && isuser_topup_planSuccess?.response;

  const GetSubsPlan = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(user_subscription({userid: userid}));
      dispatch(user_topup_plan({userid: userid}));
      dispatch(
        getProfileData({
          userId: userid,
        }),
      );
    }
  };
  useEffect(() => {
    if (isFocused) {
      GetSubsPlan();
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
    if (isuser_subscriptionSuccess?.response) {
      setUserPlanDetail(isuser_subscriptionSuccess?.response);
    }
  }, [isuser_subscriptionSuccess]);

  // useEffect(() => {
  //   if (isuser_topup_planSuccess?.response) {
  //     setTopUpList(isuser_topup_planSuccess?.resposne);
  //   }
  // }, [isuser_topup_planSuccess?.response]);
  const showUpdateModal = () => {
    let isShow = false;
    if (getProfileSuccess?.email && getProfileSuccess?.username && getProfileSuccess?.phoneno) {
      return (isShow = true);
    }
    return (isShow = false);
  };
  const handleCloseModal = () => {
    push('Profile');
    setModalVisible(false);
  };

  const onPressNext = () => {
    if (!showUpdateModal()) {
      setModalVisible(true);
    } else {
      navigation(ROUTE_NAME.UPGRADE_PLAN_SCREEN);
    }
  };

  useEffect(() => {
    setPlanListItem(isuser_subscriptionSuccess?.response?.plan_id?.plan_description.split(', '));
  }, [isuser_subscriptionSuccess, isFocused]);
  return (
    <MainContainer>
      <LinearGradient colors={['#DFFFE8', '#fff']} style={styles.graidentView1}>
        {isLoadinguser_subs ? (
          <Loader />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
            {!showUpdateModal() && (
              <UpdateProfileModal visible={modalVisible} onClose={handleCloseModal} />
            )}
            <View style={[styleBase.inrowspaceBetween, {width: '100%'}]}>
              <Text allowFontScaling={false} style={styles.Header_Text}>
                My Current Plan Details
              </Text>
              <TouchableOpacity
                onPress={() => {
                  navigation(ROUTE_NAME.SUBSCRIPTION_HISTORY);
                }}>
                <Image source={IMAGES.HISTORY_ICON} style={styles.historyicon} />
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                marginTop: scaleHeight(32),
              }}>
              <View style={[styles.Plan_1View, {width: '60%'}]}>
                <View style={styles.monthView}>
                  <Text allowFontScaling={false} style={styles.Text_month}>
                    ₹{userPlanDetail?.plan_id?.price}/{userPlanDetail?.plan_id?.interval}
                    {userPlanDetail?.plan_id?.interval_unit}
                  </Text>
                </View>
                <Text allowFontScaling={false} style={styles.txt_Firstday} numberOfLines={2}>
                  {userPlanDetail?.plan_id?.name}
                </Text>
              </View>
              {/* <View style={{width: 10, borderColor: '#fff', borderWidth: 10}} /> */}
              <View style={[styles.Plan_1View, {width: '35%'}]}>
                <View style={styles.monthView}>
                  <Text allowFontScaling={false} style={styles.Text_month}>
                    Alerts
                  </Text>
                </View>
                <Text allowFontScaling={false} style={styles.txt_Firstday}>
                  {userPlanDetail?.subscription_consume_alert}/
                  {userPlanDetail?.subscription_alerts_left}
                </Text>
              </View>
            </View>
            <Text allowFontScaling={false} style={styles.Text_TryPrem}>
              Your Premium plan
            </Text>
            <SubscriptionPlanList data={planListItem} />
            {getuserTopup && getuserTopup?.response.length > 0 ? (
              <UserTopUpList data={topupList} />
            ) : (
              <></>
            )}
            {topup_plan_length > 0 && (
              <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
                <TouchableOpacity style={styles.gradientStyle} onPress={onPressNext}>
                  <Text allowFontScaling={false} style={[styles.buttonText]}>
                    Upgrade Plan
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            )}
          </ScrollView>
        )}
      </LinearGradient>
    </MainContainer>
  );
};
export default React.memo(UserPlanDetailScreen);
