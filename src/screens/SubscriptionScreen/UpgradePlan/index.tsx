import React, {FC, useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
  FlatList,
  Image,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import {COLORS, ROUTE_NAME, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import styles from './styles';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {navigation} from '../../../Navigation/NavigationService';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import BackWithCenterIcons from '../../../Components/BackButton/BackWithCenterIcons';
import {Loader} from '../../../Components/Loader';
import {useIsFocused} from '@react-navigation/native';
import {user_topup_plan} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import UpgradePlanList from '../../../Components/FlatList/UpgradePlanList';

interface UpGradePlanScreenProps {
  //   navigation: any;
}
const UpGradePlanScreen: FC<UpGradePlanScreenProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const paymentData = useSelector(state => state.CreateSubscSlice);

  const {isuser_topup_planSuccess, isLoadingtopup_plan} = paymentData;
  const [upgradePlandata, setUpgradePlanData] = useState([]);
  // console.log('upgradePlandata', upgradePlandata);

  useEffect(() => {
    const getDATA = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(user_topup_plan({userid: userid}));
      }
    };
    getDATA();
  }, [isFocused]);

  useEffect(() => {
    if (isuser_topup_planSuccess?.response) {
      setUpgradePlanData(isuser_topup_planSuccess?.response);
    }
  }, [isuser_topup_planSuccess]);

  const onPressNext = () => {
    // navigation(ROUTE_NAME.PLAN_DETAIL_SCREEN, {selectPlanDetail: selectedItem});
  };

  //   useEffect(() => {
  //     // show initally
  //     setPlanListItem(isuser_subscriptionSuccess?.response?.plan_id?.plan_description.split(', '));
  //   }, [isuser_subscriptionSuccess, isFocused]);

  const data = [
    {id: '1', title: 'Item 1'},
    {id: '2', title: 'Item 2'},
    {id: '3', title: 'Item 3'},
    // Add more items as needed
  ];
  return (
    <MainContainer>
      <BackWithCenterIcons />
      {isLoadingtopup_plan ? (
        <Loader />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
          <Text style={styles.Header_Text}>It’s time to upgrade alert</Text>
          <UpgradePlanList data={upgradePlandata} />
          <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
            <TouchableOpacity style={styles.gradientStyle} onPress={onPressNext}>
              <Text allowFontScaling={false} style={[styles.buttonText]}>
                Proceed with ₹200
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </ScrollView>
      )}
    </MainContainer>
  );
};
export default UpGradePlanScreen;
