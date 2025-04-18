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
import { TrackierSDK, TrackierEvent } from 'react-native-trackier';
import {useDispatch, useSelector} from 'react-redux';
import {
  ActivationVerify,
  loginReset,
  loginWithPhone,
  // uploadFcmToken,
  verifyOtp,
} from '../../apis/Onboarding/authenticationSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import IMAGES from '../../Constants/enums/ImagesEnum';
import DeviceInfo from 'react-native-device-info';
import {scaleHeight} from '../../Constants/enums/Dimensions';
import MainContainer from '../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';
import DeactivateModal from '../HelpScreen/DeactivateModal';
import { COLORS } from '../../Constants/enums';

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
    userData,
    countrySelected,
    isOtpVerifySuccess,
    isactivationVerifySuccess,
    isactivationVerifyError,
  } = authenticationData;
  const [deviceDetail, setDeviceDetail] = useState({
    getUniqueId: '',
    getDeviceName: '',
    getDeviceType: '',
  });
  const [otpCode, setOtpCode] = useState('');
  const [visibleModal, setVisibleModal] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const {height} = Dimensions.get('window');

  useEffect(() => {
    //User is deactivated
    if (isOtpVerifyError) {
      setVisibleModal(true);
    }
  }, [isOtpVerifyError]);

  const handleVerifyOtp = () => {
    if (otpCode.length < 6) {
      setErrorMessage('OTP invalid');
    } else {
      if (isOtpVerifyError) {
        dispatch(
          ActivationVerify({
            otp: otpCode,
            phoneno: `${
              isSignupSuccess?.response?.phoneno || isLoginWithPhoneSuccess?.response?.phoneno
            }`,
            country: `${
              isSignupSuccess?.response?.country || isLoginWithPhoneSuccess?.response?.country
            }`,
            device_name: deviceDetail.getDeviceName,
            device_type: deviceDetail.getDeviceType,
            device_id: deviceDetail.getUniqueId,
          }),
        );
      } else {
        dispatch(
          verifyOtp({
            otp: otpCode,
            phoneno: `${
              isSignupSuccess?.response?.phoneno || isLoginWithPhoneSuccess?.response?.phoneno
            }`,
            country: `${
              isSignupSuccess?.response?.country || isLoginWithPhoneSuccess?.response?.country
            }`,
            referred_by: referred_by,
            device_name: deviceDetail.getDeviceName,
            device_type: deviceDetail.getDeviceType,
            device_id: deviceDetail.getUniqueId,
          }),
        );
        var trackierEvent = new TrackierEvent("o91gt1Q0PK");
        TrackierSDK.trackEvent(trackierEvent);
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

  // const removeLocalStorage = () => {
  //   AsyncStorage.removeItem('selectedCountry');
  // };
  // const handleLogout = async () => {
  //   await removeLocalStorage();
  //   dispatch(loginActivation());
  //   dispatch(loginReset());
  //   navigation.push('Splash', {navigation: navigation}); //Splash  SelectCountry
  // };

  const handleCodeFill = code => {
    setOtpCode(code.toString());
    if (code.toString().length === 6) {
      setErrorMessage('');
    }
  };

  const handleSession = async () => {
    try {
      await AsyncStorage.setItem('accessToken', isAccessToken);
      await AsyncStorage.setItem('user_Data', JSON.stringify(userData));
      // navigation.push('Home');
      navigation.push('DrawerNavigation');
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const onGoBack = () => {
    dispatch(loginReset());
    navigation.goBack();
  };

  const handleResend = values => {
    let requestBody = {
      phoneno: isLoginWithPhoneSuccess?.response?.phoneno,
      country: `${isLoginWithPhoneSuccess?.response?.country}`,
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

  const closeMode = () => {
    setVisibleModal(false);
  };

  const handleOnpressActivate = () => {
    let requestBody = {
      phoneno: isLoginWithPhoneSuccess?.response?.phoneno,
      country: `${isLoginWithPhoneSuccess?.response?.country}`,
      referred_by: null,
    };
    dispatch(loginWithPhone(requestBody));
    setOtpCode('');

    closeMode();
  };

  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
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
                {isLoginWithPhoneSuccess?.response?.phoneno || isSignupSuccess?.response?.phoneno}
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
        {visibleModal ? (
          <DeactivateModal
            visible={visibleModal}
            data={'Your Account is Deactivated please activate your account'}
            closeModal={closeMode}
            handleOnprss={handleOnpressActivate}
            isshow={false}
            showactivatebutton={true}
          />
        ) : null}
      </ScrollView>
    </MainContainer>
  );
}
