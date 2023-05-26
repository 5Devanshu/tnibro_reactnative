import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  Pressable,
  StyleSheet,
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
import {loginWithPhone, verifyOtp} from '../apis/Onboarding/authenticationSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

let timeout =  null
export default function Otp({navigation}) {
  const dispatch = useDispatch();
  const authenticationData = useSelector(state => state.authentication);
  const {
    isSignupSuccess,
    signupData,
    isOtpVerifyError,
    isAccessToken,
    loader,
    usedPhone,
    isLoginWithPhoneSuccess,
  } = authenticationData;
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
            phone: isLoginWithPhoneSuccess?.phone,
          }),
        );
      } else {
        dispatch(
          verifyOtp({
            session_id: isSignupSuccess?.Details,
            otp: otpCode,
            phone: signupData?.phoneno,
          }),
        );
      }
    }
  };

  useEffect(() => {
    if (isAccessToken) {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        handleSession();
      }, 1000)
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

  return (
    <ScrollView style={{backgroundColor: '#fff'}}>
      <KeyboardAvoidingView behavior="position" style={styles.mainCon}>
        <View style={{padding: 20}}></View>
        <ImageBackground
            source={require('../assets/tnibro-back-light.jpeg')}
            resizeMode="stretch"
            style={{flex: 1, paddingHorizontal: 30, backgroundColor: '#fff', marginTop: Platform.OS === 'ios' ? 40 : 0}}>
          <View>
            <Image source={require('../assets/logotnibro-new.png')} style={styles.image1} />
          </View>
          <View style={{bottom: 30}}>
            <View style={styles.container}>
              <Text style={styles.selectBtnTxt}>Verify OTP</Text>
              <View style={styles.forgotDes}>
                <Text style={[styles.forgotDesLbl, {marginTop: 20}]}>
                  Please Enter code received on 
                </Text>
                <Text style={styles.forgotDesLbl}> +91 {isLoginWithPhoneSuccess?.phone || signupData?.phoneno}</Text>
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
                      <Text style={styles.btnText}>Verify</Text>
                    )}
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    flexDirection: 'row-reverse',
                    gap: 100,
                  }}>
                  <Pressable onPress={handleResend}>
                    <Text style={styles.registerLbl}>Resend OTP</Text>
                  </Pressable>
                  <Pressable onPress={onGoBack}>
                    <Text style={styles.registerLbl}>Go Back</Text>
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

const styles = StyleSheet.create({
  mainCon: {
    backgroundColor: '#fff',
    flex: 1,
    marginBottom: 200,
  },
  headerImg: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginIcon: {
    alignSelf: 'center',
  },
  formCon: {
    alignItems: 'center',
  },
  container: {
    marginTop: 100,
  },
  loginLblCon: {
    alignItems: 'center',
    position: 'relative',
    bottom: 40,
  },
  loginLbl: {
    color: '#000',
    fontSize: 30,
    fontWeight: 'bold',
  },
  forgotDes: {
    alignItems: 'center',
    position: 'relative',
  },
  forgotDesLbl: {
    color: '#000',
    fontFamily: 'Montreal-Light',
    fontSize: 16,
    textAlign: 'center',
  },
  registerLbl: {
    color: 'green',
    justifyContent: 'flex-start',
    fontFamily: 'Montreal-Light',
  },
  borderStyleBase: {
    width: 30,
    height: 45,
  },

  borderStyleHighLighted: {
    borderColor: '#03DAC6',
  },

  underlineStyleBase: {
    width: 45,
    height: 45,
    borderWidth: 0,
    borderBottomWidth: 1,
    color: '#000',
    fontWeight: 'bold',
  },

  underlineStyleHighLighted: {
    borderColor: '#03DAC6',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 110,
    borderWidth: 1,
    backgroundColor: 'green',
    borderColor: 'green',
    marginBottom: 10,
  },
  btnText: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'Montreal-Light',
  },
  danger: {
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
    fontFamily: 'Montreal-Light',
  },
    registerLbl: {
      color: '#0057ff',
      fontFamily: 'Montreal-Light',
    },
  image1: {
    width: '100%',
    height: 70,
    resizeMode: 'contain',
  },
  selectBtnTxt: {
    color: '#000',
    fontWeight: '400',
    fontSize: 20,
    fontFamily: 'Montreal-Light',
    textAlign: 'center',
  },
});
