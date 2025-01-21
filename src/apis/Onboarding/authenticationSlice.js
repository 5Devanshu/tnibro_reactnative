import AsyncStorage from '@react-native-async-storage/async-storage';
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  loader: false,
  countriesData: [],
  countrySelected: '',
  tabClickData: [],
  tabsData: [],
  isAccessToken: '',
  // signupData:null,
  isOtpVerifyError: '',
  isOtpVerifySuccess: '',
  // loginData: null,
  isLoginWithPhoneSuccess: null,
  isLoginWithEmail: null,
  isTableDataFailure: '',
  fcmToken: '',
  userData: null,
  isLoadingFcmToken: false,
  isFcmUploadSuccess: '',
  isFcmUploadError: '',
  isAlertLoading: false,
  isSetAlertSuccess: '',
  isSetAlertError: '',
  isSetAlertSymbol: '',
  isNotificationShown: false,
  notificationText: '',
  usedPhone: '',
  noTabClickData: false,
  profileLoader: false,
  getProfileDataSuccess: '',
  getProfileError: '',
  editProfileError: '',
  editProfileSuccess: '',
  editProfileLoader: false,
  isGetAlertLoading: false,
  isGetAlertError: '',
  isGetAlertSuccess: [],
  isdeleteAlertLoading: false,
  isdeleteAlertError: '',
  isdeleteAlertSuccess: '',
  isEditAlertLoading: false,
  isEditAlertError: '',
  isEditAlertSuccess: '',
  isLoginError: '',
};

function parseJwt(token) {
  var base64Url = token.split('.')[1];
  var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  var jsonPayload = decodeURIComponent(
    window
      .atob(base64)
      .split('')
      .map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join(''),
  );

  return JSON.parse(jsonPayload);
}

