import {all, call, put, takeLatest, takeEvery} from 'redux-saga/effects';
import {
  login,
  loginSuccess,
  loginFailure,
  signUp,
  signUpSuccess,
  signUpFailure,
  getCountries,
  getCountriesSuccess,
  getCountriesFailure,
  getTabsData,
  getTabsDataSuccess,
  getTabsDataFailure,
  getTabClickData,
  getTabClickDataSuccess,
  getTabClickFailure,
  verifyOtp,
  verifyOtpSuccess,
  verifyOtpFailure,
  loginWithPhone,
  loginWithPhoneSuccess,
  loginWithPhoneFailure,
  uploadFcmTokenSuccess,
  uploadFcmTokenFailure,
  uploadFcmToken,
  setAlertSuccess,
  setAlertFailure,
  setAlert,
  getProfileDataSuccess,
  getProfileDataError,
  getProfileData,
  editProfileDataSuccess,
  editProfileDataError,
  editProfileData,
  getAlertSuccess,
  getAlertFailure,
  getAlert,
  deleteAlertSuccess,
  deleteAlertFailure,
  deleteAlert,
  editAlertSuccess,
  editAlertFailure,
  editAlert,
} from './authenticationSlice';
import { 
   verifyEmailOtp,
   verifyEmailOtpSuccess,
   verifyEmailOtpFailure,
  } from './verifyEmailOtpSlice'
import {postRequest, getRequest} from '../axiosClient';

import {getRequestAuth, postRequestAuth, putRequestAuth, patchRequestAuth, deleteRequestAuth} from '../axiosClientAuth';
import axios from 'axios';
import { getResendEmail, getResendEmailFailure, getResendEmailSuccess } from './resendEmailSlice';
import { getDashboardTabData ,getDashboardTabDataFailure,getDashboardTabDataSuccess} from './dashboardTabDataSlice';

function UserException(message) {
  this.response;
  this.message = message;
  this.name = 'UserException';
  this.status = 403;
}

function* loginAPI(action) {
  try {
    const response = yield call(() => postRequest('tnibroapp/enroll', action.payload));
    console.log('URLloginAPI',response);
    yield put(loginSuccess(response.data));
    if (response?.data?.is_email_verified) {
      yield put(getUserDetails());
    }
  } catch (error) {
    yield put(loginFailure(error.response));
  }
}

function* loginWithPhoneAPI(action) {
  try {
    // const response = yield call(() => getRequest(`login?phone=${action.payload.phone}`));
   const response = yield call(() => postRequest('tnibroapp/enroll',action.payload));
   yield put(loginWithPhoneSuccess(response.data));
    if (response?.data?.is_email_verified) {
      yield put(getUserDetails());
    }
  } catch (error) {
    yield put(loginWithPhoneFailure(error.response));
  }
}

function* signUpAPI(action) {
  try {
    // const response = yield call(() => postRequest('signup', action.payload)); //oldurl
    const response = yield call(() => postRequest('tnibroapp/enroll', action.payload));
    console.log('URLsignUpAPI',response);
    yield put(signUpSuccess(response));
  } catch (error) {
    yield put(signUpFailure(error.response));
  }
}

function* verifyOtpApi(action) {
    try {
    const response = yield call(() => postRequest('enroll/verifyotp', action.payload));
    console.log('response_verifie',response)
    yield put(verifyOtpSuccess(response));
  } catch (error) {
    yield put(verifyOtpFailure(error.response));
  }
}

function* countriesListApi(action) {
  try {
    const url = 'https://api.first.org/data/v1/countries';
    const response = yield call(() => axios.get(url));
    yield put(getCountriesSuccess(response.data));
  } catch (error) {
    yield put(getCountriesFailure(error));
  }
}

function* tabListApi(action) {
  try {
    const response = yield call(() => getRequestAuth('tnibroapp/publish_screener?publish=True'));
    yield put(getTabsDataSuccess(response.data));
  } catch (error) {
    yield put(getTabsDataFailure(error));
  }
}

function* tabClickApi(action) {
  let id = action.payload.id;
  let segment = action.payload.segment;
  try {
    const response = yield call(() => getRequestAuth(`tnibroapp/scanner?id=${id}&segment=${segment}`));
    yield put(getTabClickDataSuccess(response.data));
  } catch (error) {
    yield put(getTabClickFailure(error.response));
  }
}

