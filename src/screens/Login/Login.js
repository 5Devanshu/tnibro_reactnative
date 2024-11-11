import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Platform,
  ImageBackground,
  Dimensions,
  KeyboardAvoidingView,
  Pressable,
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {useSelector, useDispatch} from 'react-redux';
import {login, loginWithPhone, uploadFcmToken} from '../../apis/Onboarding/authenticationSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FormInput from '../../Components/FormInput';
import styles from './style';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import IMAGES from '../../Constants/enums/ImagesEnum';
import DeviceInfo from 'react-native-device-info';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import DeactivateModal from '../HelpScreen/DeactivateModal';
import {AccountActivation} from '../../apis/Onboarding/ActivationSlice';
import Toast from 'react-native-toast-message';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import FONTS from '../../Constants/enums/Fonts';
// import CountryPicker, {CountryCode} from 'react-native-country-picker-modal';
// import {CountryCode} from 'react-native-country-picker-modal';
import CountryPicker, {CountryCode} from 'react-native-country-picker-modal';

import PhoneInput from 'react-native-phone-input';

const abroadUser = {
  email: '',
  password: '',
};

const indianUser = {
  phone: '',
};

let loginTimeout = null;

export default function Login({navigation, route}) {
  const {customData} = route.params;
  const {width, height} = Dimensions.get('window');
  const [deviceDetail, setDeviceDetail] = useState({
    getUniqueId: '',
    getDeviceName: '',
    getDeviceType: '',
  });
  const [visibleModal, setVisibleModal] = useState(false);
  const [referralCode, setReferralCode] = useState(null);
  const [isPasswordHidden, setPasswordHidden] = useState(true);
  const [isphoneno, setPhoneno] = useState('');

  // //
  // const [countryCode, setCountryCode] = useState<CountryCode>('US'); // Default to US
  // const [countryCode, setCountryCode] = useState<string | undefined>('US');

  const [phoneNumber, setPhoneNumber] = useState('');
  const [callingCode, setCallingCode] = useState('');

  const [countryCode, setCountryCode] = useState('US');
  const [phoneCountryCode, setPhoneCountryCode] = useState('FR');

  const [showPhoneCountryPicker, setShowPhoneCountryPicker] = useState(false);

  // const phoneInput = React.useRef < PhoneInput > null;

  const authenticationData = useSelector(state => state.authentication);
  const {
    countrySelected,
    isAccessToken,
    loader,
    isLoginError,
    isLoginWithPhoneSuccess,
    isLoginWithEmail,
    isSignupSuccess,
  } = authenticationData;
  const activationIdData = useSelector(state => state.activationId);
  const {isaccountActivateSuccess} = activationIdData;
  const dispatch = useDispatch();

  useEffect(() => {
    setCountryCode('US');
  }, []);

  useEffect(() => {
    if (isAccessToken) {
      handleSession();
    }
    return () => {
      console.log('login unmounted');
    };
  }, [isAccessToken]);

  useEffect(() => {
    if (isLoginWithPhoneSuccess?.Details) {
      navigation.navigate('OtpVerify', {referred_by: customData || referralCode});
    }
  }, [isLoginWithPhoneSuccess]);

  useEffect(() => {
    if (isaccountActivateSuccess?.Details) {
      navigation.navigate('OtpVerify', {isphoneno: isphoneno});
    }
  }, [isaccountActivateSuccess]);

  useEffect(() => {
    //User is deactivated
    if (isLoginError === 'User is deactivated') {
      setVisibleModal(true);
    }
  }, [isLoginError]);

  const handleSession = async () => {
    try {
      await AsyncStorage.setItem('accessToken', isAccessToken);
      if (countrySelected !== 'India') {
        if (isLoginWithEmail?.response?.email_verified === true) {
          clearTimeout(loginTimeout);
          loginTimeout = setTimeout(() => {
            // navigation.push('Home');
            navigation.push('DrawerNavigation');
          }, 1000);
        } else if (
          isSignupSuccess?.response?.email_verified === false ||
          isLoginWithEmail?.response?.email_verified === false
        ) {
          navigation.navigate('VerificationScreen', {referred_by: customData || referralCode}); //send refered by
        }
      }
    } catch (error) {}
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
    if (isLoginWithEmail) {
      if (isLoginWithEmail?.response?.email_verified === true) {
        AsyncStorage.getItem('oneSignal_userId').then(oneSignal_userId => {
          dispatch(
            uploadFcmToken({
              userid: isLoginWithEmail?.response?.id,
              notify_token: oneSignal_userId,
              device_name: deviceDetail.getDeviceName,
              device_type: deviceDetail.getDeviceType,
              device_id: deviceDetail.getUniqueId,
            }),
          );
        });
      }
    }
  }, [isLoginWithEmail]);

  const handleOptionClick = () => {
    setPasswordHidden(!isPasswordHidden);
  };

  const getInitialValuesSet = () => {
    if (countrySelected === 'India') {
      return indianUser;
    }
    return abroadUser;
  };

  const handleLogin = values => {
    setPhoneno(values.phone);
    if (countrySelected === 'India') {
      let requestBody = {
        phoneno: `91${values.phone}`,
        country: countrySelected,
        referred_by: customData || referralCode,
      };
      dispatch(loginWithPhone(requestBody));
    } else {
      let requestBody = {
        email: values.email,
        password: values.password,
        country: countrySelected,
        referred_by: customData || referralCode,
      };
      dispatch(login(requestBody));
    }
  };

  const getValidationSchema = () => {
    if (countrySelected !== 'India') {
      return Yup.object().shape({
        email: Yup.string().required('Email is Required'),
        password: Yup.string().required('Password Required'),
      });
    }
    return Yup.object().shape({
      phone: Yup.string().required('Phone number required').min(6, 'Phone number is not valid'),
    });
  };

  const onGoBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    dynamicLinks()
      .getInitialLink()
      .then(link => {
        if (link.url) {
          let URLId = link.url.split('jdF1?ref=').pop();
          setReferralCode(URLId);
        }
      })
      .catch(error => {});
  }, []);
  const HandleDeepLinking = () => {
    const handleLink = async link => {
      try {
        if (link.url) {
          let Id = link.url.split('jdF1?ref=').pop();
          setReferralCode(Id);
        }
      } catch (error) {}
    };

    useEffect(() => {
      const unsubscribe = dynamicLinks().onLink(handleLink);
      return () => {
        unsubscribe;
      };
    }, []);
    return null;
  };

  const closeMode = () => {
    setVisibleModal(false);
  };
  const handleOnpressActivate = () => {
    if (countrySelected === 'India') {
      let requestBody = {
        phone: `91${isphoneno}`,
      };
      dispatch(AccountActivation(requestBody));
    }
    closeMode();
  };

  const handleCountrySelect = (country: any) => {
    setPhoneCountryCode(country.cca2);
    const newPhoneNumber = `+${country.callingCode[0]}`;
    setPhoneNumber(newPhoneNumber);
    // if (phoneInput.current) {
    //   phoneInput.current.selectCountry(country.cca2.toLowerCase());
    //   phoneInput.current.setValue(newPhoneNumber);
    // }
    setShowPhoneCountryPicker(false);
  };
  const onSelectCountry = country => {
    const newPhoneNumber = `+${country.callingCode[0]}`;
    setCallingCode(country.callingCode[0]);
    setPhoneNumber(newPhoneNumber);

    setCountryCode(country.cca2);
    setPhoneCountryCode(country.cca2);
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : ''}
      enabled
      keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.container,
            {
              marginTop: Platform.OS === 'ios' ? 50 : 40,
            },
          ]}>
          <HandleDeepLinking />
          <Text
            allowFontScaling={false}
            style={{
              alignSelf: 'center',
              fontSize: normalizeFont(23.08),
              color: '#15294B',
              fontFamily: FONTS.RobotoBold,
            }}>
            Log in
          </Text>
          <Image
            source={IMAGES.LOGIN_ICON.LogInLogo}
            style={{
              alignSelf: 'center',
              height: scaleWidth(173.99),
              width: scaleWidth(173.99),
              marginTop: scaleHeight(60),
            }}
          />

          {/* <View style={styles.container2}>
            <CountryPicker
              countryCode={countryCode}
              withFlag
              withCallingCode
              withFilter
              withCallingCodeButton
              onSelect={onSelectCountry}
              containerButtonStyle={styles.countryPicker}
            />
            <Text> Space </Text>
            <PhoneInput
              style={styles.phoneInput}
              initialCountry={countryCode.toLowerCase()}
              initialValue={`+${callingCode}`}
              onChangePhoneNumber={number => setPhoneNumber(number)}
              textProps={{
                placeholder: 'Phone number',
                keyboardType: 'phone-pad',
              }}
              autoFormatt
            />
          </View> */}

          {/* <View style={styles.container2}>
            <PhoneInput
              // ref={phoneInput}
              style={styles.input}
              initialValue={phoneNumber}
              initialCountry={phoneCountryCode.toLowerCase()}
              onPressFlag={() => setShowPhoneCountryPicker(true)}
              onChangePhoneNumber={text => {
                setPhoneNumber(text);
              }}
            />
            <Text>tuktuk</Text>
            <CountryPicker
              countryCode={phoneCountryCode}
              visible={showPhoneCountryPicker}
              onSelect={handleCountrySelect}
              onClose={() => setShowPhoneCountryPicker(false)}
              withFlagButton={false}
              withFilter
            />
          </View> */}
          <Formik
            initialValues={getInitialValuesSet()}
            onSubmit={handleLogin}
            validationSchema={getValidationSchema()}>
            {({handleChange, handleSubmit, values, errors, touched}) => (
              <View style={styles.form}>
                <View style={styles.input}>
                  <>
                    <Text
                      style={{
                        color: '#151716',
                        fontSize: normalizeFont(22),
                        fontFamily: FONTS.RobotoBold,
                        marginBottom: scaleHeight(18),
                      }}>
                      Welcome to Stockyaari🥰
                    </Text>
                    <Text
                      style={{
                        color: '#4A4A4A',
                        fontSize: normalizeFont(14),
                        fontFamily: FONTS.RobotoRegular,
                        marginBottom: scaleHeight(22),
                      }}>
                      Simply enter your phone number to login
                    </Text>
                    <Text allowFontScaling={false} style={styles.inputLabel}>
                      {CONSTANT_TEXT.PHONE_NO}
                    </Text>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                      <View style={{borderWidth: 1}}>
                        <Text>+00</Text>
                        {/* import  CountryPicker, {CountryCode} from 'react-native-country-picker-modal'; */}
                      </View>

                      <FormInput
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType="number-pad"
                        maxLength={10}
                        onChangeText={handleChange('phone')}
                        placeholder="phone number"
                        placeholderTextColor="#4A4A4A"
                        style={styles.inputControl}
                        value={values.phone}
                        styling={{
                          height: 50,
                          width: '70%',
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          borderBottomWidth: 1,
                          borderWidth: 1,
                          borderColor: '#4BD874',
                          borderRadius: 12,
                          borderBottomColor: '#4BD874',
                          // flex: 1,
                          backgroundColor: '#F4F5F7',
                          paddingHorizontal: 10,
                        }}
                        textInputstyling={{
                          fontFamily: FONTS.RobotoRegular,
                          fontSize: normalizeFont(14),
                          marginLeft: scaleWidth(10),
                        }}
                        formIcon={IMAGES.LOGIN_ICON.Call_Icon}
                      />
                    </View>

                    <Text allowFontScaling={false} style={{color: 'red'}}>
                      {touched.phone && errors.phone}
                    </Text>
                    {isLoginError ? (
                      <Text allowFontScaling={false} style={styles.danger}>
                        {isLoginError}
                      </Text>
                    ) : null}
                    <View style={styles.formAction}>
                      {loader ? (
                        <View style={styles.btn}>
                          <ActivityIndicator size="small" color="#fff" />
                        </View>
                      ) : (
                        <TouchableOpacity onPress={handleSubmit}>
                          <View style={styles.btn}>
                            <Text allowFontScaling={false} style={styles.btnText}>
                              {CONSTANT_TEXT.SIGN_IN}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      )}
                    </View>
                  </>
                </View>
                {/* password field */}
                {/* {countrySelected !== 'India' && (
                    <View style={styles.input}>
                      <Text allowFontScaling={false} style={styles.inputLabel}>
                        {CONSTANT_TEXT.PASSWORD}
                      </Text>
                      <FormInput
                        autoCorrect={false}
                        onChangeText={handleChange('password')}
                        placeholder="Password"
                        placeholderTextColor="#6b7280"
                        style={styles.inputControl}
                        secureTextEntry={isPasswordHidden}
                        value={values.password}
                        optionIcon={require('../../assets/eye.png')}
                        onOptionClick={handleOptionClick}
                      />
                      <Text allowFontScaling={false} style={{color: 'red'}}>
                        {touched.password && errors.password}
                      </Text>
                      <View>
                        <Pressable
                          onPress={() => {
                            navigation.navigate('ForgotPasswordScreen');
                          }}>
                          <Text allowFontScaling={false} style={styles.forgotLbl}>
                            Forgot Password?
                          </Text>
                        </Pressable>
                      </View>
                    </View>
                  )} */}

                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('Signup', {referred_by: customData || referralCode});
                  }}
                  style={{marginTop: 'auto'}}>
                  <Text allowFontScaling={false} style={styles.formFooter}>
                    {CONSTANT_TEXT.DONT_HAVE_ACCOUNT}
                    <Text
                      allowFontScaling={false}
                      style={{textDecorationLine: 'underline', color: 'green'}}>
                      {CONSTANT_TEXT.SIGN_UP_HERE}
                    </Text>
                  </Text>
                  <Text
                    allowFontScaling={false}
                    style={[
                      styles.formFooter,
                      {marginTop: 150, color: 'grey', textDecorationLine: 'underline'},
                    ]}
                    onPress={onGoBack}>
                    {CONSTANT_TEXT.BACK}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </Formik>
          <Toast
            // config={toastConfig}
            ref={ref => {
              Toast.setRef(ref);
            }}
          />
          {/* </ImageBackground> */}
        </View>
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
    </KeyboardAvoidingView>
  );
}
