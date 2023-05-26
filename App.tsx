import React from 'react'
import {Provider as ReduxProvider} from 'react-redux';
import store from './src/store/store';
import Routes from './AppRoutes';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <Routes />
    </ReduxProvider>
  );
}