function* fcmUploadApi(action) {
  let id = action.payload.userId;
  try {
    const response = yield call(() => patchRequestAuth(`tnibroapp/fcmtoken?userid=${id}`, {
      FCM_token: action.payload.FCM_token
    }));
    yield put(uploadFcmTokenSuccess(response.data));
  } catch (error) {
    yield put(uploadFcmTokenFailure(error.response));
    console.log('ERROORRRRrr',error.response)
  }
}

function* setAlertApi(action) {
  try {
    const response = yield call(() => postRequestAuth(`tnibroapp/alert`, action.payload));
    yield put(setAlertSuccess(response.data));
  } catch (error) {
    yield put(setAlertFailure(error.response));
  }
}

function* getAlertApi(action) {
  try {
    const response = yield call(() => getRequestAuth(`tnibroapp/alert?userid=` + action.payload.userId));
    yield put(getAlertSuccess(response.data));
  } catch (error) {
    yield put(getAlertFailure(error.response));
  }
}

function* fetchProfileDataAPI(action) {
  try {
    const response = yield call(() => getRequestAuth('user/userprofile?userid=' + action.payload.userId, action.payload));///new url
    yield put(getProfileDataSuccess(response.data));
    console.log('-----getProfileDataSuccess-------',getProfileDataSuccess);
  } catch (error) {
    yield put(getProfileDataError(error.response));
  }
}

function* editProfileDataAPI(action) {
  try {
    const response = yield call(() => patchRequestAuth('user/userprofile?userid=' + action.payload.userId, action.payload.request));
    yield put(editProfileDataSuccess(response.data));
  } catch (error) {
    yield put(editProfileDataError(error.response));
    console.log('error',error.response);
  }
}

function* deleteAlertApi(action) {
  try {
    const response = yield call(() => deleteRequestAuth(`tnibroapp/alert?alert_id=` + action.payload.id));
    yield put(deleteAlertSuccess(response.data));
  } catch (error) {
    yield put(deleteAlertFailure(error.response));
  }
}

function* editAlertApi(action) {
  try {
    const response = yield call(() => patchRequestAuth(`tnibroapp/alert?alert_id=` + action.payload.id, action.payload.reqParams));
    yield put(editAlertSuccess(response.data));
  } catch (error) {
    yield put(editAlertFailure(error.response));
  }
}

function* verifyEmailOtpApi(action){
   try{
    const response = yield call(() => postRequest('enroll/emailverify', action.payload));
    yield put(verifyEmailOtpSuccess(response));
   } catch(error){
    yield put(verifyEmailOtpFailure(error.response));
   }
}
function* getResendEmailApi(action){
  let id = action.payload.userid;
  try{
    const response= yield call(() => getRequestAuth(`enroll/emailverify?userid=${id}`, action.payload));
    yield put(getResendEmailSuccess(response.data));  
  } catch(error) {
    yield put(getResendEmailFailure(error.response));
  }
}
function* getDashboardTabDataApi(action){
  try{
    const response = yield call(()=>getRequestAuth(`tnibroapp/appscreener`,action.payload));
    console.log('getDashboardTabDataSuccess----->>>>',response)
    yield put(getDashboardTabDataSuccess(response.data));
  }catch(error){
    yield put (getDashboardTabDataFailure(error.response));
    console.log('ERRORR----->>>>',error.response)
  }
}

export default function* rootSaga() {
  yield all([
    takeLatest(login, loginAPI),
    takeLatest(signUp, signUpAPI),
    takeLatest(getCountries, countriesListApi),
    takeLatest(getTabsData, tabListApi),
    takeLatest(getTabClickData, tabClickApi),
    takeLatest(verifyOtp, verifyOtpApi),
    takeLatest(loginWithPhone, loginWithPhoneAPI),
    takeLatest(uploadFcmToken, fcmUploadApi),
    takeLatest(setAlert, setAlertApi),
    takeLatest(getProfileData, fetchProfileDataAPI),
    takeLatest(editProfileData, editProfileDataAPI),
    takeLatest(getAlert, getAlertApi),
    takeLatest(deleteAlert, deleteAlertApi),
    takeLatest(editAlert, editAlertApi),
    takeLatest(verifyEmailOtp,verifyEmailOtpApi),
    takeLatest(getResendEmail,getResendEmailApi),
    takeLatest(getDashboardTabData,getDashboardTabDataApi),
  ]);
}


