import React, {useEffect, useState} from 'react';
import {signUp, loginReset} from '../../apis/Onboarding/authenticationSlice';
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
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import {useSelector, useDispatch} from 'react-redux';
import FormInput from '../../Components/FormInput';
import {PASSWORD_REGEX} from '../../constants';
import styles from './style';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import IMAGES from '../../Constants/enums/ImagesEnum';
import { scaleWidth } from '../../Constants/enums/Dimensions';

const abroadUser = {
  email: '',
  password: '',
};

const indianUser = {
  phoneno: '',
};

let signupTimeout = null;

export default function Login({navigation, route}) {
  const {height} = Dimensions.get('window');
  const {referred_by} = route?.params;

  const authenticationData = useSelector(state => state.authentication);
  const {countrySelected, isSignupSuccess, loader, isSignupError, isAccessToken} =
    authenticationData;
  const dispatch = useDispatch();
  const [isPasswordHidden, setPasswordHidden] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isTncChecked, setIsTncChecked] = useState(false);
  const [isSendMsg, setIsSendMsg] = useState(false);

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

  // const handleSession = async () => {
  //   try {
  //     await AsyncStorage.setItem('accessToken', isAccessToken);
  //     if (countrySelected !== 'India' && isSignupSuccess?.response?.email_verified=== false) {
  //       clearTimeout(signupTimeout)
  //       signupTimeout = setTimeout(() => {
  //         navigation.navigate('VerificationScreen');
  //       }, 1000)
  //     }
  //   } catch (error) {
  //   }
  // };

  useEffect(() => {
    if (isSignupSuccess) {
      if (countrySelected === 'India') {
        navigation.navigate('OtpVerify', {referred_by: referred_by});
      } else if (countrySelected !== 'India') {
        if (isSignupSuccess?.response?.email_verified === true) {
          // navigation.navigate('Home');
          navigation.navigate('DrawerNavigation');
        } else if (isSignupSuccess?.response?.email_verified === false) {
          navigation.navigate('VerificationScreen', {referred_by: referred_by});
        }
      }
    }
  }, [isSignupSuccess]);

  // useEffect(() => {
  //   if (isAccessToken) {
  //     handleSession();
  //   }
  // }, [isAccessToken])

  const goToTerms = () => {
    navigation.navigate('Tnc');
  };

  const handleSignup = values => {
    if (isTncChecked) {
      let requestBody = null;
      if (countrySelected === 'India') {
        requestBody = {
          phoneno: `91${values.phoneno}`,
          country: countrySelected,
          // signup referal code
        };
      } else {
        requestBody = {
          email: values.email,
          password: values.password,
          country: countrySelected,
          //signup referal code
        };
      }
      dispatch(signUp(requestBody));
    } else {
      setErrorMessage('Please accept the terms & conditions');
    }
  };
  const goBack = () => {
    dispatch(loginReset());
    navigation.navigate('Login');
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
            source={IMAGES.Tnibro_Back_Light}
            resizeMode="stretch"
            style={{flex: 1, paddingHorizontal: scaleWidth(30), backgroundColor: '#fff'}}>
            <View style={styles.header}>
              <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
            </View>
            <Text allowFontScaling={false} style={styles.selectBtnTxt}>
              {CONSTANT_TEXT.REGISTER}
            </Text>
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
                        maxLength={10} // Set the maximum length to 10 characters
                        onChangeText={handleChange('phoneno')}
                        placeholder="Mobile No."
                        placeholderTextColor="#6b7280"
                        style={styles.inputControl}
                        value={values.phoneno}
                      />
                      <Text allowFontScaling={false} style={{color: 'red'}}>
                        {touched.phoneno && errors.phoneno}
                      </Text>
                    </>
                  ) : (
                    <>
                      <Text allowFontScaling={false} style={styles.inputLabel}>
                        {CONSTANT_TEXT.EMAIL_USERNAME}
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
                  )}
                  {countrySelected !== 'India' ? (
                    <>
                      <Text allowFontScaling={false} style={styles.inputLabel}>
                        {CONSTANT_TEXT.PASSWORD}
                      </Text>
                      <FormInput
                        autoCorrect={false}
                        onChangeText={handleChange('password')}
                        placeholder="Password"
                        placeholderTextColor="#6b7280"
                        style={styles.inputControl}
                        value={values.password}
                        secureTextEntry={isPasswordHidden}
                        optionIcon={require('../../assets/eye.png')}
                        onOptionClick={handleOptionClick}
                      />
                      <Text allowFontScaling={false} style={{color: 'red'}}>
                        {touched.password && errors.password}
                      </Text>
                    </>
                  ) : null}
                  <View style={styles.tncWrapper}>
                    <BouncyCheckbox
                      size={25}
                      fillColor="green"
                      unfillColor="#FFFFFF"
                      iconStyle={{borderColor: 'green'}}
                      innerIconStyle={{borderWidth: 2}}
                      onPress={isChecked => setIsTncChecked(isChecked)}
                      disableText
                    />
                    <Text allowFontScaling={false} style={styles.tncTxtWrapper}>
                      {' '}
                      {CONSTANT_TEXT.I_ACCEPT_THE}{' '}
                      <Text allowFontScaling={false} style={styles.tncLink} onPress={goToTerms}>
                        {CONSTANT_TEXT.TERMS_AND_CONDITION}
                      </Text>
                    </Text>
                  </View>
                  {/* {countrySelected === 'India' ? (
                    <View style={styles.tncWrapper}>
                      <BouncyCheckbox
                        size={25}
                        fillColor="green"
                        unfillColor="#FFFFFF"
                        iconStyle={{borderColor: 'green'}}
                        innerIconStyle={{borderWidth: 2}}
                        onPress={isChecked => setIsSendMsg(isChecked)}
                        disableText
                      />
                      <Text style={styles.tncTxtWrapper}>Send the notification on whatsapp</Text>
                    </View>
                  ) : null} */}
                  {isSignupError || errorMessage ? (
                    <Text allowFontScaling={false} style={styles.danger}>
                      {isSignupError || errorMessage}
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
                            {CONSTANT_TEXT.SIGN_UP}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    )}
                  </View>
                  <TouchableOpacity onPress={goBack} style={{marginTop: 'auto'}}>
                    <Text allowFontScaling={false} style={styles.formFooter}>
                      {CONSTANT_TEXT.ALREADY_HAVE_ACCOUNT}
                      <Text
                        allowFontScaling={false}
                        style={{textDecorationLine: 'underline', color: 'green'}}>
                        {CONSTANT_TEXT.SIGN_IN_HERE}
                      </Text>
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
