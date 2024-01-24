import {all, call, put, takeLatest, takeEvery} from 'redux-saga/effects';
import {
  getRequestAuth,
  postRequestAuth,
  putRequestAuth,
  patchRequestAuth,
  deleteRequestAuth,
} from '../../axiosClientAuth';
import {getNewListing, getNewListingFailure, getNewListingSuccess} from './NewListingSlice';

function UserException(message) {
  this.response;
  this.message = message;
  this.name = 'UserException';
  this.status = 403;
}

function* getNewListingApi(action) {
  let id = action.payload.userid;
  try {
    const response = yield call(() =>
      getRequestAuth(`appdashboard/new_listed_stock?userid=${id}`, action.payload),
    );
    yield put(getNewListingSuccess(response?.data));
  } catch (error) {
    yield put(getNewListingFailure(error?.response));
  }
}

export default function* newListingSaga() {
  yield all([takeLatest(getNewListing, getNewListingApi)]);
}
