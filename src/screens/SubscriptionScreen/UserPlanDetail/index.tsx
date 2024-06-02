import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import styles from './styles';
import MainContainer from '../../../Components/MainContainer';
import {ROUTE_NAME, normalizeFont} from '../../../Constants/enums';
import {navigation} from '../../../Navigation/NavigationService';
import {Loader} from '../../../Components/Loader';
import {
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
    noDataFound,
    topup_payment_verifySuccess,
    getuserTopup,
    gettopUpLoading,
  } = paymentData;

  const [userPlanDetail, setUserPlanDetail] = React.useState(); /// api plaan data response
  const [planListItem, setPlanListItem] = React.useState(null); /// plan listing item
  // const [topupList, setTopUpList] = useState(null); /// user topup plan
  const topupList = isuser_topup_planSuccess && isuser_topup_planSuccess?.response;

  useEffect(() => {
    const GetSubsPlan = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(user_subscription({userid: userid}));
        dispatch(user_topup_plan({userid: userid}));
      }
    };
    if (isFocused) {
      GetSubsPlan();
    }
  }, [isFocused]);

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

  // useEffect(() => {
  //   if (topup_payment_verifySuccess) {
  //     setTopUpList(isuser_topup_planSuccess?.resposne);
  //   }
  // }, [topup_payment_verifySuccess]);

  const onPressNext = () => {
    navigation(ROUTE_NAME.UPGRADE_PLAN_SCREEN);
  };

  useEffect(() => {
    setPlanListItem(isuser_subscriptionSuccess?.response?.plan_id?.plan_description.split(', '));
  }, [isuser_subscriptionSuccess, isFocused]);
  return (
    <MainContainer>
      {isLoadinguser_subs ? (
        <Loader />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
          <Text allowFontScaling={false} style={styles.Header_Text}>
            Your plan/alert
          </Text>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={[styles.Plan_1View]}>
              <View style={styles.monthView}>
                <Text allowFontScaling={false} style={styles.Text_month}>
                  ₹{userPlanDetail?.plan_id?.price}/{userPlanDetail?.plan_id?.interval}
                  {userPlanDetail?.plan_id?.interval_unit}
                </Text>
              </View>
              <Text allowFontScaling={false} style={styles.txt_Firstday}>
                {userPlanDetail?.plan_id?.name}
              </Text>
            </View>
            <View style={[styles.Plan_1View]}>
              <View style={styles.monthView}>
                <Text allowFontScaling={false} style={styles.Text_month}>
                  Alerts
                </Text>
              </View>
              <Text allowFontScaling={false} style={styles.txt_Firstday}>
                {userPlanDetail?.consumed_alerts}/{userPlanDetail?.total_alert}
              </Text>
            </View>
          </View>
          <Text allowFontScaling={false} style={styles.Text_TryPrem}>
            Your Premium plan
          </Text>
          <SubscriptionPlanList data={planListItem} />
          {getuserTopup && getuserTopup?.response.length > 0 ? (
            <View>
              <Text
                allowFontScaling={false}
                style={{
                  color: '#2B2B2B',
                  fontSize: normalizeFont(18),
                  fontWeight: '600',
                  marginBottom: 22,
                  marginTop: 5,
                }}>
                Your Top up Plans
              </Text>
              <UserTopUpList data={topupList} />
            </View>
          ) : (
            <></>
          )}
          <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
            <TouchableOpacity style={styles.gradientStyle} onPress={onPressNext}>
              <Text allowFontScaling={false} style={[styles.buttonText]}>
                Upgrade Alert
              </Text>
            </TouchableOpacity>
          </LinearGradient>
          <Text allowFontScaling={false} style={styles.textDesc}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s, when anspecimen book.
          </Text>
          <Text allowFontScaling={false} style={styles.textTermsCon}>
            Terms And Conditions / Privacy Policy
          </Text>
        </ScrollView>
      )}
    </MainContainer>
  );
};
export default React.memo(UserPlanDetailScreen);
