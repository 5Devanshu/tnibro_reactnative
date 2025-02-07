import React, { useEffect } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { navigationRef } from './NavigationService';
import Routes from '../../AppRoutes';
// import SplashScreen from 'react-native-splash-screen';

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#fff', // Setting background color to white
  },
};

type IMainNavigation = {};

const AppNavigator: React.FC<IMainNavigation> = (props: IMainNavigation) => {
  // useEffect(() => {
  //   SplashScreen.hide();
  // }, []);

  return (
    <NavigationContainer ref={navigationRef} theme={MyTheme}>
      <Routes />
    </NavigationContainer>
  );
};

export default React.memo(AppNavigator);
