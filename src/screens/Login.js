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
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {useSelector, useDispatch} from 'react-redux';
import {login, loginWithPhone} from '../apis/Onboarding/authenticationSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FormInput from '../Components/FormInput';

const abroadUser = {
  username: '',
  password: '',
};

const indianUser = {
  phone: '',
};

let loginTimeout = null

export default function Login({navigation}) {
  const {width, height} = Dimensions.get('window');
  const authenticationData = useSelector(state => state.authentication);
  const {countrySelected, isAccessToken, loader, isLoginError, isLoginWithPhoneSuccess} = authenticationData;
  const dispatch = useDispatch();
  const [isPasswordHidden, setPasswordHidden] = useState(true);

  useEffect(() => {
    if (isAccessToken) {
      handleSession();
    }
  }, [isAccessToken]);

  useEffect(() => {
    if (isLoginWithPhoneSuccess?.Details) {
      navigation.navigate('OtpVerify')
    }
  }, [isLoginWithPhoneSuccess]);

  const handleSession = async () => {
    try {
      await AsyncStorage.setItem('accessToken', isAccessToken);
      if (countrySelected !== 'India') {
        clearTimeout(loginTimeout)
        loginTimeout = setTimeout(() => {
          navigation.push('Home');
        }, 1000)
      }
    } catch (error) {
      console.log('HSERR::', error);
    }
  };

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
    if (countrySelected === 'India') {
      let requestBody = {
        phone: values.phone,
      };
      dispatch(loginWithPhone(requestBody));
    } else {
      let requestBody = {
        username: values.username,
        password: values.password,
      };
      dispatch(login(requestBody));
    }
  };

  const getValidationSchema = () => {
    if (countrySelected !== 'India') {
      return Yup.object().shape({
        username: Yup.string()
          .required('User name Required'),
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

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : ''}
      enabled
      keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={[styles.container, {marginTop: Platform.OS === 'ios' ? 40 : 0}]}>
        <ImageBackground source={require('../assets/tnibro-back-light.jpeg')} resizeMode="stretch" style={{ flex: 1, paddingHorizontal: 30, backgroundColor: '#fff' }}>
          <View style={styles.header}>
            <Image source={require('../assets/logotnibro-new.png')} style={styles.image1} />
          </View>
          <Text style={styles.selectBtnTxt}>Sign In</Text>
          <Formik
            initialValues={getInitialValuesSet()}
            onSubmit={handleLogin}
            validationSchema={getValidationSchema()}>
            {({handleChange, handleSubmit, values, errors, touched}) => (
              <View style={styles.form}>
                <View style={styles.input}>
                  {countrySelected !== 'India' ? (
                    <>
                      <Text style={styles.inputLabel}>Email address</Text>
                        <FormInput
                          autoCapitalize="none"
                          autoCorrect={false}
                          keyboardType="email-address"
                          onChangeText={handleChange('username')}
                          placeholder="Email"
                          placeholderTextColor="#6b7280"
                          style={styles.inputControl}
                          value={values.username}
                        />
                      <Text style={{color: 'red'}}>{touched.username && errors.username}</Text>
                    </>
                  ) : (
                    <>
                      <Text style={styles.inputLabel}>Phone number</Text>
                        <FormInput
                          autoCapitalize="none"
                          autoCorrect={false}
                          keyboardType="number-pad"
                          onChangeText={handleChange('phone')}
                          placeholder="Mobile"
                          placeholderTextColor="#6b7280"
                          style={styles.inputControl}
                          value={values.phone}
                        />
                      <Text style={{color: 'red'}}>{touched.phone && errors.phone}</Text>
                    </>
                  )}
                </View>
                {countrySelected !== 'India' && (
                  <View style={styles.input}>
                    <Text style={styles.inputLabel}>Password</Text>
                    <FormInput
                      autoCorrect={false}
                      onChangeText={handleChange('password')}
                      placeholder="Password"
                      placeholderTextColor="#6b7280"
                      style={styles.inputControl}
                      secureTextEntry={isPasswordHidden}
                      value={values.password}
                      optionIcon={require('../assets/eye.png')}
                      onOptionClick={handleOptionClick}
                    />
                    <Text style={{color: 'red'}}>{touched.password && errors.password}</Text>
                  </View>
                )}
                {isLoginError ? <Text style={styles.danger}>{isLoginError}</Text> : null}
                <View style={styles.formAction}>
                  {loader ? (
                    <View style={styles.btn}>
                      <ActivityIndicator size="small" color="#fff" />
                    </View>
                  ) : (
                    <TouchableOpacity onPress={handleSubmit}>
                      <View style={styles.btn}>
                        <Text style={styles.btnText}>Sign in</Text>
                      </View>
                    </TouchableOpacity>
                  )}
                </View>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('Signup');
                  }}
                  style={{marginTop: 'auto'}}>
                  <Text style={styles.formFooter}>
                    Don't have an account?
                    <Text style={{textDecorationLine: 'underline', color: 'green'}}> Sign Up{' '}Here</Text>
                  </Text>
                  <Text style={[styles.formFooter, {marginTop: 150, color: 'grey', textDecorationLine:'underline'}]} onPress={onGoBack}>Back</Text>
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
    marginTop: 50,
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
  },
  input: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#222',
    marginBottom: 8,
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
    borderRadius: 25,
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
  danger: {
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  keyboardAvoidingView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: '#fff'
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
    marginTop: 20
  },
});
