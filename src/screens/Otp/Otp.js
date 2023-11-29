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
import {loginWithPhone, uploadFcmToken, verifyOtp} from '../../apis/Onboarding/authenticationSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import IMAGES from '../../Constants/enums/ImagesEnum';
import DeviceInfo from 'react-native-device-info';
import {ActivationVerify} from '../../apis/Onboarding/ActivationSlice';

let timeout = null;
export default function Otp({navigation, route}) {
  const dispatch = useDispatch();
  const {referred_by, isphoneno} = route?.params;
  const authenticationData = useSelector(state => state.authentication);
  const {
    isSignupSuccess,
    signupData,
    isOtpVerifyError,
    isAccessToken,
    loader,
    usedPhone,
    isLoginWithPhoneSuccess,
    countrySelected,
    isOtpVerifySuccess,
  } = authenticationData;

  const activationIdData = useSelector(state => state.activationId);
  const {isaccountActivateSuccess} = activationIdData;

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
      } else if (isSignupSuccess?.Detail) {
        dispatch(
          verifyOtp({
            session_id: isSignupSuccess?.Details,
            otp: otpCode,
            phoneno: `91${signupData?.phoneno}`,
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

  const handleCodeFill = code => {
    setOtpCode(code.toString());
    if (code.toString().length === 6) {
      setErrorMessage('');
    }
  };

  const handleSession = async () => {
    try {
      await AsyncStorage.setItem('accessToken', isAccessToken);
      navigation.push('Home');
    } catch (error) {
      console.log('HSERR::', error);
    }
  };

  const onGoBack = () => {
    navigation.goBack();
  };

  const handleResend = values => {
    let requestBody = {
      phone: isLoginWithPhoneSuccess?.phone || usedPhone,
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
            paddingHorizontal: 30,
            backgroundColor: '#fff',
            marginTop: Platform.OS === 'ios' ? 40 : 0,
          }}>
          <View>
            <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
          </View>
          <View style={{bottom: 30}}>
            <View style={styles.container}>
              <Text style={styles.selectBtnTxt}>{CONSTANT_TEXT.VERIFY_OTP}</Text>
              <View style={styles.forgotDes}>
                <Text style={[styles.forgotDesLbl, {marginTop: 20}]}>
                  {CONSTANT_TEXT.PLEASE_ENTER_CODE}
                </Text>
                <Text style={styles.forgotDesLbl}>
                  {' '}
                  {isLoginWithPhoneSuccess?.phone || signupData?.phoneno}
                  {isphoneno}
                </Text>
              </View>
              <View style={styles.formCon}>
                <OTPInputView
                  style={{width: '100%', height: 200, paddingHorizontal: 30}}
                  pinCount={6}
                  autoFocusOnLoad={false}
                  codeInputFieldStyle={styles.underlineStyleBase}
                  codeInputHighlightStyle={styles.underlineStyleHighLighted}
                  onCodeFilled={handleCodeFill}
                />
                <View style={{height: 50}}>
                  {errorMessage || isOtpVerifyError ? (
                    <Text style={styles.danger}>{errorMessage || isOtpVerifyError}</Text>
                  ) : null}
                </View>
                <TouchableOpacity onPress={handleVerifyOtp}>
                  <View style={styles.btn}>
                    {loader ? (
                      <ActivityIndicator size="small" color="#fff" />
                    ) : (
                      <Text style={styles.btnText}>{CONSTANT_TEXT.VERIFY}</Text>
                    )}
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    flexDirection: 'row-reverse',
                    gap: 100,
                  }}>
                  <Pressable onPress={handleResend}>
                    <Text style={styles.registerLbl}>{CONSTANT_TEXT.RESEND_OTP}</Text>
                  </Pressable>
                  <Pressable onPress={onGoBack}>
                    <Text style={styles.registerLbl}>{CONSTANT_TEXT.GO_BACK}</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

