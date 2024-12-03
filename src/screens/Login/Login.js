import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Platform,
  Dimensions,
  KeyboardAvoidingView,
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
import CountryPicker from 'react-native-country-picker-modal';
import MainContainer from '../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';

const abroadUser = {
  email: '',
  password: '', // no need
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

  const [countryCode, setCountryCode] = useState('IN'); // Default country code
  const [callingCode, setCallingCode] = useState('91'); // Default calling code for India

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
    setCountryCode('IN');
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
  }; // no need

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
        password: values.password, // no need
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
        password: Yup.string().required('Password Required'), /// no need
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

  const onSelectCountry = country => {
    setCountryCode(country.cca2);
    setCallingCode(country.callingCode[0]);
  };
  const onPressBack = () => {
    navigation.goBack();
  };
  return (
    <MainContainer bgColor="#F4F5F7">
      <TitleWithBackBtnHeader centerTitle="Log in" onPressBackArrow={onPressBack} />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : ''}
        enabled
        keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <HandleDeepLinking />
            <Image source={IMAGES.LOGIN_ICON.LogInLogo} style={styles.loginlogo} />

            <Formik
              initialValues={getInitialValuesSet()}
              onSubmit={handleLogin}
              validationSchema={getValidationSchema()}>
              {({handleChange, handleSubmit, values, errors, touched}) => (
                <View style={styles.form}>
                  <View style={styles.input}>
                    <>
                      <Text style={styles.maintitle}>Welcome to Stockyaari🤗</Text>
                      <Text style={styles.subtitle}>Simply enter your phone number to log in</Text>
                      <Text allowFontScaling={false} style={styles.inputLabel}>
                        {CONSTANT_TEXT.PHONE_NO}
                      </Text>
                      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                        <View style={styles.numberContainer}>
                          <CountryPicker
                            countryCode={countryCode}
                            withFlag
                            withCallingCode
                            withFilter
                            withCallingCodeButton
                            onSelect={onSelectCountry}
                            containerButtonStyle={styles.countryPicker}
                          />
                        </View>
                        <FormInput
                          autoCapitalize="none"
                          autoCorrect={false}
                          keyboardType="number-pad"
                          maxLength={15}
                          onChangeText={handleChange('phone')}
                          placeholder="phone number"
                          placeholderTextColor="#4A4A4A"
                          style={styles.inputControl} /// comment this no use
                          value={values.phone}
                          styling={styles.inputfiield}
                          textInputstyling={styles.inputtxt}
                          formIcon={IMAGES.LOGIN_ICON.Call_Icon}
                        />
                      </View>

                      <Text allowFontScaling={false} style={styles.danger}>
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
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('Signup', {referred_by: customData || referralCode});
                    }}
                    style={{marginTop: 'auto'}}>
                    <Text allowFontScaling={false} style={styles.formFooter}>
                      {CONSTANT_TEXT.DONT_HAVE_ACCOUNT}
                      <Text style={{textDecorationLine: 'underline', color: '#265B26'}}>
                        {CONSTANT_TEXT.SIGN_UP_HERE}
                      </Text>
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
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
    </MainContainer>
  );
}
