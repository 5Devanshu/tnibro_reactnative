import 'react-native-gesture-handler';
import React, { useEffect, useCallback } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './src/store/store';
import FlashMessage from 'react-native-flash-message';
import IMAGES from './src/Constants/enums/ImagesEnum';
import { Image, Platform, StatusBar, Linking } from 'react-native';
import AppNavigator from './src/Navigation/AppNavigator';
import { COLORS, ROUTE_NAME, scaleWidth, styleBase } from './src/Constants/enums';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import NoInternetModal from './src/Components/Modal/NoInternetModal';
import OneSignalConfig from './src/Services/PushNotification';
import { MenuProvider } from 'react-native-popup-menu';
import { Settings, AppEventsLogger } from 'react-native-fbsdk-next';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import { navigation } from './src/Navigation/NavigationService';

function App() {
  useEffect(() => {
    // Initialize Facebook SDK
    Settings.initializeSDK();
    // Enable Facebook Tracking
    Settings.setAdvertiserTrackingEnabled(true);
    AppEventsLogger.logEvent('fb_mobile_activate_app');

    // Handle initial dynamic link (when app is opened from a closed state)
    dynamicLinks()
      .getInitialLink()
      .then((link) => {
        if (link) handleDeepLink(link.url);
      });

    // Listen for dynamic links in background/foreground
    const unsubscribe = dynamicLinks().onLink((link) => {
      handleDeepLink(link.url);
    });

    // Traditional deep linking
    const handleOpenURL = (event) => handleDeepLink(event.url);
    
    const linkingListener = Linking.addEventListener('url', handleOpenURL);

    return () => {
      unsubscribe();
      linkingListener.remove(); // Correct way to remove event listener
    };
  }, []);

  // Function to navigate to the correct screen
  const handleDeepLink = (url) => {
    if (url) {
      const screenParam = new URL(url).searchParams.get('screen'); // More reliable parsing
      if (screenParam) {
        if (screenParam === 'subscription') {
          navigation(ROUTE_NAME.SUBSCRIPTION_SCREEN);
        }
      }
    }
  };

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
