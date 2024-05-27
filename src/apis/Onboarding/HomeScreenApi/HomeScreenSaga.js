import {all, call, put, takeLatest, takeEvery} from 'redux-saga/effects';
import {getRequestAuth} from '../../axiosClientAuth';
import {
  getHomeScreen,
  getHomeScreenSuccess,
  getHomeScreenFailure,
  home_stock_screen,
  home_stock_screenSuccess,
  home_stock_screenFailure,
  market_trends,
  market_trends_Success,
  market_trends_Failure,
} from './HomeScreenSlice';
import {ToastHandler} from '../../../utils/utils';

function* getHomeScreenApi(action) {
  try {
    const response = yield call(() => getRequestAuth(`home/home_screen`, action.payload));
    yield put(getHomeScreenSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response);
    yield put(getHomeScreenFailure(error?.response));
  }
}
function* home_stock_screenApi(action) {
  try {
    const response = yield call(() => getRequestAuth(`home/home_screen_stocks`, action.payload));
    yield put(home_stock_screenSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response);
    yield put(home_stock_screenFailure(error?.response));
  }
}
function* market_trendsApi(action) {
  let type = action.payload?.type;
  try {
    const response = yield call(() =>
      getRequestAuth(`home/market_trends?type=${type}`, action.payload),
    );
    yield put(market_trends_Success(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response);
    yield put(market_trends_Failure(error?.response));
  }
}

export default function* HomeScreenSaga() {
  yield all([
    takeLatest(getHomeScreen, getHomeScreenApi),
    takeLatest(home_stock_screen, home_stock_screenApi),
    takeLatest(market_trends, market_trendsApi),
  ]);
}
