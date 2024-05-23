import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  ishomeScreemSuccess: '',
  ishomeScreenError: '',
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
  },
});

export const {getHomeScreen, getHomeScreenSuccess, getHomeScreenFailure} = HomeScreenSlice.actions;

export default HomeScreenSlice.reducer;
