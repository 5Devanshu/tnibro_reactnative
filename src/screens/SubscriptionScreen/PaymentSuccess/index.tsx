import React, {useEffect} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {
  COLORS,
  DRAWER_ROUTE_NAME,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../../../Constants/enums';
import {navigation} from '../../../Navigation/NavigationService';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch} from 'react-redux';
import {resetSubscriptionState} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';

const PaymentSuccessScreen: React.FC = props => {
  const status = props.route.params.status ?? false;
  const dispatch = useDispatch();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (status === 'true') {
        navigation(DRAWER_ROUTE_NAME.USER_PLAN_DETAIL);
      } else {
        navigation('Stocks');
      }
    }, 5000);

    // Clear timeout on unmount to avoid memory leaks
    return () => clearTimeout(timeout);
  }, [navigation]);

  useEffect(() => {
    dispatch(resetSubscriptionState());
  }, []);

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Image
        source={status ? IMAGES.paymentSuccess : IMAGES.paymentfail}
        style={{height: scaleHeight(200), width: scaleWidth(200)}}
      />
      <Text
        style={{
          color: '#494949',
          fontSize: normalizeFont(20),
          fontWeight: '800',
          marginTop: scaleHeight(10),
        }}>
        {status ? `Thanks for Paying!` : 'Payment Failed!'}
      </Text>
      <Text
        style={{
          color: '#494949',
          fontSize: normalizeFont(14),
          fontWeight: '700',
          marginTop: scaleHeight(10),
          textAlign: 'center',
          marginHorizontal: scaleWidth(30),
        }}>
        {status
          ? `Your payment has been successfully processed. We appreciate your business.`
          : `Sorry, We can't complete your purchase at this time`}
      </Text>
      {status ?? (
        <TouchableOpacity
          onPress={() => {
            navigation(DRAWER_ROUTE_NAME.USER_PLAN_DETAIL);
          }}>
          <Text style={{color: '#2DBECE', marginTop: scaleHeight(20), fontSize: normalizeFont(18)}}>
            Done
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default PaymentSuccessScreen;
