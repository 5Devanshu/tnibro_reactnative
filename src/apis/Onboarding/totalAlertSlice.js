import AsyncStorage from '@react-native-async-storage/async-storage';
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isTotalAlertError: '',
  isTotalAlertSuccess: [],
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
      state.isLoading = true;
    },
    getTotalAlertSuccess(state, action) {
      state.isLoading = false;
      state.isTotalAlertSuccess = action?.payload?.response || [];
      state.isTotalAlertError = '';
    },
    getTotalAlertFailure(state, action) {
      state.isLoading = false;
      state.isTotalAlertSuccess = [];
      state.isTotalAlertError = action.payload.data;
    },
    //// delete alert in alert screen
    deleteAlertList(state, action) {
      state.isLoading = true;
    },
    deleteAlertListSuccess(state, action) {
      state.isLoading = false;
      state.isdeletelAlertLiSuccess = action?.payload;
      state.isdeleteAlertLiError = '';
    },
    deleteAlertListFailure(state, action) {
      state.isLoading = false;
      state.isdeletelAlertLiSuccess = '';
      state.isdeleteAlertLiError = action?.payload?.data;
    },
    ////// Edit Alert
    editAlertList(state, action) {
      state.isLoading = true;
    },
    editAlertListSuccess(state, action) {
      state.isLoading = false;
      state.iseditAlertLiSuccess = action?.payload;
      state.iseditAlertLiError = '';
    },
    editAlertListFailure(state, action) {
      state.isLoading = false;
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
} = totalAlertSlice.actions;

export default totalAlertSlice.reducer;
