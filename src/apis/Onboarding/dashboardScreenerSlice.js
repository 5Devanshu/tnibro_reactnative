import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loader: false,
    isdashboardScreenerError: '',
    isdashboardScreenerSuccess: '',
    isTableDataFailure: '',
    noTabClickData: false,
}
const dashboardScreenerSlice = createSlice({
    name: 'dashboardscreener',
    initialState,
    reducers: {
        dashboardScreener(state, action) {
            state.loader = true;
            state.isdashboardScreenerError = '';
            state.isdashboardScreenerSuccess = '';
            state.noTabClickData = false
        },
        dashboardScreenerSuccess(state, action) {
            const { payload } = action;
            state.loader = false;
            state.isdashboardScreenerError = '';
            state.isdashboardScreenerSuccess = action.payload?.data?.response;
            if (payload.data?.response.length == 0) {
                state.noTabClickData = true
            }
            state.isLoginError = '';
        },
        dashboardScreenerFailure(state, action) {
            state.loader = false;
            state.isdashboardScreenerError = action?.payload;
            state.isdashboardScreenerSuccess = '';
            state.isTableDataFailure = action?.payload?.statusText;
        },
    }
});
export const {
    dashboardScreener,
    dashboardScreenerSuccess,
    dashboardScreenerFailure
} = dashboardScreenerSlice.actions;

export default dashboardScreenerSlice.reducer;