const authenticationSlice = createSlice({
  name: 'authentication',
  initialState,
  reducers: {
    login(state, action) {
      state.loader = true;
      state.isLoginError = '';
    },
    storeFcmToken(state, action) {
      state.fcmToken = action.payload;
    },
    loginSuccess(state, action) {
      const {payload} = action;
      // const resp = parseJwt(payload.access_token)
      const resp = payload.response;
      AsyncStorage.setItem('userId', resp?.id.toString());
      AsyncStorage.setItem('emailVerified', resp?.email_verified.toString());
      AsyncStorage.setItem('selectedCountry', resp?.country.toString());
      state.isAccessToken = payload.access_token;
      state.loader = false;
      state.isLoginWithEmail = action.payload;
      if (action.payload.status === 'failed') {
        state.isLoginError = action.payload.response;
      } else {
        state.isLoginError = '';
      }
    },
    loginFailure(state, action) {
      const {payload} = action;
      state.loader = false;
      state.isLoginError = action.payload.data.response || action.payload.statusText;
    },
    loginWithPhone(state, action) {
      state.loader = true;
      state.isLoginError = '';
      // state.loginData = action.payload
    },
    loginWithPhoneSuccess(state, action) {
      state.loader = false;
      state.isLoginWithPhoneSuccess = action.payload;
    },
    loginWithPhoneFailure(state, action) {
      state.loader = false;
      state.isLoginError = action.payload.data.response;
    },

    setInternalToken(state, action) {
      state.isAccessToken = action.payload;
    },
    signUp(state, action) {
      state.loader = true;
      // state.signupData = action.payload
      state.isSignupError = '';
      state.isSignupSuccess = '';
      if (action?.payload?.phoneno) {
        state.usedPhone = action?.payload?.phoneno;
      }
    },
    signUpSuccess(state, action) {
      state.loader = false;
      state.isSignupSuccess = action.payload.data;
      state.isAccessToken = action.payload?.data?.access_token;
      AsyncStorage.setItem('userId', action.payload?.data?.response?.id.toString());
      AsyncStorage.setItem(
        'emailVerified',
        action.payload?.data?.response?.email_verified.toString(),
      );
      state.isSignupError = '';
    },
    signUpFailure(state, action) {
      const {payload} = action;
      state.loader = false;
      state.isSignupSuccess = '';
      state.isSignupError = action.payload.data.response;
      state.usedPhone = '';
    },
    loginReset(state) {
      state.loader = false;
      state.isLoginError = '';
      state.isAccessToken = '';
      state.isLoginWithPhoneSuccess = '';
      state.isSignupError = '';
      state.isLoginWithEmail = '';
      state.isSignupSuccess = '';
      state.isOtpVerifyError = '';
      state.usedPhone = '';
      state.isOtpVerifySuccess = '';
      state.userData = '';
    },
    verifyOtp(state, action) {
      state.loader = true;
      state.isOtpVerifyError = '';
      state.isOtpVerifySuccess = '';
    },
    verifyOtpSuccess(state, action) {
      const {payload} = action;
      state.loader = false;
      state.isOtpVerifyError = '';
      state.isOtpVerifySuccess = payload?.data;
      state.isAccessToken = payload?.data.access_token;
      state.userData = payload?.data.response;
      AsyncStorage.setItem('userId', payload?.data?.response?.id.toString());
      AsyncStorage.setItem('selectedCountry', payload?.data?.response?.country);
      AsyncStorage.setItem('referralcode', payload?.data?.response?.referralcode);
    },
    verifyOtpFailure(state, action) {
      const {payload} = action;
      state.loader = false;
      state.isOtpVerifySuccess = '';
      state.isOtpVerifyError = action.payload.data.response;
    },
    getCountries(state, action) {
      state.loader = true;
      state.isLoginError = '';
    },
    getCountriesSuccess(state, action) {
      const {payload} = action;
      state.loader = false;
      state.countriesData = action.payload.data;
      state.isLoginError = '';
    },
    getCountriesFailure(state, action) {
      const {payload} = action;
      state.loader = false;
      state.isLoginError = '';
    },
    saveGlobalData(state, action) {
      const {payload} = action;
      state.countrySelected = action.payload;
    },
    // getTabsData(state) {
    //   state.loader = true;
    //   state.isLoginError = '';
    // },
    // getTabsDataSuccess(state, action) {
    //   const {payload} = action;
    //   state.loader = false;
    //   state.tabsData = payload.response || [];
    //   state.isLoginError = '';
    // },
    // getTabsDataFailure(state, action) {
    //   const {payload} = action;
    //   state.loader = false;
    //   state.isLoginError = '';
    // },
    // getTabClickData(state, action) {
    //   state.loader = true;
    //   state.isLoginError = '';
    //   state.tabClickData = []
    //   state.noTabClickData = false
    // },
    // getTabClickDataSuccess(state, action) {
    //   const {payload} = action;
    //   state.loader = false;
    //   state.tabClickData = payload.response;
    //   if (payload.response.length == 0) {
    //     state.noTabClickData = true
    //   }
    //   state.isLoginError = '';
    // },
    // getTabClickFailure(state, action) {
    //   const {payload} = action;
    //   state.loader = false;
    //   state.isTableDataFailure = payload.statusText;
    // },
    uploadFcmToken(state, action) {
      state.isLoadingFcmToken = true;
    },
    uploadFcmTokenSuccess(state, action) {
      state.isLoadingFcmToken = false;
      state.isFcmUploadError = '';
      state.isFcmUploadSuccess = action?.payload?.status;
    },
    uploadFcmTokenFailure(state, action) {
      state.isLoadingFcmToken = false;
      state.isFcmUploadError = action.payload.data;
      state.isFcmUploadSuccess = '';
    },
    setAlert(state, action) {
      state.isAlertLoading = true;
      state.isSetAlertSymbol = '';
    },
    setAlertSuccess(state, action) {
      state.isAlertLoading = false;
      state.isSetAlertError = '';
      state.isSetAlertSuccess = action?.payload?.status;
      state.isSetAlertSymbol = action?.payload?.response?.symbol;
    },
    setAlertFailure(state, action) {
      state.isAlertLoading = false;
      state.isSetAlertError = action.payload.data;
      state.isSetAlertSuccess = '';
    },
    getAlert(state, action) {
      state.isGetAlertLoading = true;
    },
    getAlertSuccess(state, action) {
      state.isGetAlertLoading = false;
      state.isGetAlertError = '';
      state.isGetAlertSuccess = action?.payload?.response || [];
    },
    getAlertFailure(state, action) {
      state.isGetAlertLoading = false;
      state.isGetAlertError = action.payload.data;
      state.isGetAlertSuccess = [];
    },
    deleteAlert(state, action) {
      state.isdeleteAlertLoading = true;
    },
    deleteAlertSuccess(state, action) {
      state.isdeleteAlertLoading = false;
      state.isdeleteAlertError = '';
      state.isdeleteAlertSuccess = action?.payload?.response;
    },
    deleteAlertFailure(state, action) {
      state.isdeleteAlertLoading = false;
      state.isdeleteAlertError = action.payload.data;
      state.isdeleteAlertSuccess = '';
    },
    resetAlert(state) {
      state.isSetAlertSuccess = '';
      state.isAlertLoading = false;
      state.isEditAlertError = '';
      state.isEditAlertSuccess = '';
      state.isdeleteAlertLoading = false;
      state.isdeleteAlertError = '';
      state.isdeleteAlertSuccess = '';
      state.isSetAlertError = '';
    },
    setNotification(state, action) {
      (state.isNotificationShown = action.payload.isVisible),
        (state.notificationText = action.payload.text);
    },
    getProfileData(state, action) {
      state.profileLoader = true;
      state.getProfileError = '';
    },
    getProfileDataSuccess(state, action) {
      state.profileLoader = false;
      state.getProfileError = '';
      state.getProfileSuccess = action.payload?.response || action.payload?.data;
    },
    getProfileDataError(state, action) {
      state.profileLoader = false;
      state.getProfileError = action.payload;
    },
    editProfileData(state, action) {
      state.editProfileLoader = true;
      state.editProfileError = '';
    },
    editProfileDataSuccess(state, action) {
      state.editProfileLoader = false;
      state.editProfileError = '';
      state.editProfileSuccess = action.payload.status;
    },
    editProfileDataError(state, action) {
      state.editProfileLoader = false;
      state.editProfileError = action.payload;
    },
    editProfileReset(state) {
      state.editProfileSuccess = '';
      state.editProfileError = '';
    },
    editAlert(state, action) {
      state.isAlertLoading = true;
      state.isEditAlertError = '';
    },
    editAlertSuccess(state, action) {
      state.isAlertLoading = false;
      state.isEditAlertError = '';
      state.isEditAlertSuccess = action.payload?.response;
    },
    editAlertFailure(state, action) {
      state.isAlertLoading = false;
      state.isEditAlertError = action.payload?.data?.response;
    },
    editAlertReset(state) {
      state.isAlertLoading = false;
      state.isEditAlertError = '';
      state.isEditAlertSuccess = '';
    },
    deleteAlertReset(state) {
      state.isdeleteAlertLoading = false;
      state.isdeleteAlertError = '';
      state.isdeleteAlertSuccess = '';
    },
  },
});

