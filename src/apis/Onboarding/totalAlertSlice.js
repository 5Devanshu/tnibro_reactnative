import AsyncStorage from '@react-native-async-storage/async-storage';
import {createSlice} from '@reduxjs/toolkit';
import {combineReducers} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isTotalAlertError: '',
  isTotalAlertSuccess: [],
  moreLoading: false,
  moreError: null,
  ifLisEnd: false,
  totalPages: 1,
  isLoaded: false,
  isdeletelAlertLiSuccess: '',
  isdeleteAlertLiError: '',
  iseditAlertLiSuccess: '',
  iseditAlertLiError: '',
};

const totalAlertSlice = createSlice({
  name: 'totalalert',
  initialState,
  reducers: {
    getTotalAlert(state, action) {
      if (action?.payload?.page_no === 1) {
        state.isLoading = true;
      } else {
        state.moreLoading = true;
      }
    },
    getTotalAlertSuccess(state, action) {
      state.isLoading = false;
      state.isTotalAlertSuccess = [...state.isTotalAlertSuccess, ...action?.payload?.response];
      state.isTotalAlertError = '';
      state.moreLoading = false;
      state.totalPages = Math.ceil(action.payload?.total_length / 10);
    },
    getTotalAlertFailure(state, action) {
      state.isLoading = false;
      state.isTotalAlertSuccess = [];
      state.isTotalAlertError = action.payload.data;
      state.moreLoading = false;
    },
    deleteAlert: (state, action) => {
      state.isTotalAlertSuccess = state.isTotalAlertSuccess.filter(
        item => item.id !== action.payload?.response,
      );
    },
    //// delete alert in alert screen
    deleteAlertList(state, action) {
      state.isLoaded = true;
    },
    resetList(state) {
      state.isTotalAlertSuccess = '';
    },
    deleteAlertListSuccess(state, action) {
      state.isLoaded = false;
      state.isdeletelAlertLiSuccess = action?.payload;
      state.isdeleteAlertLiError = '';
    },
    deleteAlertListFailure(state, action) {
      state.isLoaded = false;
      state.isdeletelAlertLiSuccess = '';
      state.isdeleteAlertLiError = action?.payload?.data;
    },
    ////// Edit Alert
    editAlertList(state, action) {
      state.isLoaded = true;
    },
    editAlertListSuccess(state, action) {
      state.isLoaded = false;
      state.iseditAlertLiSuccess = action?.payload;
      state.iseditAlertLiError = '';
    },
    editAlertListFailure(state, action) {
      state.isLoaded = false;
      state.iseditAlertLiSuccess = '';
      state.iseditAlertLiError = action?.payload?.data;
    },
  },
});

export const {
  getTotalAlert,
  getTotalAlertSuccess,
  getTotalAlertFailure,
  deleteAlertList,
  deleteAlertListSuccess,
  deleteAlertListFailure,
  editAlertList,
  editAlertListSuccess,
  editAlertListFailure,
  deleteAlert,
  resetList,
} = totalAlertSlice.actions;

export default totalAlertSlice.reducer;
