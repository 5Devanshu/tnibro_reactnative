import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  KeyboardAvoidingView,
  ScrollView,
  Image,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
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
import {scaleHeight} from '../../Constants/enums/Dimensions';
import MainContainer from '../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';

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
  const {width, height} = Dimensions.get('window');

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
    <MainContainer bgColor="#F4F5F7">
      <TitleWithBackBtnHeader centerTitle="OTP Verification" onPressBackArrow={onGoBack} />
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <KeyboardAvoidingView
          behavior="position"
          style={styles.mainCon}
          //  behavior={Platform.OS === 'ios' ? 'padding' : ''}
          enabled
          keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
          <View style={styles.container1}>
            <Image source={IMAGES.LOGIN_ICON.LogInLogo} style={styles.loginlogo} />

            <View style={styles.input}>
              <Text style={styles.maintitle} allowFontScaling={false}>
                An authentication code has been send to{' '}
                {isLoginWithPhoneSuccess?.phone || isSignupSuccess?.phone}
                {isphoneno}
              </Text>
              <OTPInputView
                style={{
                  width: '100%',
                  height: scaleHeight(100),
                }}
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
              <Text allowFontScaling={false} style={styles.registerLbl}>
                I didn't receive code.{' '}
                <Text onPress={handleResend} style={{fontWeight: '600', color: '#265B26'}}>
                  {CONSTANT_TEXT.RESEND_OTP}
                </Text>
              </Text>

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
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </MainContainer>
  );
}