export const {
  login,
  loginSuccess,
  loginFailure,
  loginReset,
  signUp,
  signUpSuccess,
  signUpFailure,
  getCountries,
  getCountriesSuccess,
  getCountriesFailure,
  saveGlobalData,
  // getTabsData,
  // getTabsDataSuccess,
  // getTabsDataFailure,
  // getTabClickData,
  // getTabClickDataSuccess,
  // getTabClickFailure,
  // sortData,
  setInternalToken,
  verifyOtp,
  verifyOtpSuccess,
  verifyOtpFailure,
  loginWithPhone,
  loginWithPhoneSuccess,
  loginWithPhoneFailure,
  storeFcmToken,
  uploadFcmToken,
  uploadFcmTokenSuccess,
  uploadFcmTokenFailure,
  setAlert,
  setAlertSuccess,
  setAlertFailure,
  getAlert,
  getAlertSuccess,
  getAlertFailure,
  setNotification,
  resetAlert,
  getProfileData,
  getProfileDataSuccess,
  getProfileDataError,
  editProfileData,
  editProfileDataSuccess,
  editProfileDataError,
  editProfileReset,
  deleteAlert,
  deleteAlertSuccess,
  deleteAlertFailure,
  editAlert,
  editAlertSuccess,
  editAlertFailure,
  editAlertReset,
  deleteAlertReset,
} = authenticationSlice.actions;
export default authenticationSlice.reducer;
