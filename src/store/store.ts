import {configureStore} from '@reduxjs/toolkit';
const createSagaMiddleware = require('redux-saga').default;
import {rootReducer} from './rootReducers';
import rootSaga from './rootSaga';

const sagaMiddleware = createSagaMiddleware();


export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(sagaMiddleware),
});
sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
