import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isSectorStockSuccess: [],
  isSectorStockError: '',
};

const SectorStockSlice = createSlice({
  name: 'SectorStockSlice',
  initialState,
  reducers: {
    getSectorStock(state, action) {
      state.isLoading = true;
      state.isSectorStockError = '';
      state.isSectorStockSuccess =  [];
    },
    getSectorStockSuccess(state, action) {
      state.isLoading = false;
      state.isSectorStockSuccess = action?.payload?.response;
      state.isSectorStockError = '';
    },
    getSectorStockFailure(state, action) {
      state.isLoading = false;
      state.isSectorStockSuccess = '';
      state.isSectorStockError = action.payload.data;
    },
  },
});

export const {getSectorStock, getSectorStockSuccess, getSectorStockFailure} =
  SectorStockSlice.actions;

export default SectorStockSlice.reducer;
