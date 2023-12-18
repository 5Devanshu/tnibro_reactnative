import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums/Dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Dimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {loginReset} from '../../../apis/Onboarding/authenticationSlice';

interface DeactiveSubmitProps {
  navigation: any;
  route: any;
}

const DeactiveSubmit: React.FC<DeactiveSubmitProps> = ({navigation, route}) => {
  let timeout = null;
  const {height} = Dimensions.get('window');
  //   const Checked_Data = route.params;
  const dispatch = useDispatch();

  const removeLocalStorage = () => {
    AsyncStorage.removeItem('accessToken');
    AsyncStorage.removeItem('activeSymbol');
    AsyncStorage.removeItem('emailVerified');
    // AsyncStorage.removeItem('selectedCountry');
    AsyncStorage.removeItem('userId');
    // AsyncStorage.removeItem('oneSignal_userId');
    AsyncStorage.removeItem('segment_Detail');
    AsyncStorage.removeItem('isverified');
  };

  const handleLogout = async () => {
    await removeLocalStorage();
    dispatch(loginReset());
    setTimeout(() => {
      navigation.push('Splash');
    }, 1000);
  };
  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : ''}
      enabled
      keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
      <ScrollView
        style={styles.flex}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.safeArea}>
          {/* <View style={styles.backButton_containe}>
          </View> */}
          <View style={styles.content}>
            <Text allowFontScaling={false} style={styles.headline}>Your account is deactivated</Text>
            {/* <Text style={styles.title}>
              Your account has been deactivated. We appreciate your time with us and hope to welcome
              you back soon. To access your account again, simply login again. If you have any
              questions or need assistance, feel free to contact our support team.
            </Text> */}
            <Text allowFontScaling={false} style={styles.title}>
              Your account has been deleted. We appreciate your time with us and hope to welcome you
              back soon. To access your account again, simply log in using your user ID and
              password. If you have any questions or need assistance, feel free to contact our
              support team.
            </Text>

            <View style={{marginTop: 44, marginBottom: 58}}>
              <Pressable style={styles.VerifyBtn} onPress={() => handleLogout()}>
                <Text allowFontScaling={false} style={styles.VerifyBtnLbl}>Okay</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
  },
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainCon: {
    backgroundColor: '#E5FFED',
    flex: 1,
    marginBottom: 200,
  },
  safeArea: {
    backgroundColor: '#E5FFED',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  backButton_containe: {
    marginTop: Platform.OS === 'ios' ? 60 : 30,
    marginHorizontal: 32,
  },
  hitslop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIcon: {
    height: scaleHeight(30),
    width: 30,
  },
  content: {
    position: 'relative',
    marginHorizontal: 30,
    marginTop: Platform.OS === 'ios' ? 60 : 30,
    // marginHorizontal: 32,
  },
  headline: {
    marginTop: scaleHeight(28),
    color: '#000',
    fontSize: normalizeFont(24),
    fontWeight: '700',
  },
  title: {
    color: '#5D6166',
    fontSize: normalizeFont(14),
    fontWeight: '400',
    marginTop: scaleHeight(16),
    marginBottom: 30,
  },
  label: {
    color: '#5D6166',
    fontSize: normalizeFont(14),
    fontWeight: '400',
  },
  otpInput: {
    height: scaleHeight(70),
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeinputfield: {
    color: '#5D6166',
    fontWeight: '400',
    fontSize: normalizeFont(24),
    backgroundColor: '#FFFFFF',
  },
  VerifyBtn: {
    backgroundColor: '#339502',
    borderRadius: 16,
    alignSelf: 'center',
  },
  VerifyBtnLbl: {
    textAlign: 'center',
    fontSize: normalizeFont(16),
    color: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 78,
  },
  danger: {
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
    fontFamily: 'Montreal-Light',
  },
});

export default DeactiveSubmit;
