import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Dimensions,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {editProfileData, getProfileData} from '../../apis/Onboarding/authenticationSlice';
import {COLORS, SCREEN_WIDTH, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import LinearGradient from 'react-native-linear-gradient';
import FONTS from '../../Constants/enums/Fonts';

const UpdateProfileField = ({isVisible, onClose, onSubmit}) => {
  const {height} = Dimensions.get('window');
  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess, profileLoader, editProfileLoader, editProfileSuccess} =
    authenticationData;
  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const {isLoading} = paymentData;
  const dispatch = useDispatch();
  const [formInitialValues, setFormInitialValues] = useState({
    username: (getProfileSuccess && getProfileSuccess?.username) || '',
    email: (getProfileSuccess && getProfileSuccess?.email) || '',
    phoneno: (getProfileSuccess && getProfileSuccess?.phoneno) || '',
  });
  console.log('formInitialValues', formInitialValues);
  const getProfileDetails = () => {
    AsyncStorage.getItem('userId').then(userId => {
      dispatch(
        getProfileData({
          userId: userId,
        }),
      );
    });
  };
  useEffect(() => {
    getProfileDetails();
  }, []);
  useEffect(() => {
    const updateFormInitialValues = async () => {
      if (getProfileSuccess?.email) {
        setFormInitialValues({
          username: (getProfileSuccess && getProfileSuccess?.username) || '',
          email: (getProfileSuccess && getProfileSuccess?.email) || '',
          phoneno: (getProfileSuccess && getProfileSuccess?.phoneno) || '',
        });
      }
    };
    updateFormInitialValues();
  }, [getProfileSuccess]);

  const getValidationSchema = () => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (getProfileSuccess?.phoneno) {
      return Yup.object().shape({
        username: Yup.string().required('Name is required'),
      });
    } else {
      return Yup.object().shape({
        username: Yup.string().required('Name is required'),
        email: Yup.string()
          .matches(emailRegex, 'Invalid email address')
          .email('Invalid email')
          .required('Email is required'),
      });
    }
  };
  const handleEditProfile = (values: any) => {
    AsyncStorage.getItem('userId').then(userId => {
      dispatch(
        editProfileData({
          userId: userId,
          request: values,
        }),
      );
    });
  };

  return (
    <Modal visible={isVisible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View style={styles.mainContainer}>
        <TouchableOpacity style={styles.outterBtn} activeOpacity={1} onPress={onClose} />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {profileLoader ? (
            <View
              style={[
                styles.container,
                {height: (height * 67.46) / 100, justifyContent: 'center'},
              ]}>
              <ActivityIndicator size="large" color="blue" />
            </View>
          ) : (
            <View style={styles.innerView}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => Keyboard.dismiss()}></TouchableOpacity>
              <View style={styles.lineView} />

              <Formik
                initialValues={formInitialValues}
                validationSchema={getValidationSchema()}
                onSubmit={onSubmit}>
                {({handleChange, handleBlur, handleSubmit, values, errors, touched}) => (
                  <View style={styles.form}>
                    <Text style={styles.head}>Name</Text>
                    <TextInput
                      allowFontScaling={false}
                      autoCapitalize="none"
                      autoCorrect={false}
                      onChangeText={handleChange('username')}
                      placeholder="Name"
                      value={values.username}
                      placeholderTextColor="#6b7280"
                      onBlur={handleBlur('username')}
                      style={styles.input}
                    />
                    {touched.username && errors.username && (
                      <Text style={styles.error}>{errors?.username}</Text>
                    )}

                    <Text style={styles.head}>Phone</Text>
                    <TextInput
                      allowFontScaling={false}
                      autoCapitalize="none"
                      autoCorrect={false}
                      keyboardType="number-pad"
                      onChangeText={handleChange('phoneno')}
                      style={[styles.input, {color: 'silver'}]}
                      onBlur={handleBlur('phoneno')}
                      value={values.phoneno}
                      editable={false}
                      selectTextOnFocus={false}
                    />
                    {touched.phoneno && errors.phoneno && (
                      <Text style={styles.error}>{errors.phone}</Text>
                    )}

                    <Text style={styles.head}>Email</Text>
                    <TextInput
                      style={styles.input}
                      allowFontScaling={false}
                      autoCapitalize="none"
                      autoCorrect={false}
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      placeholder="Email address"
                      placeholderTextColor="#6b7280"
                      value={values.email}
                      keyboardType="email-address"
                      // editable={false}
                    />
                    {touched.email && errors.email && (
                      <Text style={styles.error}>{errors.email}</Text>
                    )}

                    <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
                      <TouchableOpacity onPress={handleSubmit}>
                        <View style={styles.gradientStyle}>
                          {isLoading ? (
                            <ActivityIndicator size="small" color="#fff" />
                          ) : (
                            <Text allowFontScaling={false} style={[styles.buttonText]}>
                              Save and Pay now
                            </Text>
                          )}
                        </View>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                )}
              </Formik>
            </View>
          )}
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    // backgroundColor: 'yellow',
    borderRadius: 10,
  },
  head: {
    fontSize: normalizeFont(16),
    color: COLORS.Black,
    fontFamily: FONTS.RobotoRegular,
  },

  outterBtn: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  graidentView: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginTop: scaleHeight(20),
  },
  gradientStyle: {
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(72),
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '500',
    textAlign: 'center',
    fontSize: normalizeFont(16),
    fontFamily: FONTS.RobotoMedium,
  },
  innerView: {
    width: '100%',
    paddingHorizontal: scaleWidth(20),
    paddingBottom: scaleHeight(54),
    paddingTop: scaleHeight(7),
    backgroundColor: COLORS.white,
    borderTopLeftRadius: scaleHeight(24),
    borderTopRightRadius: scaleHeight(24),
  },
  lineView: {
    width: scaleWidth(37),
    height: scaleHeight(4),
    alignSelf: 'center',
    backgroundColor: COLORS.RGB_173_173_173,
    marginBottom: scaleHeight(20),
    borderRadius: scaleHeight(2),
  },
  mainContainer: {
    flex: 1,
    height: '100%',
    width: SCREEN_WIDTH,
    backgroundColor: COLORS.LIGHT_GRAY,
    // backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  form: {
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    fontSize: normalizeFont(16),
    color:'#000'
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});

export default React.memo(UpdateProfileField);
