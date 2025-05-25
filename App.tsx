import 'react-native-gesture-handler';
import React, { useEffect, useCallback } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import FlashMessage from 'react-native-flash-message';
import { Image, Platform, StatusBar } from 'react-native';
import AppNavigator from './src/Navigation/AppNavigator';
import { MenuProvider } from 'react-native-popup-menu';
import { Settings } from 'react-native-fbsdk-next';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TrackierConfig, TrackierSDK } from 'react-native-trackier';

import { COLORS, scaleWidth, styleBase } from './src/Constants/enums';
import NoInternetModal from './src/Components/Modal/NoInternetModal';
import OneSignalConfig from './src/Services/PushNotification';
import IMAGES from './src/Constants/enums/ImagesEnum';
import { store } from './src/store/store';
import { apiEnviornment } from './src/constants';
import { setUserPropertyWithTrackierId } from './src/Services/PushNotification/trackier';

function App() {

  useEffect(() => {
    var sdkID = Platform.OS === 'android' ? 'b8a312aa-4077-4467-88ea-2577e540a6a6' : '62d4fa46-3be5-421d-b24a-0265c7f099ff'
    var secretID = Platform.OS === 'android' ? '6831bcf9c6a3ad7f0f3b780e' : '6822f43b3a645a4c0650530b'
    var secretKey = Platform.OS === 'android' ? '5ba1f134-0bfc-4164-ae7c-c572d897c33e' : 'e70eedb4-0aab-4d49-a1ba-12e80be66c6c'
    var env = apiEnviornment === 'PRODUCTION' ? TrackierConfig.EnvironmentProduction : TrackierConfig.EnvironmentDevelopment
    var trackierConfig = new TrackierConfig(sdkID, env);
    trackierConfig.setAppSecret(secretID, secretKey); //Pass secretId in first param and secretKey in second param

    console.log("Setting deferred deeplink listener...");
    trackierConfig.setDeferredDeeplinkCallbackListener(function (uri) {
      console.log("Deferred Deeplink Callback received");
      console.log("URL: " + uri);
    });
    console.log("TrackierSDK initializing...");
    TrackierSDK.initialize(trackierConfig);
    setUserPropertyWithTrackierId()
  }, [])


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
