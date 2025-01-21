import React, {useEffect} from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {navigationRef} from './NavigationService';
import Routes from '../../AppRoutes';
// import SplashScreen from 'react-native-splash-screen';

type IMainNavigation = {
  // initialRouteName: string;
};
const AppNavigator:React.FC<IMainNavigation> = (props: IMainNavigation) => {
  //   useEffect(() => {
  //     SplashScreen.hide();
  //   }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <Routes />
    </NavigationContainer>
  );
};
export default React.memo(AppNavigator);
