import {all, call, put, takeLatest, takeEvery} from 'redux-saga/effects';
import {getRequestAuth} from '../../axiosClientAuth';
import {getHomeScreen, getHomeScreenSuccess, getHomeScreenFailure} from './HomeScreenSlice';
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

export default function* HomeScreenSaga() {
  yield all([takeLatest(getHomeScreen, getHomeScreenApi)]);
}
