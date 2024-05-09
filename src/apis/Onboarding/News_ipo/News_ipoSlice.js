import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isnewsSuccess: '',
  isnewsError: '',
};

const News_ipoSlice = createSlice({
  name: 'news_ipoSlice',
  initialState,
  reducers: {
    getNews(state, _) {
      state.isLoading = true;
      state.isnewsSuccess = '';
      state.isnewsError = '';
    },
    getNewsSuccess(state, action) {
      state.isLoading = false;
      state.isnewsSuccess = action?.payload?.response;
      state.isnewsError = '';
    },
    getNewsFailure(state, action) {
      state.isLoading = false;
      state.isnewsSuccess = '';
      state.isnewsError = action.payload.data;
    },
  },
});

export const {getNews, getNewsSuccess, getNewsFailure} = News_ipoSlice.actions;

export default News_ipoSlice.reducer;
