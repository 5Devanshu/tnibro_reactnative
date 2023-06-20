import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isloader: false,
    isDashboardTabDataError: '',
    isDashboardTabDataSuccess: '',
}

const dashboardTabDataSlice = createSlice({
    name: 'dashboardTabData',
    initialState,
    reducers: {
        getDashboardTabData(state, action) {
            state.isloader = true
            state.isDashboardTabDataError = ''
            state.isDashboardTabDataSuccess = ''
        },
        getDashboardTabDataSuccess(state, action) {
            state.isloader = false
            state.isDashboardTabDataError = ''
            state.isDashboardTabDataSuccess = action?.payload
        },
        getDashboardTabDataFailure(state, action) {
            state.isloader = false
            state.isDashboardTabDataError = action?.payload
            state.isDashboardTabDataSuccess = ''
        },
    }
});
export const {
    getDashboardTabData,
    getDashboardTabDataSuccess,
    getDashboardTabDataFailure
} = dashboardTabDataSlice.actions;

export default dashboardTabDataSlice.reducer;