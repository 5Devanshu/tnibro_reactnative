import 'react-native-gesture-handler';
import React, { useEffect, useCallback } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import FlashMessage from 'react-native-flash-message';
import { Image, Platform, StatusBar } from 'react-native';
import AppNavigator from './src/Navigation/AppNavigator';
import { MenuProvider } from 'react-native-popup-menu';
import { Settings } from 'react-native-fbsdk-next';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TrackierConfig, TrackierSDK, TrackierEvent } from 'react-native-trackier';

import { COLORS, scaleWidth, styleBase } from './src/Constants/enums';
import NoInternetModal from './src/Components/Modal/NoInternetModal';
import OneSignalConfig from './src/Services/PushNotification';
import IMAGES from './src/Constants/enums/ImagesEnum';
import { store } from './src/store/store';
import { sendAppTroveClickLog } from './src/Services/PushNotification/trackier';

function App() {
  // TrackierConfig.EnvironmentTesting
  // TrackierConfig.EnvironmentDevelopment
  // TrackierConfig.EnvironmentProduction

  var sdkID = Platform.OS === 'android' ? 'b8a312aa-4077-4467-88ea-2577e540a6a6' : '62d4fa46-3be5-421d-b24a-0265c7f099ff'
  var secretID = Platform.OS === 'android' ? '67f502cdea169fc349bae17a' : '67f50eb76d99eec35a6902fd'
  var secretKey = Platform.OS === 'android' ? '4f5142b9-9965-4886-9aa1-9590b83ea3de' : '4b813fd2-eb7c-4e81-9121-1230f9a49e09'
  var trackierConfig = new TrackierConfig(sdkID, TrackierConfig.EnvironmentTesting);
  trackierConfig.setAppSecret(secretID, secretKey); //Pass secretId in first param and secretKey in second param
  TrackierSDK.initialize(trackierConfig);
  // sendAppTroveClickLog(sdkID, "home")
  useEffect(() => {
    // Initialize Facebook SDK
    Settings.initializeSDK();
    // Enable Facebook Tracking
    Settings.setAdvertiserTrackingEnabled(true);
  }, []);

  // Optimize FlashMessage icon rendering
  const renderFlashMessageIcon = useCallback(
    (icon) => (
      <Image
        source={icon === 'success' ? IMAGES.SUCESS_TOAST : IMAGES.ERROR_TOAST}
        style={{ marginRight: scaleWidth(8) }}
      />
    ),
    []
  );

  return (
    <GestureHandlerRootView style={styleBase.flex1}>
      <StatusBar
        barStyle="dark-content"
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
