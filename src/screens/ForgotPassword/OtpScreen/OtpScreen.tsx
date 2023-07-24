import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Image,
  ScrollView,
} from 'react-native';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import {postVerifyOtp} from '../../../apis/Onboarding/forgotPasswordSlice';

interface ForgotOTPProps {
  navigation: any;
  route: any;
}

const ForgotOtpScreen: React.FC<ForgotOTPProps> = ({navigation, route}) => {
  let timeout = null;
  const {email} = route.params;
  const [errorMessage, setErrorMessage] = useState('');
  const fogotpasswordData = useSelector(state => state.forgotPassword);
  const {ispostVerifyOtpSuccess, ispostVerifyOtpError} = fogotpasswordData;
  const dispatch = useDispatch();
  const [otpCode, setOtpCode] = useState('');

  const handleVerifyOtp = () => {
    if (otpCode.length < 6) {
      setErrorMessage('OTP invalid');
    } else {
      dispatch(
        postVerifyOtp({
          email: email,
          otp: otpCode,
        }),
      );
    }
  };
  const handleCodeFill = code => {
    setOtpCode(code.toString());
    if (code.toString().length === 6) {
      setErrorMessage('');
    }
  };
  useEffect(() => {
    if (ispostVerifyOtpSuccess?.response) {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        navigation.navigate('ResetPasswordScreen', {
          email: email,
        });
      }, 1000);
    }
  }, [ispostVerifyOtpSuccess]);

  return (
    <ScrollView style={{backgroundColor: '#fff', flex: 1}}>
      <KeyboardAvoidingView behavior="position" style={styles.mainCon}>
        <View style={{padding: 20, marginTop: 20}}>
          <Pressable onPress={() => navigation.goBack(null)}>
            <Image source={IMAGES.Back_Arrow} style={{height: 30, width: 30}} />
          </Pressable>
        </View>
        <View style={{position: 'relative'}}>
          <View style={styles.loginIcon}>
            <Image source={IMAGES.Forgot_Image} style={{height: 320, width: 320}} />
          </View>
          <View style={styles.container}>
            <View style={styles.loginLblCon}>
              <Text style={styles.loginLbl}>Enter OTP?</Text>
            </View>
            <View style={styles.forgotDes}>
              <Text style={styles.forgotDesLbl}>An 6 digit code has been sent to</Text>
              <Text style={styles.forgotDesLbl}>{email}</Text>
            </View>
            <View style={styles.formCon}>
              <OTPInputView
                style={{width: '80%', height: 70}} //widdth: '100%', height: 200, paddingHorizontal: 30
                pinCount={6}
                autoFocusOnLoad={false}
                codeInputFieldStyle={{color: '#000'}}
                onCodeFilled={handleCodeFill}
              />
              {/* show error */}
              <View style={styles.error_style}>
                {ispostVerifyOtpError ? (
                  <Text style={styles.danger}>{ispostVerifyOtpError?.response}</Text>
                ) : null}
              </View>
              <Pressable onPress={handleVerifyOtp}>
                <Text style={styles.registerLbl}>submit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  mainCon: {
    backgroundColor: '#fff',
    flex: 1,
    marginBottom: 200,
  },
  loginIcon: {
    alignSelf: 'center',
  },
  formCon: {
    alignItems: 'center',
  },
  container: {
    paddingHorizontal: 20,
    marginTop: 50,
  },
  loginLblCon: {
    position: 'relative',
    bottom: 40,
  },
  loginLbl: {
    color: '#000',
    fontSize: 40,
  },
  forgotDes: {
    position: 'relative',
    bottom: 35,
  },
  forgotDesLbl: {
    color: '#000',
  },
  registerLbl: {
    color: '#0057ff',
    fontSize: 20,
    fontWeight: '300',
  },
  error_style: {
    height: 50,
  },
  danger: {
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
    fontFamily: 'Montreal-Light',
  },
});

export default ForgotOtpScreen;
