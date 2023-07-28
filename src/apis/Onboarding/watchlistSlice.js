import AsyncStorage from '@react-native-async-storage/async-storage';
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isloader: false,
  isWatchlistSuccess: '',
  isWatchlistError: '',
  isdeleteWatchlistLoading: false,
  isdeleteWatchlistSuccess: '',
  isdeleteWatchlistError: '',
  isloading: false,
  isaddWatchlistSuccess: '',
  isaddWatchlistError: '',
  iseditWatchListSuccess: '',
  iseditWatchListError: '',
};

const totalWatchlistSlice = createSlice({
  name: 'totalWatchlist',
  initialState,
  reducers: {
    getWatchlist(state, action) {
      state.isloader = true;
      state.isWatchlistSuccess = '';
      state.isWatchlistError = '';
    },
    getWatchlistSuccess(state, action) {
      state.isloader = false;
      state.isWatchlistSuccess = action?.payload;
      state.isWatchlistError = '';
    },
    getWatchlistFailure(state, action) {
      state.isloader = false;
      state.isWatchlistSuccess = '';
      state.isWatchlistError = action?.payload;
    },
    deleteWatchlist(state, action) {
      state.isdeleteWatchlistLoading = true;
    },
    deleteWatchlistSuccess(state, action) {
      state.isdeleteWatchlistLoading = false;
      state.isdeleteWatchlistSuccess = action?.payload;
      state.isdeleteWatchlistError = '';
    },
    deleteWatchlistFailure(state, action) {
      state.isdeleteWatchlistLoading = false;
      state.isdeleteWatchlistSuccess = '';
      state.isdeleteWatchlistError = action.payload.data;
    },
    addWatchList(state, action) {
      state.isloading = true;
      state.isaddWatchlistSuccess = '';
      state.isaddWatchlistError = '';
    },
    addWatchListSuccess(state, action) {
      state.isloading = false;
      state.isaddWatchlistSuccess = action?.payload;
      state.isaddWatchlistError = '';
    },
    addWatchListFailure(state, action) {
      state.isloading = false;
      state.isaddWatchlistSuccess = '';
      state.isaddWatchlistError = action?.payload;
    },
    editWatchList(state, action) {
      state.isloading = true;
      state.iseditWatchListSuccess = '';
      state.iseditWatchListError = '';
    },
    editWatchListSuccess(state, action) {
      state.isloading = false;
      state.iseditWatchListSuccess = action?.payload;
      state.iseditWatchListError = '';
    },
    editWatchListFailure(state, action) {
      state.isloading = false;
      state.iseditWatchListSuccess = '';
      state.iseditWatchListError = action?.payload;
    },
  },
});

export const {
  getWatchlist,
  getWatchlistSuccess,
  getWatchlistFailure,
  deleteWatchlist,
  deleteWatchlistSuccess,
  deleteWatchlistFailure,
  addWatchList,
  addWatchListSuccess,
  addWatchListFailure,
  editWatchList,
  editWatchListSuccess,
  editWatchListFailure,
} = totalWatchlistSlice.actions;

export default totalWatchlistSlice.reducer;
