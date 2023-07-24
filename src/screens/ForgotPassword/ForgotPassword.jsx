import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  Pressable,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Image,
  ScrollView,
} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import FormInput from '../../Components/FormInput';
import {Formik} from 'formik';
import {useDispatch, useSelector} from 'react-redux';
import {getforgotPasswordEmail} from '../../apis/Onboarding/forgotPasswordSlice';
let loginTimeout = null;

const ForgotPasswordScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const [isemail, setEmail] = useState('');
  const fogotpasswordData = useSelector(state => state.forgotPassword);
  const {isFogotpasswordSuccess, isFogotPasswordError} = fogotpasswordData;

  const handleOnSubmit = values => {
    setEmail(values.email);
    let requestBody = {
      user_email: values.email,
    };
    dispatch(getforgotPasswordEmail(requestBody));
  };
  const getValidationSchema = () => {};

  const handleSession = () => {
    if (isFogotpasswordSuccess?.response) {
      clearTimeout(loginTimeout);
      loginTimeout = setTimeout(() => {
        navigation.navigate('ForgotOtpScreen', {
          email: isemail,
        });
      }, 1000);
    }
  };
  useEffect(() => {
    handleSession();
  }, [isFogotpasswordSuccess]);

  return (
    <ScrollView style={{backgroundColor: '#fff', flex: 1}}>
      <KeyboardAvoidingView behavior="position" style={styles.mainCon}>
        <View style={{padding: 25, margin: 10}}>
          <Pressable onPress={() => navigation.goBack()}>
            <Image source={IMAGES.Back_Arrow} style={{height: 30, width: 30}} />
          </Pressable>
        </View>
        <View style={{position: 'relative'}}>
          <View style={styles.loginIcon}>
            <Image source={IMAGES.Forgot_Image} style={{height: 320, width: 320}} />
          </View>
          <View style={styles.container}>
            <View style={styles.loginLblCon}>
              <Text style={styles.loginLbl}>Forgot Password?</Text>
            </View>
            <View style={styles.forgotDes}>
              <Text style={styles.forgotDesLbl}>
                Don't worry! It happens, please enter the address associated with your account
              </Text>
            </View>
          </View>

          <Formik
            initialValues={{email: ''}}
            onSubmit={handleOnSubmit}
            validationSchema={getValidationSchema()}>
            {({handleChange, handleSubmit, values, errors, touched}) => (
              <View style={styles.textCon}>
                <FormInput
                  autoCapitalize="none"
                  autoCorrent={false}
                  keyboardType="email-address"
                  onChangeText={handleChange('email')}
                  placeholder={'Email ID'}
                  placeholderTextColor="#6b7280"
                  style={styles.textInput}
                  value={values.email}
                />
                <Text style={{color: 'red'}}>
                  {touched.email && isFogotPasswordError?.response}
                </Text>
                <View style={[{marginTop: 40}]}>
                  <Pressable style={styles.LoginBtn} onPress={handleSubmit}>
                    <Text style={styles.loginBtnLbl}>Submit</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </Formik>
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
    flexDirection: 'column',
    justifyContent: 'space-around',
  },
  container: {
    paddingHorizontal: 20,
  },
  loginLblCon: {
    position: 'relative',
  },
  loginLbl: {
    color: '#000',
    fontSize: 40,
  },
  at: {
    alignSelf: 'center',
    width: '10%',
  },

  textCon: {
    marginHorizontal: 20,
    //   width: '90%',
  },

  textInput: {
    borderBottomColor: '#aaa',
    borderWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    color: '#000',
    fontSize: 16,
    height: 40,
  },

  LoginBtn: {
    backgroundColor: '#0057ff',
    borderRadius: 20,
  },
  loginBtnLbl: {
    textAlign: 'center',
    fontSize: 16,
    color: '#fff',
    paddingVertical: 10,
  },

  forgotDes: {
    position: 'relative',
    marginTop: 15,
    //bottom: 35,
  },
  forgotDesLbl: {
    color: '#000',
  },
});
export default ForgotPasswordScreen;
