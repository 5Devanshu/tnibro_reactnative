import React, {FC, useEffect, useState} from 'react';
import {Text, TouchableOpacity, ScrollView, View} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import {COLORS, ROUTE_NAME, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import styles from './styles';
import LinearGradient from 'react-native-linear-gradient';
import BackWithCenterIcons from '../../../Components/BackButton/BackWithCenterIcons';
import {Loader} from '../../../Components/Loader';
import {topup_plan} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import UpgradePlanList from '../../../Components/FlatList/UpgradePlanList';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UpGradePlanScreenProps {
  //   navigation: any;
}
const UpGradePlanScreen: FC<UpGradePlanScreenProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const paymentData = useSelector(state => state.CreateSubscSlice);

  const {istopup_planSuccess, isLoadingtopup_plan} = paymentData;
  const [upgradePlandata, setUpgradePlanData] = useState([]);
  // console.log('upgradePlandata', upgradePlandata);
  const [selectItem, setSelectItem] = useState();
 console.log("selectItem",selectItem)
  useEffect(() => {
    const getDATA = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(topup_plan({userid: userid}));
      }
    };
    getDATA();
  }, [isFocused]);

  useEffect(() => {
    if (istopup_planSuccess?.response) {
      setUpgradePlanData(istopup_planSuccess?.response);
    }
  }, [istopup_planSuccess]);

  const onPressNext = () => {
    // navigation(ROUTE_NAME.PLAN_DETAIL_SCREEN, {selectPlanDetail: selectedItem});
  };

  const onSelectPlan = (item: any) => {
    console.log('item', item);
    setSelectItem(item);
  };
  return (
    <MainContainer>
      <BackWithCenterIcons />
      {isLoadingtopup_plan ? (
        <Loader />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
          <Text style={styles.Header_Text}>It’s time to upgrade alert</Text>
          <UpgradePlanList data={upgradePlandata} onSelectPlan={onSelectPlan} />
          {selectItem && (
            <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
              <TouchableOpacity style={styles.gradientStyle} onPress={onPressNext}>
                <Text allowFontScaling={false} style={[styles.buttonText]}>
                  Proceed with ₹{selectItem?.price}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          )}
        </ScrollView>
      )}
    </MainContainer>
  );
};
export default UpGradePlanScreen;
