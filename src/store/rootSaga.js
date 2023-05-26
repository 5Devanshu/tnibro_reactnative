import { all } from 'redux-saga/effects'
import AuthenticationSaga from '../apis/Onboarding/authenticationApi'

export default function* rootSaga() {
  yield all([
    AuthenticationSaga(),
  ])
}
