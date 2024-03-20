import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isCreateSubscSuccess: [],
  isCreateSubscFail: '',
  isLoadingPlan: false,
  isSubscPlanSuccess: [],
  isSubscPlanFail: '',
  isLoadingPaymentOrder: false,
  ispaymentOrderSuccess: [],
  ispaymentOrderFail: '',
  isLoadingPaymentVerify: false,
  isPaymentVerifySuccess: [],
  isPaymentVerifyFail: '',
};

const CreateSubscSlice = createSlice({
  name: 'CreateSubscSlice',
  initialState,
  reducers: {
    CreateSubscription(state, action) {
      state.isLoading = true;
      state.isCreateSubscSuccess = [];
      state.isCreateSubscFail = '';
    },
    CreateSubscriptionSuccess(state, action) {
      state.isLoading = false;
      state.isCreateSubscSuccess = action?.payload;
      state.isCreateSubscFail = '';
    },
    CreateSubscriptionFailure(state, action) {
      state.isLoading = false;
      state.isCreateSubscSuccess = '';
      state.isCreateSubscFail = action?.payload?.data;
    },
    //Getting the subscription plan

    getSubscriptionPlan(state, action) {
      state.isLoadingPlan = true;
      state.isSubscPlanSuccess = [];
      state.isSubscPlanFail = '';
    },
    getSubscriptionPlanSuccess(state, action) {
      state.isLoadingPlan = false;
      state.isSubscPlanSuccess = action?.payload;
      state.isSubscPlanFail = '';
    },
    getSubscriptionPlanFailure(state, action) {
      state.isLoadingPlan = false;
      state.isSubscPlanSuccess = '';
      state.isSubscPlanFail = action?.payload?.data;
    },
    //payment_order
    PaymentOrder(state, action) {
      state.isLoadingPaymentOrder = true;
      state.ispaymentOrderSuccess = [];
      state.ispaymentOrderFail = '';
    },
    PaymentOrderSuccess(state, action) {
      state.isLoadingPaymentOrder = false;
      state.ispaymentOrderSuccess = action?.payload;
      state.ispaymentOrderFail = '';
    },
    PaymentOrderFailure(state, action) {
      state.isLoadingPaymentOrder = false;
      state.ispaymentOrderSuccess = '';
      state.ispaymentOrderFail = action?.payload?.data;
    },
    /////PaymentVerify
    PaymentVerify(state, action) {
      state.isLoadingPaymentVerify = true;
      state.isPaymentVerifySuccess = [];
      state.isPaymentVerifyFail = '';
    },
    PaymentVerifySuccess(state, action) {
      state.isLoadingPaymentVerify = false;
      state.isPaymentVerifySuccess = action?.payload;
      state.isPaymentVerifyFail = '';
    },
    PaymentVerifyFailure(state, action) {
      state.isLoadingPaymentVerify = false;
      state.isPaymentVerifySuccess = '';
      state.isPaymentVerifyFail = action?.payload?.data;
    },
  },
});

export const {
  CreateSubscription,
  CreateSubscriptionSuccess,
  CreateSubscriptionFailure,
  getSubscriptionPlan,
  getSubscriptionPlanSuccess,
  getSubscriptionPlanFailure,
  PaymentOrder,
  PaymentOrderSuccess,
  PaymentOrderFailure,
  PaymentVerify,
  PaymentVerifySuccess,
  PaymentVerifyFailure,
} = CreateSubscSlice.actions;

export default CreateSubscSlice.reducer;
