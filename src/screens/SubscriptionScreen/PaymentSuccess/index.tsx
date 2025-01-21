import React, {useEffect} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import {navigation, push} from '../../../Navigation/NavigationService';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch} from 'react-redux';
import {
  resetCoupon,
  resetSubscriptionState,
  resetTopup,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {useIsFocused} from '@react-navigation/native';
import styles from './styles';
import {editProfileReset} from '../../../apis/Onboarding/authenticationSlice';

const PaymentSuccessScreen: React.FC = props => {
  const status = props.route.params.status;

  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (status === true) {
        push('DrawerNavigation');
      } else {
        push('DrawerNavigation');
      }
    }, 5000);
    return () => clearTimeout(timeout);
  }, [push]);

  useEffect(() => {
    if (isFocused) {
      dispatch(resetTopup());
      dispatch(resetSubscriptionState());
      dispatch(editProfileReset());
      dispatch(resetCoupon());
    }
  }, [isFocused]);
  const onPessDone = () => {
    dispatch(resetTopup());
    dispatch(resetSubscriptionState());
    dispatch(editProfileReset());
    dispatch(resetCoupon());
    push('DrawerNavigation');
  };
  return (
    <View style={styles.container}>
      <Image
        source={status ? IMAGES.paymentSuccess : IMAGES.paymentfail}
        style={styles.paymentstatueicon}
      />
      <Text style={styles.paymentstatue} allowFontScaling={false}>
        {status ? `Thanks for Paying!` : 'Payment Failed!'}
      </Text>
      <Text style={styles.paymentDesc} allowFontScaling={false}>
        {status
          ? `Your payment has been successfully processed. We appreciate your business.`
          : `Sorry, We can't complete your purchase at this time`}
      </Text>
      <TouchableOpacity onPress={onPessDone}>
        <Text style={styles.txtDone} allowFontScaling={false}>
          Done
        </Text>
      </TouchableOpacity>
      <Text
        style={{
          color: '#000',
          textAlign: 'center',
          fontSize: normalizeFont(15),
          marginHorizontal: 10,
          marginTop: 10,
        }}>
        Please <Text style={{fontWeight: '800'}}>restart</Text> your app for better performance!
      </Text>
    </View>
  );
};

export default React.memo(PaymentSuccessScreen);
