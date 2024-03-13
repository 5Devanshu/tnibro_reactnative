import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  ispriceActionSuccess: [],
  ispriceActionError: '',
};

const PriceActionSlice = createSlice({
  name: 'PriceActionSlice',
  initialState,
  reducers: {
    getPriceAction(state, action) {
      state.isLoading = true;
      state.ispriceActionSuccess = [];
      state.ispriceActionError = '';
    },
    getPriceActionSuccess(state, action) {
      state.isLoading = false;
      state.ispriceActionSuccess = action?.payload?.response;
      state.ispriceActionError = '';
    },
    getPriceActionFailure(state, action) {
      state.isLoading = false;
      state.ispriceActionSuccess = '';
      state.ispriceActionError = action.payload.data;
    },
  },
});

export const {getPriceAction, getPriceActionSuccess, getPriceActionFailure} = PriceActionSlice.actions;

export default PriceActionSlice.reducer;
