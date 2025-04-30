import 'react-native-gesture-handler';
import React, { useEffect, useCallback } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import FlashMessage from 'react-native-flash-message';
import { Image, Platform, StatusBar, Linking } from 'react-native';
import AppNavigator from './src/Navigation/AppNavigator';
import { MenuProvider } from 'react-native-popup-menu';
import { Settings } from 'react-native-fbsdk-next';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TrackierConfig, TrackierSDK } from 'react-native-trackier';
import * as queryString from 'query-string';

import { COLORS, ROUTE_NAME, scaleWidth, styleBase } from './src/Constants/enums';
import NoInternetModal from './src/Components/Modal/NoInternetModal';
import OneSignalConfig from './src/Services/PushNotification';
import IMAGES from './src/Constants/enums/ImagesEnum';
import { store } from './src/store/store';
import { apiEnviornment } from './src/constants';
import { setUserPropertyWithTrackierId } from './src/Services/PushNotification/trackier';
import { navigation } from './src/Navigation/NavigationService';

function App() {

  useEffect(() => {
    var sdkID = Platform.OS === 'android' ? 'b8a312aa-4077-4467-88ea-2577e540a6a6' : '62d4fa46-3be5-421d-b24a-0265c7f099ff'
    var secretID = Platform.OS === 'android' ? '68121d55ca75b21ccda4d666' : '68022a37e406e7709b4fcd92'
    var secretKey = Platform.OS === 'android' ? '7b240a0d-6c31-40cb-990e-0a5aa0aaf224' : '8c891bc8-dd78-4f07-9703-f8cd06109683'
    var env = apiEnviornment === 'PRODUCTION' ? TrackierConfig.EnvironmentProduction : TrackierConfig.EnvironmentDevelopment
    var trackierConfig = new TrackierConfig(sdkID, env);
    trackierConfig.setAppSecret(secretID, secretKey); //Pass secretId in first param and secretKey in second param
    trackierConfig.setDeferredDeeplinkCallbackListener(function (uri) {
      console.log("Deferred Deeplink Callback received");
      console.log("URL: " + uri);
    });
    TrackierSDK.initialize(trackierConfig);
    setUserPropertyWithTrackierId()
    return () => {
    }
  }, []);

  useEffect(() => {
    const handleUrl = (url) => {
      if (url) {
        const parsed = queryString.parseUrl(url);
        const { screen_name, p1, stockname } = parsed.query;
        console.log(screen_name, p1, stockname,"ddd",url)
        const symbolDetails = getSymbolDetails(stockname);
        // Navigate to detailStockPage if required
        if (p1 === 'detailStockPage') {
          navigation('SearchDetailScreen', {
                symbol: stockname?.split("|")[1],
                segment: 'cash',
              });
        } else if(p1 === 'nifty'){
          navigation(ROUTE_NAME.RECENT_TRADE, {
            symbol: symbolDetails,
            trade_timeframe: 'swing',
          });
        } else if(p1 === 'SubscriptionScreen'){
          navigation('SubscriptionScreen');
        }
      }
    };

    // App opened via a deep link
    Linking.getInitialURL().then((url) => {
      handleUrl(url);
    });

    // App already running
    const linkingListener = Linking.addEventListener('url', (event) => {
      handleUrl(event.url);
    });

    return () => {
      linkingListener.remove();
    };
  }, []);

  const getSymbolDetails = (stockname) => {
    const raw = stockname?.split('|')[1]; // Extract the part after 'value|'
    
    switch (raw) {
      case 'FINNIFTY':
        return { CMP: "", symbol: "FINNIFTY", value: "FINNIFTY-I" };
      case 'NIFTY':
        return { CMP: "", symbol: "NIFTY 50", value: "NIFTY-I" };
      case 'BANKNIFTY':
        return { CMP: "", symbol: "NIFTY BANK", value: "BANKNIFTY-I" };
      default:
        return { CMP: "", symbol: raw, value: `${raw}-I` }; // Fallback
    }
  };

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
