import React, {useEffect} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import {navigation, push} from '../../../Navigation/NavigationService';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch} from 'react-redux';
import {
  resetSubscriptionState,
  resetTopup,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {useIsFocused} from '@react-navigation/native';
import styles from './styles';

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
      console.log('RESET_CLEANSTATE');
      dispatch(resetTopup());
      dispatch(resetSubscriptionState());
    }
  }, [isFocused]);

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
      <TouchableOpacity
        onPress={() => {
          push('DrawerNavigation');
        }}>
        <Text style={styles.txtDone} allowFontScaling={false}>
          Done
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(PaymentSuccessScreen);
