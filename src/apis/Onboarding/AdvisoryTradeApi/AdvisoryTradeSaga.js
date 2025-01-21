import {all, call, put, takeLatest, takeEvery} from 'redux-saga/effects';
import {getRequestAuth} from '../../axiosClientAuth';
import {
  AdvisoryOpenTrade,
  AdvisoryOpenTradeSuccess,
  AdvisoryOpenTradeFail,
  AdvisoryCloseTrade,
  AdvisoryCloseTradeSuccess,
  AdvisoryCloseTradeFail,
} from './AdvisoryTradeSlice';
import {ToastHandler} from '../../../utils/utils';

function* AdvisoryOpenTradeApi(action) {
  let status = action?.payload?.status;
  try {
    const response = yield call(() =>
      getRequestAuth(`predictions/advisory/open?status=${status}`, action.payload),
    );
    yield put(AdvisoryOpenTradeSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response ?? '');
    yield put(AdvisoryOpenTradeFail(error?.response));
  }
}
function* AdvisoryCloseTradeApi(action) {
  let status = action.payload.status;
  try {
    const response = yield call(() =>
      getRequestAuth(`predictions/advisory/close?status=${status}`, action.payload),
    );
    yield put(AdvisoryCloseTradeSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response ?? '');
    yield put(AdvisoryCloseTradeFail(error?.response));
  }
}
export default function* AdvisoryTradeSaga() {
  yield all([takeLatest(AdvisoryOpenTrade, AdvisoryOpenTradeApi)]);
  yield all([takeLatest(AdvisoryCloseTrade, AdvisoryCloseTradeApi)]);
}
