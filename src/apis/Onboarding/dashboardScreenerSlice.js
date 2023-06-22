import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loader: false,
    isdashboardScreenerError: '',
    isdashboardScreenerSuccess: '',
}
const dashboardScreenerSlice = createSlice({
    name: 'dashboardscreener',
    initialState,
    reducers: {
        dashboardScreener(state, action) {
            state.loader = true;
            state.isdashboardScreenerError = '';
            state.isdashboardScreenerSuccess = '';
        },
        dashboardScreenerSuccess(state, action) {
            state.loader = false;
            state.isdashboardScreenerError = '';
            state.isdashboardScreenerSuccess = action.payload?.data?.response;
        },
        dashboardScreenerFailure(state, action) {
            state.loader = false;
            state.isdashboardScreenerError = action?.payload;
            state.isdashboardScreenerSuccess = '';
        },
    }
});
export const {
    dashboardScreener,
    dashboardScreenerSuccess,
    dashboardScreenerFailure
} = dashboardScreenerSlice.actions;

export default dashboardScreenerSlice.reducer;
