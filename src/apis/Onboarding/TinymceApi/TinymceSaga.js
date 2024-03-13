import {all, call, put, takeLatest, takeEvery} from 'redux-saga/effects';
import {getRequestAuth} from '../../axiosClientAuth';
import {getTinymce, getTinymceFailure, getTinymceSuccess} from './TinymceSlice';

function* getTinymceApi(action) {
  try {
    const response = yield call(() => getRequestAuth(`test_api`, action.payload));
    yield put(getTinymceSuccess(response?.data));
  } catch (error) {
    console.log('error', error);
    yield put(getTinymceFailure(error?.response));
  }
}

export default function* TinymceSaga() {
  yield all([takeLatest(getTinymce, getTinymceApi)]);
}
