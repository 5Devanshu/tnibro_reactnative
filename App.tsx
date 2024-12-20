import 'react-native-gesture-handler';
import React, {useEffect} from 'react';
import {Provider as ReduxProvider} from 'react-redux';
import {store} from './src/store/store';
import Routes from './AppRoutes';
import OneSignal from 'react-native-onesignal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FlashMessage from 'react-native-flash-message';
import IMAGES from './src/Constants/enums/ImagesEnum';
import {Image, Platform, StatusBar} from 'react-native';
import AppNavigator from './src/Navigation/AppNavigator';
import {COLORS, scaleWidth, styleBase} from './src/Constants/enums';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import NoInternetModal from './src/Components/Modal/NoInternetModal';
import OneSignalConfig from './src/Services/PushNotification';
import CodePush from 'react-native-code-push';

// export default
let codePushOptions = {checkFrequency: CodePush.CheckFrequency.ON_APP_START};

function App() {
  const [initialRouteName, setInitialRouteName] = React.useState<string | undefined>();

  const renderFlashMessageIcon = icon => (
    <Image
      source={icon === 'success' ? IMAGES.SUCESS_TOAST : IMAGES.ERROR_TOAST}
      style={{marginRight: scaleWidth(8)}}
    />
  );
  //   <StatusBar
  //   translucent
  //   backgroundColor={COLORS.CLEAR}
  //   barStyle="dark-content"
  // />
  return (
    <GestureHandlerRootView style={styleBase.flex1}>
      <StatusBar
        barStyle={Platform.OS === 'android' ? 'dark-content' : 'dark-content'}
        backgroundColor={COLORS.PrimaryBackGround}
        translucent={false}
      />
      <ReduxProvider store={store}>
        <AppNavigator />
        <FlashMessage position="top" renderFlashMessageIcon={renderFlashMessageIcon} />
        <NoInternetModal />
        <OneSignalConfig />
      </ReduxProvider>
    </GestureHandlerRootView>
  );
}
export default CodePush(codePushOptions)(App);

