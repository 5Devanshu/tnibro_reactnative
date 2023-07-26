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
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {Formik} from 'formik';
import FormInput from '../../../Components/FormInput';
import {useDispatch, useSelector} from 'react-redux';
import {patchCnfPassword, postVerifyOtp} from '../../../apis/Onboarding/forgotPasswordSlice';
let loginTimeout : number | null = null;

interface ResetPasswordScreenProps {
  navigation: any; // Replace 'any' with appropriate navigation type
  route: any;
}

const ResetPasswordScreen: React.FC<ResetPasswordScreenProps> = ({navigation, route}) => {
  const {email} = route.params;
  const resetpasswordData = useSelector(state => state.forgotPassword);
  const {isCnfPasswordSuccess, isCnfPasswordError} = resetpasswordData;
  console.log('SUCCESSisCnfPasswordSuccess::::', isCnfPasswordSuccess);
  console.log('FAIL_isCnfPasswordError::::', isCnfPasswordError);

  const [isPasswordHidden, setPasswordHidden] = useState(true);
  const dispatch = useDispatch();

  const handleOptionClick = () => {
    setPasswordHidden(!isPasswordHidden);
  };

  const handleOnSubmit = values => {
    if (values.password === values.cfmpassword) {
      let requestBody = {
        email: email,
        password: values.password,
      };
      dispatch(patchCnfPassword(requestBody));
    }
  };
  const handleSession = () => {
    if (isCnfPasswordSuccess?.response) {
      clearTimeout(loginTimeout);
      loginTimeout = setTimeout(() => {
        navigation.navigate('Login');
      }, 1000);
    }
  };
  useEffect(() => {
    handleSession();
  }, [isCnfPasswordSuccess]);

  useEffect(() => {
    if (isCnfPasswordSuccess?.response) {
    }
  }, [isCnfPasswordSuccess]);
  const getValidationSchema = () => {};

  return (
    <ScrollView style={{backgroundColor: '#fff', flex: 1}}>
      <KeyboardAvoidingView behavior="position" style={styles.mainCon}>
        <View style={{padding: 20, margin: 10}}>
          <Pressable onPress={() => navigation.goBack()}>
            <Image source={IMAGES.Back_Arrow} style={{height: 30, width: 30}} />
          </Pressable>
        </View>
        <View style={{position: 'relative'}}>
          <View style={styles.loginIcon}>
            <Image source={IMAGES.ResetPassword} style={{height: 300, width: 300}} />
          </View>

          <View style={styles.container}>
            <View style={styles.loginLblCon}>
              <Text style={styles.loginLbl}>Reset {'   '} Password</Text>
            </View>
          </View>

          <Formik
            initialValues={{password: '', cfmpassword: ''}}
            onSubmit={handleOnSubmit}
            validationSchema={getValidationSchema()}>
            {({handleChange, handleSubmit, values, errors, touched}) => (
              <View style={styles.textCon}>
                <FormInput
                  autoCorrect={false}
                  onChangeText={handleChange('password')}
                  placeholder="New Password"
                  placeholderTextColor="#6b7280"
                  style={styles.textInput}
                  secureTextEntry={isPasswordHidden}
                  value={values.password}
                  optionIcon={IMAGES.Eye}
                  onOptionClick={handleOptionClick}
                />
                <Text style={{color: 'red'}}>{touched.password && errors.password}</Text>
                <FormInput
                  autoCorrect={false}
                  onChangeText={handleChange('cfmpassword')}
                  placeholder="Confirm Password"
                  placeholderTextColor="#6b7280"
                  style={styles.textInput}
                  secureTextEntry={isPasswordHidden}
                  value={values.cfmpassword}
                  optionIcon={IMAGES.Eye}
                  onOptionClick={handleOptionClick}
                />
                <View style={[{marginTop: 30}]}>
                  <Pressable onPress={handleSubmit} style={styles.LoginBtn}>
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
    // bottom: 40,
  },
  loginLbl: {
    color: '#000',
    fontSize: 40,
  },
  at: {
    alignSelf: 'center',
    width: '10%',
  },
  show: {
    alignSelf: 'center',
    width: '10%',
    position: 'relative',
    right: 20,
    zIndex: 10,
  },
  textBoxCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textCon: {
    // width: '90%',
    marginHorizontal: 20,
  },
  passCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  forgotAction: {
    paddingVertical: 20,
  },
  registerCon: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 10,
  },
  registerLbl: {
    color: '#0057ff',
  },
  registerNew: {
    color: '#aaa',
  },
  forgotLbl: {
    color: '#0057ff',
    textAlign: 'right',
  },
  LoginBtn: {
    backgroundColor: '#0057ff',
    borderRadius: 20,
  },
  loginBtnLbl: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '300',
    color: '#000',
    paddingVertical: 10,
  },
  devider: {
    borderBottomColor: '#aaa',
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginTop: 20,
  },
  or: {
    color: '#aaa',
    textAlign: 'center',
    backgroundColor: '#fff',
    width: 60,
    alignSelf: 'center',
    position: 'relative',
    bottom: 13,
  },
  deviderCon: {
    paddingVertical: 10,
  },
  googleIconCon: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 20,
    paddingHorizontal: 30,
  },
  googleLbl: {
    color: '#000',
    textAlign: 'center',
    paddingHorizontal: 30,
  },
  settingIcon: {
    width: 20,
    height: 20,
  },
});

export default ResetPasswordScreen;
