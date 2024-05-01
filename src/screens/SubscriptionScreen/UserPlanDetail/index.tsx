import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import styles from './styles';
import MainContainer from '../../../Components/MainContainer';
import {ROUTE_NAME} from '../../../Constants/enums';
import {navigation} from '../../../Navigation/NavigationService';
import {Loader} from '../../../Components/Loader';
import {user_subscription} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import SubscriptionPlanList from '../../../Components/FlatList/SubscriptionPlanList';
import BackWithCenterIcons from '../../../Components/BackButton/BackWithCenterIcons';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserPlanDetailScreenProps {
  //   navigation: any;
}
const UserPlanDetailScreen: FC<UserPlanDetailScreenProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {isuser_subscriptionSuccess, isLoadinguser_subs} = paymentData;

  const [userPlanDetail, setUserPlanDetail] = React.useState(); /// api plaan data response
  const [planListItem, setPlanListItem] = React.useState(null); /// plan listing item

  useEffect(() => {
    const GetSubsPlan = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(user_subscription({userid: userid}));
      }
    };
    GetSubsPlan();
  }, [isFocused]);
  useEffect(() => {
    if (isuser_subscriptionSuccess?.response) {
      setUserPlanDetail(isuser_subscriptionSuccess?.response);
    }
  }, [isuser_subscriptionSuccess]);

  const onPressNext = () => {
    navigation(ROUTE_NAME.UPGRADE_PLAN_SCREEN);
  };

  useEffect(() => {
    setPlanListItem(isuser_subscriptionSuccess?.response?.plan_id?.plan_description.split(', '));
  }, [isuser_subscriptionSuccess, isFocused]);
  return (
    <MainContainer>
      <BackWithCenterIcons />
      {isLoadinguser_subs ? (
        <Loader />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
          <Text style={styles.Header_Text}>Your plan/alert</Text>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={[styles.Plan_1View]}>
              <View style={styles.monthView}>
                <Text style={styles.Text_month}>
                  ₹{userPlanDetail?.plan_id?.price}/{userPlanDetail?.plan_id?.interval}{' '}
                  {userPlanDetail?.plan_id?.interval_unit}
                </Text>
              </View>
              <Text style={styles.txt_Firstday}>{userPlanDetail?.plan_id?.name}</Text>
            </View>
            <View style={[styles.Plan_1View]}>
              <View style={styles.monthView}>
                <Text style={styles.Text_month}>Alerts</Text>
              </View>
              <Text style={styles.txt_Firstday}>12344</Text>
            </View>
          </View>
          <Text style={styles.Text_TryPrem}>Your Premium plan</Text>
          <SubscriptionPlanList data={planListItem} />
          <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
            <TouchableOpacity style={styles.gradientStyle} onPress={onPressNext}>
              <Text allowFontScaling={false} style={[styles.buttonText]}>
                Upgrade Alert
              </Text>
            </TouchableOpacity>
          </LinearGradient>
          <Text style={styles.textDesc}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s, when anspecimen book.
          </Text>
          <Text style={styles.textTermsCon}>Terms And Conditions / Privacy Policy</Text>
        </ScrollView>
      )}
    </MainContainer>
  );
};
export default UserPlanDetailScreen;
