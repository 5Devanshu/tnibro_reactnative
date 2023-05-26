import AppLayout from '../Components/AppLayout';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableWithoutFeedback,
  ActivityIndicator,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import * as Yup from 'yup';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {editProfileData, editProfileReset, getProfileData} from '../apis/Onboarding/authenticationSlice';
import MenuListItem from '../Components/MenuItem';
import {useSelector} from 'react-redux';
import {Formik} from 'formik';
import FormInput from '../Components/FormInput';

const Profile: React.FC = (props: any) => {
  const {height} = Dimensions.get('window');
  const authenticationData = useSelector((state: any) => state.authentication);
  const {
    getProfileSuccess,
    profileLoader,
    editProfileLoader,
    editProfileSuccess,
  } = authenticationData;
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [formInitialValues, setFormInitialValues] = useState(null);
  const [profileData, setProfileData] = useState(null);

  const handleGoBack = () => {
    props?.navigation.openDrawer();
  };

  const handleEdit = async () => {
    if (!editMode) {
      if (getProfileSuccess?.email) {
        await setFormInitialValues({
          username: getProfileSuccess?.username || '',
          email: getProfileSuccess?.email || '',
        });
      } else {
        await setFormInitialValues({
          username: getProfileSuccess?.username || '',
          phoneno: getProfileSuccess?.phoneno || '',
        });
      }
      setEditMode(true);
    } else {
      setEditMode(false);
    }
  };

  const getProfileDetails = () => {
    AsyncStorage.getItem('userId').then(userId => {
      dispatch(getProfileData({
        userId: userId
      }));
    });
  }
  useEffect(() => {
    getProfileDetails()
  }, []);

  useEffect(() => {
    if (getProfileSuccess) {
      setProfileData(getProfileSuccess);
    }
  }, [getProfileSuccess]);

  const getValidationSchema = () => {
    if (getProfileSuccess?.phoneno) {
      return Yup.object().shape({
        username: Yup.string().required('Name is required'),
      });
    } else {
      return Yup.object().shape({
        username: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email').required('Email is required'),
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
      );;
    });
  };

  useEffect(() => {
    if (editProfileSuccess === 'success') {
      getProfileDetails()
      setEditMode(false)
      setTimeout(() => {
        dispatch(editProfileReset());
      }, 2000)
    }
  }, [editProfileSuccess])

  return (
    <AppLayout
      title="Profile"
      onBackPress={handleGoBack}
      rightControl={() => (
        <TouchableWithoutFeedback style={styles.rightContainer} onPress={handleEdit}>
          <Image
            alt=""
            resizeMode="contain"
            style={styles.rightIcon}
            source={!editMode ? require('../assets/edit.png'): require('../assets/rejected.png')}
          />
        </TouchableWithoutFeedback>
      )}
      isDashboard>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : ''}
        enabled
        keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 8 : 30}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {profileLoader ? (
            <View
              style={[
                styles.container,
                {height: (height * 67.46) / 100, justifyContent: 'center'},
              ]}>
              <ActivityIndicator size="large" color="blue" />
            </View>
          ) : (
            <View style={styles.container}>
              <View style={[styles.settingsHeader, {marginVertical: 10}]}>
                <Text style={styles.settingsHeaderTitle}>Profile</Text>
              </View>
              <>
                {editMode ? (
                  <Formik
                    initialValues={formInitialValues}
                    onSubmit={handleEditProfile}
                    validationSchema={getValidationSchema()}>
                    {({handleChange, handleBlur, handleSubmit, values, errors, touched}) => (
                      <>
                        <MenuListItem title="Name" isStatic />
                        <FormInput
                          autoCapitalize="none"
                          autoCorrect={false}
                          onChangeText={handleChange('username')}
                          placeholder="Name"
                          placeholderTextColor="#6b7280"
                          style={styles.inputControl}
                          value={values.username}
                        />
                        <Text style={{color: 'red'}}>{touched.username && errors.username}</Text>
                        <>
                          <MenuListItem title="Email" isStatic />
                          <FormInput
                            autoCapitalize="none"
                            autoCorrect={false}
                            onChangeText={handleChange('email')}
                            placeholder="Email address"
                            placeholderTextColor="#6b7280"
                            style={styles.inputControl}
                            value={values.email}
                            isDisabled={getProfileSuccess?.email ? true : false}
                          />
                          <Text style={{color: 'red'}}>{touched.email && errors.email}</Text>
                        </>
                        <>
                        <MenuListItem title="Phone" isStatic />
                          <FormInput
                            autoCapitalize="none"
                            autoCorrect={false}
                            keyboardType="number-pad"
                            onChangeText={handleChange('phoneno')}
                            placeholder="Phone number"
                            placeholderTextColor="#6b7280"
                            style={[styles.inputControl, {color:'silver'}]}
                            value={values.phoneno}
                            isDisabled={getProfileSuccess?.email ? false : true}
                          />
                          <Text style={{color: 'red'}}>{touched.phoneno && errors.phoneno}</Text>
                        </>
                        <View style={styles.formAction}>
                          {editProfileLoader ? (
                            <View style={styles.btn}>
                              <ActivityIndicator size="small" color="#fff" />
                            </View>
                          ) : (
                            <>
                              <TouchableOpacity onPress={handleSubmit}>
                                <View style={styles.btn}>
                                  <Text style={styles.btnText}>Save</Text>
                                </View>
                              </TouchableOpacity>
                              <Text style={{color: 'green', marginTop: 20, textAlign: 'center'}}>{editProfileSuccess === 'success' ? 'Profile Saved': ''}</Text>
                            </>
                          )}
                        </View>
                      </>
                    )}
                  </Formik>
                ) : (
                  <>
                    <MenuListItem title="Name" isStatic />
                    <Text style={styles.profileText}>{getProfileSuccess?.username}</Text>
                    <MenuListItem title="Email" isStatic />
                    <Text style={styles.profileText}>
                      {getProfileSuccess?.email || 'N/A'}
                    </Text>
                    <MenuListItem title="Phone" isStatic />
                    <Text style={styles.profileText}>
                      {getProfileSuccess?.phoneno || 'N/A'}
                    </Text>
                  </>
                )}
              </>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </AppLayout>
  );
};

const styles = StyleSheet.create({
  rightContainer: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    marginHorizontal: 30,
  },
  settingsHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 50,
  },
  settingsHeaderTitle: {
    color: '#2B5B1E',
    fontWeight: '400',
    fontSize: 30,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 20,
  },
  settingsItemText: {
    color: '#000',
    fontSize: 16,
  },
  settingIcon: {
    width: 20,
    height: 20,
    margin: 10,
  },
  avatar: {
    width: 100,
  },
  rightIcon: {
    width: 20,
    height: 20,
  },
  formAction: {
    marginVertical: 20,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    backgroundColor: 'green',
    borderColor: 'green',
  },
  btnText: {
    fontSize: 18,
    lineHeight: 26,
    color: '#fff',
    fontFamily: 'Montreal-Light',
  },
  profileText: {
    color: '#000',
    fontFamily: 'Montreal-Light',
    marginVertical: 20,
    borderBottomWidth: 1,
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
});

export default Profile;
