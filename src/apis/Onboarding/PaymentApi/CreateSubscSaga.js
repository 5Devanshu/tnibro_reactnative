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
  subscription_plan,
  subscription_planSuccess,
  subscription_planFailure,
  user_subscription,
  user_subscriptionSuccess,
  user_subscriptionFailure,
  user_topup_plan,
  user_topup_planSuccess,
  user_topup_planFailure,
} from './CreateSubscSlice';
import {ToastHandler} from '../../../utils/utils';

function* CreateSubscriptionApi(action) {
  let id = action?.payload?.userid;
  try {
    const response = yield call(() =>
      postRequestAuth(`subscription/user_subscription`, action.payload),
    );
    yield put(CreateSubscriptionSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response ?? '');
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
    ToastHandler(false, error?.response?.data?.response ?? '');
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
function* subscription_planApi(action) {
  // let id = action?.payload?.userid;
  try {
    const response = yield call(() =>
      getRequestAuth(`subscription/subscription_plan`, action.payload),
    );
    yield put(subscription_planSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response ?? '');
    yield put(subscription_planFailure(error?.response));
  }
}
function* user_subscriptionApi(action) {
  let id = action?.payload?.userid;
  try {
    const response = yield call(() =>
      getRequestAuth(`subscription/user_subscription?userid=${id}`, action.payload),
    );
    yield put(user_subscriptionSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response ?? '');
    yield put(user_subscriptionFailure(error?.response));
  }
}
function* user_topup_planApi(action) {
  console.log('action', action);
  let id = action?.payload?.userid;
  try {
    const response = yield call(() =>
      getRequestAuth(`subscription/topup_plan?userid=${id}`, action.payload),
    );
    yield put(user_topup_planSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response ?? '');
    yield put(user_topup_planFailure(error?.response));
  }
}
export default function* CreateSubscriptionSaga() {
  yield all([takeLatest(CreateSubscription, CreateSubscriptionApi)]);
  yield all([takeLatest(getSubscriptionPlan, getSubscriptionPlanApi)]);
  yield all([takeLatest(PaymentOrder, PaymentOrderApi)]);
  yield all([takeLatest(PaymentVerify, PaymentVerifyApi)]);
  yield all([takeLatest(subscription_plan, subscription_planApi)]);
  yield all([takeLatest(user_subscription, user_subscriptionApi)]);
  yield all([takeLatest(user_topup_plan, user_topup_planApi)]);
}
