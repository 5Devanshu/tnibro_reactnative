import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  ishomeScreemSuccess: '',
  ishomeScreenError: '',
  ishome_stockSuccess: '',
  ishome_stockError: '',
  isLoad: false,
  ismarket_trendsSuccess: '',
  ismarket_trendsError: '',
};

const HomeScreenSlice = createSlice({
  name: 'HomeScreenSlice',
  initialState,
  reducers: {
    getHomeScreen(state, _) {
      state.isLoading = true;
      state.ishomeScreemSuccess = '';
      state.ishomeScreenError = '';
    },
    getHomeScreenSuccess(state, action) {
      state.isLoading = false;
      state.ishomeScreemSuccess = action?.payload;
      state.ishomeScreenError = '';
    },
    getHomeScreenFailure(state, action) {
      state.isLoading = false;
      state.ishomeScreemSuccess = '';
      state.ishomeScreenError = action.payload.data;
    },
    home_stock_screen(state, action) {
      state.isLoading = true;
      state.ishome_stockSuccess = '';
      state.ishome_stockError = '';
    },
    home_stock_screenSuccess(state, action) {
      state.isLoading = false;
      state.ishome_stockSuccess = action?.payload;
      state.ishome_stockError = '';
    },
    home_stock_screenFailure(state, action) {
      state.isLoading = false;
      state.ishome_stockSuccess = '';
      state.ishome_stockError = action.payload.data;
    },
    //market_trends
    market_trends(state, action) {
      state.isLoad = true;
      state.ismarket_trendsSuccess = '';
      state.ismarket_trendsError = '';
    },
    market_trends_Success(state, action) {
      state.isLoad = false;
      state.ismarket_trendsSuccess = action?.payload;
      state.ismarket_trendsError = '';
    },
    market_trends_Failure(state, action) {
      state.isLoad = false;
      state.ismarket_trendsSuccess = '';
      state.ismarket_trendsError = action.payload.data;
    },
  },
});

export const {
  getHomeScreen,
  getHomeScreenSuccess,
  getHomeScreenFailure,
  home_stock_screen,
  home_stock_screenSuccess,
  home_stock_screenFailure,
  market_trends,
  market_trends_Success,
  market_trends_Failure,
} = HomeScreenSlice.actions;

export default HomeScreenSlice.reducer;
