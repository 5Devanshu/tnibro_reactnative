import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './src/store/store';
import FlashMessage from 'react-native-flash-message';
import IMAGES from './src/Constants/enums/ImagesEnum';
import { Image, Platform, StatusBar } from 'react-native';
import AppNavigator from './src/Navigation/AppNavigator';
import { COLORS, scaleWidth, styleBase } from './src/Constants/enums';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import NoInternetModal from './src/Components/Modal/NoInternetModal';
import OneSignalConfig from './src/Services/PushNotification';
import { MenuProvider } from 'react-native-popup-menu'
import { Settings, AppEventsLogger } from 'react-native-fbsdk-next';

function App() {

  useEffect(() => {
      Settings.setAdvertiserTrackingEnabled(true);
      AppEventsLogger.logEvent('fb_mobile_activate_app');
  }, [])

  const renderFlashMessageIcon = icon => (
    <Image
      source={icon === 'success' ? IMAGES.SUCESS_TOAST : IMAGES.ERROR_TOAST}
      style={{ marginRight: scaleWidth(8) }}
    />
  );
  return (
    <GestureHandlerRootView style={styleBase.flex1}>
      <StatusBar
        barStyle={Platform.OS === 'android' ? 'dark-content' : 'dark-content'}
        backgroundColor={COLORS.PrimaryBackGround}
        translucent={false}
      />
      <ReduxProvider store={store}>
        <MenuProvider>
          <AppNavigator />
          <FlashMessage position="top" renderFlashMessageIcon={renderFlashMessageIcon} />
          <NoInternetModal />
          <OneSignalConfig />
        </MenuProvider>
      </ReduxProvider>
    </GestureHandlerRootView>
  );
}
export default App;

