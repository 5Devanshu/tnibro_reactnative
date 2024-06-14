import React, {FC, useEffect, useState} from 'react';
import {Text, TouchableOpacity, ScrollView, View, Alert, Button} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import {
  COLORS,
  DRAWER_ROUTE_NAME,
  ROUTE_NAME,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../../../Constants/enums';
// import styles;
import LinearGradient from 'react-native-linear-gradient';
import BackWithCenterIcons from '../../../Components/BackButton/BackWithCenterIcons';
import {Loader} from '../../../Components/Loader';
import {
  available_coupons,
  coupon_validation,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';

import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import styles from './styles';
import {TextInput} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CouponList from '../../../Components/FlatList/CouponList';
import {navigation, popToBack} from '../../../Navigation/NavigationService';

interface CouponScreenProps {
  //   navigation: any;
  route: any;
}

const CouponScreen: FC<CouponScreenProps> = ({route}) => {
  const {setCouponCode, selectPlanDetail} = route.params;
  // console.log('selectPlanDetail', selectPlanDetail);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {
    isLoads,
    isavailable_couponsSuccess,
    isavailable_couponsFail,
    iscoupon_validationSuccess,
    iscoupon_validationFail,
  } = paymentData;
  const [couponCode, setCouponCodee] = React.useState('');
  useEffect(() => {
    const getDATA = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(available_coupons({userid: userid}));
      }
    };
    getDATA();
  }, [isFocused]);

  const onPressCoupon = (item: any) => {
    dispatch(
      coupon_validation({
        coupon_code: item?.coupon_code,
        plan_id: selectPlanDetail?.id,
      }),
    );
  };
  const onPressField = (item: any) => {
    dispatch(
      coupon_validation({
        coupon_code: item,
        plan_id: selectPlanDetail?.id,
      }),
    );
  };
  useEffect(() => {
    try {
      if (iscoupon_validationSuccess?.response) {
        setCouponCode(iscoupon_validationSuccess);
        popToBack();
      }
    } catch (error) {
      console.error('Error in useEffect:', error);
    }
  }, [iscoupon_validationSuccess]);

  return (
    <MainContainer>
      <BackWithCenterIcons />
      {isLoads ? (
        <Loader />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
          <Text style={styles.Header_Text} allowFontScaling={false}>
            Apply Coupon
          </Text>
          <View style={styles.container}>
            <TextInput
              style={styles.input}
              allowFontScaling={false}
              onChangeText={text => setCouponCodee(text)}
              value={couponCode}
              placeholder="Enter Coupon Code"
              placeholderTextColor="gray"
              autoCorrect={false}
            />
            <Text
              onPress={() => {
                onPressField(couponCode);
              }}
              allowFontScaling={false}
              style={{color: '#444', letterSpacing: 0.5, fontSize: 15}}>
              APPLY
            </Text>
          </View>
          <CouponList
            data={isavailable_couponsSuccess && isavailable_couponsSuccess?.response}
            onPressCoupon={onPressCoupon}
          />
        </ScrollView>
      )}
    </MainContainer>
  );
};
export default React.memo(CouponScreen);
