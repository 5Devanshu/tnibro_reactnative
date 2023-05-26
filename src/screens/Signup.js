import React, {useEffect, useState} from 'react';
import {signUp} from '../apis/Onboarding/authenticationSlice';
import {Formik} from 'formik';
import * as Yup from 'yup';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  StyleSheet,
  View,
  Image,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  ImageBackground,
  KeyboardAvoidingView,
} from 'react-native';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import {useSelector, useDispatch} from 'react-redux';
import FormInput from '../Components/FormInput';
import {PASSWORD_REGEX} from '../constants';

const abroadUser = {
  email: '',
  password: '',
};

const indianUser = {
  phoneno: '',
};

let signupTimeout = null

export default function Login({navigation}) {
  const {height} = Dimensions.get('window');
  const authenticationData = useSelector(state => state.authentication);
  const {countrySelected, isSignupSuccess, loader, isSignupError, isAccessToken} = authenticationData;
  const dispatch = useDispatch();
  const [isPasswordHidden, setPasswordHidden] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isTncChecked, setIsTncChecked] = useState(false);

  const handleOptionClick = () => {
    setPasswordHidden(!isPasswordHidden);
  };

  const getInitialValuesSet = () => {
    if (countrySelected === 'India') {
      return indianUser;
    }
    return abroadUser;
  };

  const getValidationSchema = () => {
    if (countrySelected === 'India') {
      return Yup.object().shape({
        phoneno: Yup.string().required('Phone is required'),
      });
    } else {
      return Yup.object().shape({
        email: Yup.string().email('Invalid email').required('Email is required'),
        password: Yup.string()
          .required('Password Required')
          .min(8, 'Password is too short - should be 8 chars minimum')
          .matches(
            PASSWORD_REGEX,
            'must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character',
          ),
      });
    }
  };

  const handleSession = async () => {
    try {
      await AsyncStorage.setItem('accessToken', isAccessToken);
      if (countrySelected !== 'India') {
        clearTimeout(signupTimeout)
        signupTimeout = setTimeout(() => {
          navigation.push('Home');
        }, 1000)
      }
    } catch (error) {
      console.log('HSERR::', error);
    }
  };

  useEffect(() => {
    if (isSignupSuccess) {
      if (countrySelected === 'India') {
        navigation.navigate('OtpVerify');
      }
    }
  }, [isSignupSuccess]);

  useEffect(() => {
    if (isAccessToken) {
      handleSession();
    }
  }, [isAccessToken])

  const goToTerms = () => {
    navigation.navigate('Tnc');
  };

  const handleSignup = values => {
    if (isTncChecked) {
      let requestBody = null;
      if (countrySelected === 'India') {
        requestBody = {
          username: values.username,
          phoneno: values.phoneno,
          password: values.password,
        };
      } else {
        requestBody = {
          username: values.username,
          email: values.email,
          password: values.password,
        };
      }
      dispatch(signUp(requestBody));
    } else {
      setErrorMessage('Please accept the terms & conditions');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : ''}
      enabled
      keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={[styles.container, {marginTop: Platform.OS === 'ios' ? 40 : 0}]}>
          <ImageBackground
            source={require('../assets/tnibro-back-light.jpeg')}
            resizeMode="stretch"
            style={{flex: 1, paddingHorizontal: 30, backgroundColor: '#fff'}}>
            <View style={styles.header}>
              <Image source={require('../assets/logotnibro-new.png')} style={styles.image1} />
            </View>
            <Text style={styles.selectBtnTxt}>Register</Text>
            <Formik
              initialValues={getInitialValuesSet()}
              onSubmit={handleSignup}
              validationSchema={getValidationSchema()}>
              {({handleChange, handleBlur, handleSubmit, values, errors, touched}) => (
                <View style={styles.form}>
                  {countrySelected === 'India' ? (
                    <>
                      <FormInput
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType="number-pad"
                        onChangeText={handleChange('phoneno')}
                        placeholder="Mobile No."
                        placeholderTextColor="#6b7280"
                        style={styles.inputControl}
                        value={values.phoneno}
                      />
                      <Text style={{color: 'red'}}>{touched.phoneno && errors.phoneno}</Text>
                    </>
                  ) : (
                    <>
                      <Text style={styles.inputLabel}>Email/Username</Text>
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
                      <Text style={{color: 'red'}}>{touched.email && errors.email}</Text>
                    </>
                  )}
                {
                  countrySelected !== 'India' ?
                  <>
                    <Text style={styles.inputLabel}>Password</Text>
                    <FormInput
                      autoCorrect={false}
                      onChangeText={handleChange('password')}
                      placeholder="Password"
                      placeholderTextColor="#6b7280"
                      style={styles.inputControl}
                      value={values.password}
                      secureTextEntry={isPasswordHidden}
                      optionIcon={require('../assets/eye.png')}
                      onOptionClick={handleOptionClick}
                    />
                    <Text style={{color: 'red'}}>{touched.password && errors.password}</Text>
                  </>
                  :
                  null
                }
                  <View style={styles.tncWrapper}>
                    <BouncyCheckbox
                      size={25}
                      fillColor="green"
                      unfillColor="#FFFFFF"
                      iconStyle={{ borderColor: "green" }}
                      innerIconStyle={{ borderWidth: 2 }}
                      onPress={(isChecked) => setIsTncChecked(isChecked)}
                      disableText
                    />
                    <Text style={styles.tncTxtWrapper}>
                      {' '}
                      I accept the{' '}
                      <Text style={styles.tncLink} onPress={goToTerms}>
                        Terms & Conditions
                      </Text>
                    </Text>
                  </View>
                  {isSignupError || errorMessage ? (
                    <Text style={styles.danger}>{isSignupError || errorMessage}</Text>
                  ) : null}
                  <View style={styles.formAction}>
                {loader ? (
                  <View style={styles.btn}>
                    <ActivityIndicator size="small" color="#fff" />
                  </View>
                ) : (
                  <TouchableOpacity onPress={handleSubmit}>
                    <View style={styles.btn}>
                      <Text style={styles.btnText}>Sign up</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('Login');
                    }}
                    style={{marginTop: 'auto'}}>
                    <Text style={styles.formFooter}>
                      Already have an account? 
                      <Text style={{textDecorationLine: 'underline', color:'green'}}> Sign in Here</Text>
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </ImageBackground>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  header: {
    marginVertical: 36,
  },
  headerImg: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 36,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#1d1d1d',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#929292',
    textAlign: 'center',
  },
  form: {
    marginBottom: 24,
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
  },
  formAction: {
    marginVertical: 24,
  },
  formFooter: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
    textAlign: 'center',
    letterSpacing: 0.15,
    fontFamily: 'Montreal-Light',
    marginTop: 20
  },
  inputLabel: {
    fontSize: 17,
    fontWeight: '400',
    color: 'grey',
    marginVertical: 8,
    fontFamily: 'Montreal-Light',
  },
  inputControl: {
    height: 44,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    borderRadius: 12,
    fontSize: 15,
    fontWeight: '500',
    color: '#222',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    backgroundColor: 'green',
    borderColor: 'green',
  },
  btnText: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'Montreal-Light',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    backgroundColor: 'green',
    borderColor: 'green',
  },
  danger: {
    marginTop: 10,
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  checkbox: {
    width: 20,
    height: 20,
  },
  tncWrapper: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tncTxtWrapper: {
    color: '#000',
    marginLeft: 10,
    fontSize: 16,
    fontFamily: 'Montreal-Light',
    marginVertical: 20
  },
  tncLink: {
    color: 'blue',
    textDecorationLine: 'underline',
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
    marginTop: 20,
    marginBottom: 40
  },
});
