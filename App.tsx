import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import {Provider as ReduxProvider} from 'react-redux';
import {store} from './src/store/store';
import Routes from './AppRoutes';
import OneSignal from 'react-native-onesignal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FlashMessage from 'react-native-flash-message';
import IMAGES from './src/Constants/enums/ImagesEnum';
import {Image} from 'react-native';
import AppNavigator from './src/Navigation/AppNavigator';
import {scaleWidth, styleBase} from './src/Constants/enums';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import NoInternetModal from './src/Components/Modal/NoInternetModal';

export default function App() {
  
  const [initialRouteName, setInitialRouteName] = React.useState<string | undefined>();

  useEffect(() => {
    // OneSignal Initialization
    OneSignal.setAppId('3a7e2c4a-c9e1-4eb1-9257-cbd1130f4c49'); //production
    // OneSignal.setAppId('87badf4c-4538-49b8-884c-aa6ee6809b62'); ///staging

    // promptForPushNotificationsWithUserResponse will show the native iOS or Android notification permission prompt.
    // We recommend removing the following code and instead using an In-App Message to prompt for notification permission (See step 8)
    OneSignal.promptForPushNotificationsWithUserResponse();

    //Method for handling notifications received while app in foreground
    OneSignal.setNotificationWillShowInForegroundHandler(notificationReceivedEvent => {
      console.log('OneSignal: notification will show in foreground:', notificationReceivedEvent);
      let notification = notificationReceivedEvent.getNotification();
      console.log('notification: ', notification);
      const data = notification.additionalData;
      console.log('additionalData: ', data);
      // Complete with null means don't show a notification.
      notificationReceivedEvent.complete(notification);
    });

    //Method for handling notifications opened
    OneSignal.setNotificationOpenedHandler(notification => {
      console.log('OneSignal: notification opened:', notification);
    });
    const timeout = setTimeout(() => {
      OneSignal.getDeviceState().then(data => {
        const oneSignal_userId = data?.userId;
        //console.log("DEVICE_ID",oneSignal_userId)
        if (oneSignal_userId) {
          AsyncStorage.setItem('oneSignal_userId', oneSignal_userId)
            .then(() => console.log('Data stored successfully in AsyncStorage'))
            .catch(error => console.log('Error storing data in AsyncStorage:', error));
        }
      });
    }, 15000);
    return () => {
      clearTimeout(timeout);
    };
  }, []);
  const renderFlashMessageIcon = icon => (
    <Image
      source={icon === 'success' ? IMAGES.SUCESS_TOAST : IMAGES.ERROR_TOAST}
      style={{marginRight: scaleWidth(8)}}
    />
  );
  return (
    <GestureHandlerRootView style={styleBase.flex1}>
      <ReduxProvider store={store}>
        <AppNavigator />
        <FlashMessage position="top" renderFlashMessageIcon={renderFlashMessageIcon} />
        <NoInternetModal />
        {/* <Toast /> */}
      </ReduxProvider>
    </GestureHandlerRootView>
  );
}
