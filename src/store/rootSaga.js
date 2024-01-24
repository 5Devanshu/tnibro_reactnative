import { all } from 'redux-saga/effects'
import AuthenticationSaga from '../apis/Onboarding/authenticationApi'
import sectorStockSaga from '../apis/Onboarding/SectorStock/SectorStockSaga'
import newListingSaga from '../apis/Onboarding/NewListingApi/NewListingSaga'

export default function* rootSaga() {
  yield all([
    AuthenticationSaga(),
    sectorStockSaga(),
    newListingSaga(),
  ])
}
