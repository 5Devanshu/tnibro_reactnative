import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  isloader: false,
  isadvisoryOpenTradeSuccess: '',
  isAdvisoryOpenTradeFail: '',
  isloading: false,
  isadvisoryCloseTradeSuccess: [],
  isadvisoryCloseTradeFail: '',
};

const AdvisoryTradeSlice = createSlice({
  name: 'AdvisoryTradeSlice',
  initialState,
  reducers: {
    AdvisoryOpenTrade(state, _) {
      state.isloader = true;
      state.isadvisoryOpenTradeSuccess = '';
      state.isAdvisoryOpenTradeFail = '';
    },
    AdvisoryOpenTradeSuccess(state, action) {
      state.isloader = false;
      state.isadvisoryOpenTradeSuccess = action?.payload;
      state.isAdvisoryOpenTradeFail = '';
    },
    AdvisoryOpenTradeFail(state, action) {
      state.isloader = false;
      state.isAdvisoryOpenTradeFail = action?.payload?.data;
      state.isadvisoryOpenTradeSuccess = '';
    },
    getclearDate(state) {
      state.isloader = false;
      state.isAdvisoryOpenTradeFail = '';
      state.isadvisoryOpenTradeSuccess = '';
    },
    AdvisoryCloseTrade(state, _) {
      state.isloading = true;
      state.isadvisoryCloseTradeSuccess = '';
      state.isadvisoryCloseTradeFail = '';
    },
    AdvisoryCloseTradeSuccess(state, action) {
      state.isloading = false;
      state.isadvisoryCloseTradeSuccess = action?.payload;
      state.isadvisoryCloseTradeFail = '';
    },
    AdvisoryCloseTradeFail(state, action) {
      state.isloading = false;
      state.isadvisoryCloseTradeSuccess = '';
      state.isadvisoryCloseTradeFail = action?.payload?.data;
    },
  },
});
export const {
  AdvisoryOpenTrade,
  AdvisoryOpenTradeSuccess,
  AdvisoryOpenTradeFail,
  AdvisoryCloseTrade,
  AdvisoryCloseTradeSuccess,
  AdvisoryCloseTradeFail,
} = AdvisoryTradeSlice.actions;

export default AdvisoryTradeSlice.reducer;
