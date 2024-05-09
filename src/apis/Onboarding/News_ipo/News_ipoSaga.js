import {all, call, put, takeLatest, takeEvery} from 'redux-saga/effects';
import {getRequestAuth, postRequestAuth} from '../../axiosClientAuth';
import {ToastHandler} from '../../../utils/utils';
import {getNews, getNewsSuccess, getNewsFailure} from './News_ipoSlice';

function* getNewsApi(action) {
  //   let id = action.payload.userid;
  try {
    const response = yield call(() => getRequestAuth(`advertisement/news`, action.payload));
    yield put(getNewsSuccess(response?.data));
  } catch (error) {
    ToastHandler(false, error?.response?.data?.response);
    yield put(getNewsFailure(error?.response));
  }
}

export default function* News_ipoSaga() {
  yield all([takeLatest(getNews, getNewsApi)]);
}
