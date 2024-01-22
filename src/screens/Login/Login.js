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
import { scaleWidth } from '../../Constants/enums/Dimensions';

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
  const [isPasswordHidden, setPasswordHidden] = useState(true);
  const [isphoneno, setPhoneno] = useState('');
  // console.log('countrySelected--',countrySelected);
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
            navigation.push('Home');
          }, 1000);
        } else if (
          isSignupSuccess?.response?.email_verified === false ||
          isLoginWithEmail?.response?.email_verified === false
        ) {
          navigation.navigate('VerificationScreen', {referred_by: customData || referralCode}); //send refered by
        }
      }
    } catch (error) {
      console.log('HSERR::', error);
    }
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
        console.log('Background_Link Handling', link);
        if (link.url) {
          let URLId = link.url.split('jdF1?ref=').pop();
          setReferralCode(URLId);
        }
      })
      .catch(error => {
        console.log('REFER_errorr:', error);
      });
  }, []);
  const HandleDeepLinking = () => {
    console.log('HandleDeepLinking_LOGIN');
    const handleLink = async link => {
      try {
        console.log('Received link:', link);
        if (link.url) {
          let Id = link.url.split('jdF1?ref=').pop();
          setReferralCode(Id);
        }
      } catch (error) {
        console.log('Error handling deep link:', error);
      }
    };

    useEffect(() => {
      const unsubscribe = dynamicLinks().onLink(handleLink);
      return () => {
        console.log('Unsubscribed from dynamic links');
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

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : ''}
      enabled
      keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={[styles.container, {marginTop: Platform.OS === 'ios' ? 40 : 0}]}>
          <HandleDeepLinking />
          <ImageBackground
            source={IMAGES.Tnibro_Back_Light}
            resizeMode="stretch"
            style={{flex: 1, paddingHorizontal: scaleWidth(30), backgroundColor: '#fff'}}>
            <View style={styles.header}>
              <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
            </View>
            {/* <Text style={{color:'#000'}}>{customData?customData : null}</Text> */}
            {/* <Text style={{color:'#000'}}>-{name}</Text> */}
            <Text allowFontScaling={false} style={styles.selectBtnTxt}>
              {CONSTANT_TEXT.SIGN_IN}
            </Text>
            <Formik
              initialValues={getInitialValuesSet()}
              onSubmit={handleLogin}
              validationSchema={getValidationSchema()}>
              {({handleChange, handleSubmit, values, errors, touched}) => (
                <View style={styles.form}>
                  <View style={styles.input}>
                    {countrySelected !== 'India' ? (
                      <>
                        <Text allowFontScaling={false} style={styles.inputLabel}>
                          {CONSTANT_TEXT.EMAIL_ADDRESS}
                        </Text>
                        <FormInput
                          autoCapitalize="none"
                          autoCorrect={false}
                          keyboardType="email-address"
                          onChangeText={handleChange('email')}
                          placeholder="Email"
                          placeholderTextColor="#6b7280"
                          style={styles.inputControl}
                          value={values.email}
                        />
                        <Text allowFontScaling={false} style={{color: 'red'}}>
                          {touched.email && errors.email}
                        </Text>
                      </>
                    ) : (
                      <>
                        <Text allowFontScaling={false} style={styles.inputLabel}>
                          {CONSTANT_TEXT.PHONE_NO}
                        </Text>
                        <FormInput
                          autoCapitalize="none"
                          autoCorrect={false}
                          keyboardType="number-pad"
                          maxLength={10}
                          onChangeText={handleChange('phone')}
                          placeholder="Mobile"
                          placeholderTextColor="#6b7280"
                          style={styles.inputControl}
                          value={values.phone}
                        />
                        <Text allowFontScaling={false} style={{color: 'red'}}>
                          {touched.phone && errors.phone}
                        </Text>
                      </>
                    )}
                  </View>
                  {countrySelected !== 'India' && (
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
                  )}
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
          </ImageBackground>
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
