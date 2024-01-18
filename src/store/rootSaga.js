import { all } from 'redux-saga/effects'
import AuthenticationSaga from '../apis/Onboarding/authenticationApi'
import sectorStockSaga from '../apis/Onboarding/SectorStock/SectorStockSaga'

export default function* rootSaga() {
  yield all([
    AuthenticationSaga(),
    sectorStockSaga(),
  ])
}
