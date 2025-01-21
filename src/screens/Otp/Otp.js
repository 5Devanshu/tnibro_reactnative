import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
  Image,
  Platform,
  ImageBackground,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

import OTPInputView from '@twotalltotems/react-native-otp-input';
import {useDispatch, useSelector} from 'react-redux';
import {
  loginReset,
  loginWithPhone,
  uploadFcmToken,
  verifyOtp,
} from '../../apis/Onboarding/authenticationSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import IMAGES from '../../Constants/enums/ImagesEnum';
import DeviceInfo from 'react-native-device-info';
import {ActivationVerify, loginActivation} from '../../apis/Onboarding/ActivationSlice';
import Toast from 'react-native-toast-message';
import { scaleWidth } from '../../Constants/enums/Dimensions';

let timeout = null;
export default function Otp({navigation, route}) {
  const dispatch = useDispatch();
  const {referred_by, isphoneno} = route?.params;
  const authenticationData = useSelector(state => state.authentication);
  const {
    isSignupSuccess,
    // signupData,
    isOtpVerifyError,
    isAccessToken,
    loader,
    usedPhone,
    isLoginWithPhoneSuccess,
    countrySelected,
    isOtpVerifySuccess,
  } = authenticationData;

  const activationIdData = useSelector(state => state.activationId);
  const {isaccountActivateSuccess, isactivationVerifySuccess, isactivationVerifyError} =
    activationIdData;

  const [deviceDetail, setDeviceDetail] = useState({
    getUniqueId: '',
    getDeviceName: '',
    getDeviceType: '',
  });
  const [otpCode, setOtpCode] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const handleVerifyOtp = () => {
    if (otpCode.length < 6) {
      setErrorMessage('OTP invalid');
    } else {
      if (isLoginWithPhoneSuccess?.Details) {
        dispatch(
          verifyOtp({
            session_id: isLoginWithPhoneSuccess?.Details,
            otp: otpCode,
            phoneno: `${isLoginWithPhoneSuccess?.phone}`,
            country: countrySelected,
            referred_by: referred_by,
          }),
        );
      } else if (isSignupSuccess?.Details) {
        dispatch(
          verifyOtp({
            session_id: isSignupSuccess?.Details,
            otp: otpCode,
            phoneno: `${isSignupSuccess?.phone}`,
            country: countrySelected,
            referred_by: referred_by,
          }),
        );
      } else {
        dispatch(
          ActivationVerify({
            session_id: isaccountActivateSuccess?.Details,
            otp: otpCode,
            phone: `91${isphoneno}`,
            action: 'activate',
          }),
        );
      }
    }
  };

  useEffect(() => {
    if (isAccessToken) {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        handleSession();
      }, 1000);
    }
  }, [isAccessToken]);

  const removeLocalStorage = () => {
    AsyncStorage.removeItem('selectedCountry');
  };
  const handleLogout = async () => {
    await removeLocalStorage();
    dispatch(loginActivation());
    dispatch(loginReset());
    navigation.push('Splash', {navigation: navigation}); //Splash  SelectCountry
  };

  useEffect(() => {
    if (isactivationVerifySuccess) {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        handleLogout();
      }, 1000);
    }
  }, [isactivationVerifySuccess]);

  const handleCodeFill = code => {
    setOtpCode(code.toString());
    if (code.toString().length === 6) {
      setErrorMessage('');
    }
  };

  const handleSession = async () => {
    try {
      await AsyncStorage.setItem('accessToken', isAccessToken);
      // navigation.push('Home');
      navigation.push('DrawerNavigation');
    } catch (error) {}
  };

  const onGoBack = () => {
    dispatch(loginReset());
    navigation.goBack();
  };

  const handleResend = values => {
    let requestBody = {
      phoneno: isLoginWithPhoneSuccess?.phone || usedPhone,
      country: countrySelected,
      referred_by: referred_by,
    };
    dispatch(loginWithPhone(requestBody));
  };
  const getDeviceInfo = async () => {
    const UniqueId = await DeviceInfo.getUniqueId();
    const deviceName = await DeviceInfo.getDeviceName();
    const DeviceType = await DeviceInfo.getDeviceType();
    setDeviceDetail({
      getUniqueId: UniqueId,
      getDeviceName: deviceName,
      getDeviceType: DeviceType,
    });
  };
  useEffect(() => {
    getDeviceInfo();
  }, []);
  useEffect(() => {
    if (isOtpVerifySuccess) {
      AsyncStorage.getItem('oneSignal_userId').then(oneSignal_userId => {
        dispatch(
          uploadFcmToken({
            userid: isOtpVerifySuccess?.response?.id,
            notify_token: oneSignal_userId,
            device_name: deviceDetail.getDeviceName,
            device_type: deviceDetail.getDeviceType,
            device_id: deviceDetail.getUniqueId,
          }),
        );
      });
    }
  }, [isOtpVerifySuccess]);
  return (
    <ScrollView style={{backgroundColor: '#fff'}}>
      <KeyboardAvoidingView behavior="position" style={styles.mainCon}>
        <View style={{padding: 20}}></View>
        <ImageBackground
          source={IMAGES.Tnibro_Back_Light}
          resizeMode="stretch"
          style={{
            flex: 1,
            paddingHorizontal: scaleWidth(30),
            backgroundColor: '#fff',
            marginTop: Platform.OS === 'ios' ? 40 : 0,
          }}>
          <View>
            <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
          </View>
          <View style={{bottom: 30}}>
            <View style={styles.container}>
              <Text allowFontScaling={false} style={styles.selectBtnTxt}>
                {CONSTANT_TEXT.VERIFY_OTP}
              </Text>
              <View style={styles.forgotDes}>
                <Text allowFontScaling={false} style={[styles.forgotDesLbl, {marginTop: 20}]}>
                  {CONSTANT_TEXT.PLEASE_ENTER_CODE}
                </Text>
                <Text allowFontScaling={false} style={styles.forgotDesLbl}>
                  {isLoginWithPhoneSuccess?.phone || isSignupSuccess?.phone}
                  {isphoneno}
                </Text>
              </View>
              <View style={styles.formCon}>
                <OTPInputView
                  style={{width: '100%', height: 200, paddingHorizontal: scaleWidth(30)}}
                  pinCount={6}
                  autoFocusOnLoad={false}
                  codeInputFieldStyle={styles.underlineStyleBase}
                  codeInputHighlightStyle={styles.underlineStyleHighLighted}
                  onCodeFilled={handleCodeFill}
                />
                {errorMessage || isOtpVerifyError || isactivationVerifyError ? (
                  <View style={{justifyContent: 'center'}}>
                    <Text allowFontScaling={false} style={styles.danger}>
                      {errorMessage || isOtpVerifyError || isactivationVerifyError?.data?.response}
                    </Text>
                  </View>
                ) : null}
                <TouchableOpacity onPress={handleVerifyOtp}>
                  <View style={styles.btn}>
                    {loader ? (
                      <ActivityIndicator size="small" color="#fff" />
                    ) : (
                      <Text allowFontScaling={false} style={styles.btnText}>
                        {CONSTANT_TEXT.VERIFY}
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    flexDirection: 'row-reverse',
                    gap: 100,
                    marginTop: 10,
                  }}>
                  <Pressable onPress={handleResend}>
                    <Text allowFontScaling={false} style={styles.registerLbl}>
                      {CONSTANT_TEXT.RESEND_OTP}
                    </Text>
                  </Pressable>
                  <Pressable onPress={onGoBack}>
                    <Text allowFontScaling={false} style={styles.registerLbl}>
                      {CONSTANT_TEXT.GO_BACK}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
          <Toast
            // config={toastConfig}
            ref={ref => {
              Toast.setRef(ref);
            }}
          />
        </ImageBackground>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

