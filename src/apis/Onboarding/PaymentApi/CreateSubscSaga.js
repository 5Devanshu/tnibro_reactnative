import {all, call, put, takeLatest} from 'redux-saga/effects';
import {getRequestAuth, postRequestAuth} from '../../axiosClientAuth';
import {
  CreateSubscription,
  CreateSubscriptionFailure,
  CreateSubscriptionSuccess,
  getSubscriptionPlan,
  getSubscriptionPlanFailure,
  getSubscriptionPlanSuccess,
  PaymentOrder,
  PaymentOrderFailure,
  PaymentOrderSuccess,
  PaymentVerify,
  PaymentVerifySuccess,
  PaymentVerifyFailure,
} from './CreateSubscSlice';

function* CreateSubscriptionApi(action) {
  let id = action?.payload?.userid;
  try {
    const response = yield call(() =>
      postRequestAuth(`subscription/user_subscription`, action.payload),
    );
    yield put(CreateSubscriptionSuccess(response?.data));
  } catch (error) {
    yield put(CreateSubscriptionFailure(error?.response));
  }
}
function* getSubscriptionPlanApi(action) {
  let id = action?.payload?.userid;
  try {
    const response = yield call(() =>
      getRequestAuth(`subscription/user_subscription?userid=${id}`, action.payload),
    );
    yield put(getSubscriptionPlanSuccess(response?.data));
  } catch (error) {
    yield put(getSubscriptionPlanFailure(error?.response));
  }
}
function* PaymentOrderApi(action) {
  let id = action?.payload?.userid;
  try {
    const response = yield call(() => postRequestAuth(`payment/payment_order`, action.payload));
    yield put(PaymentOrderSuccess(response?.data));
  } catch (error) {
    yield put(PaymentOrderFailure(error?.response));
  }
}
function* PaymentVerifyApi(action) {
  let id = action?.payload?.userid;
  try {
    const response = yield call(() => postRequestAuth(`payment/payment_verify`, action.payload));
    yield put(PaymentVerifySuccess(response?.data));
  } catch (error) {
    yield put(PaymentVerifyFailure(error?.response));
  }
}

export default function* CreateSubscriptionSaga() {
  yield all([takeLatest(CreateSubscription, CreateSubscriptionApi)]);
  yield all([takeLatest(getSubscriptionPlan, getSubscriptionPlanApi)]);
  yield all([takeLatest(PaymentOrder, PaymentOrderApi)]);
  yield all([takeLatest(PaymentVerify, PaymentVerifyApi)]);
}
