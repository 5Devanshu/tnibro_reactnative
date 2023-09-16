import AsyncStorage from '@react-native-async-storage/async-storage';
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isloader: false,
  isDashboardTabDataError: '',
  isDashboardTabDataSuccess: [],
  noDataFound: false,
  TabDataErrorMsg: '',
};

const dashboardTabDataSlice = createSlice({
  name: 'dashboardTabData',
  initialState,
  reducers: {
    getDashboardTabData(state, action) {
      state.isloader = true;
      state.isDashboardTabDataError = '';
      state.isDashboardTabDataSuccess = [];
      state.noDataFound = false;
    },
    getDashboardTabDataSuccess(state, action) {
      state.isloader = false;
      state.isDashboardTabDataError = '';
      state.isDashboardTabDataSuccess = action?.payload;
      state.isTabScreenerSaveData = action?.payload;
      if (action?.payload?.response.length == 0) {
        state.noDataFound = true;
      }
    },
    getDashboardTabDataFailure(state, action) {
      state.isloader = false;
      state.isDashboardTabDataError = action?.payload?.data;
      state.TabDataErrorMsg = action?.payload?.data?.response;
      state.isDashboardTabDataSuccess = '';
    },
  },
});
export const {
    getDashboardTabData,
    getDashboardTabDataSuccess,
    getDashboardTabDataFailure,
} =
dashboardTabDataSlice.actions;

export default dashboardTabDataSlice.reducer;