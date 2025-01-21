import * as React from 'react';
import {Image, Platform, SafeAreaView, Text, View} from 'react-native';
import {DrawerItemList, createDrawerNavigator} from '@react-navigation/drawer';
import IMAGES from '../Constants/enums/ImagesEnum';
import {
  COLORS,
  DRAWER_ROUTE_NAME,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../Constants/enums';
import StockView from '../screens/Dashboard/Dashboard';
import Settings from '../screens/Settings/Settings';
import Profile from '../screens/Profile/Profile';
import CustomDrawerContent from '../Components/CustomDrawer';
import HelpScreen from '../screens/HelpScreen';
import BottomTabNavigator from './BottomTabNavigator';
import RefundScreen from '../screens/RefundScreen';
import SupportScreen from '../screens/SupportScreen';
import {useSelector} from 'react-redux';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  const isRefunButton = useSelector((state: any) => state.HomeScreenSlice?.isRefunButton);
  const isSupportButton = useSelector((state: any) => state.HomeScreenSlice?.isSupportButton);

  return (
    <Drawer.Navigator
      initialRouteName="BottomTabNavigator"
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: COLORS.BackgroundGreen,
          width: scaleWidth(320),
        },
        headerStyle: {
          // backgroundColor: 'yellow',
        },
        headerTintColor: COLORS.Black,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        drawerActiveTintColor: 'blue',
        drawerLabelStyle: {
          color: 'black',
          fontSize: normalizeFont(14),
        },
      }}>
      <Drawer.Screen
        name="Home"
        component={BottomTabNavigator}
        options={{
          drawerLabel: 'Home',
          title: 'Home',
          headerShadowVisible: false,
          drawerIcon: () => (
            <Image
              source={IMAGES.DRAWER_TAB_ICON.MY_PROFILE_ICON}
              style={{height: scaleHeight(30), width: scaleWidth(30)}}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpScreen}
        options={{
          drawerLabel: 'Help',
          title: 'Help',
          headerShadowVisible: false,
          drawerIcon: () => (
            <Image source={IMAGES.DRAWER_TAB_ICON.HELP_ICON} style={{height: 30, width: 30}} />
          ),
        }}
      />
      {isRefunButton && (
        <Drawer.Screen
          name="Refund"
          component={RefundScreen}
          options={{
            drawerLabel: 'Refund',
            title: 'Refund',
            headerShadowVisible: false,
            drawerIcon: () => (
              <Image source={IMAGES.DRAWER_TAB_ICON.HELP_ICON} style={{height: 30, width: 30}} />
            ),
          }}
        />
      )}

      {isSupportButton && (
        <Drawer.Screen
          name="Support"
          component={SupportScreen}
          options={{
            drawerLabel: 'Support',
            title: 'Support',
            headerShadowVisible: false,
            drawerIcon: () => (
              <Image source={IMAGES.DRAWER_TAB_ICON.HELP_ICON} style={{height: 30, width: 30}} />
            ),
          }}
        />
      )}
      {/* <Drawer.Screen name="Stocks" component={StockView} />
      <Drawer.Screen name="Settings" component={Settings} />
      <Drawer.Screen name="Profile" component={Profile} />*/}
    </Drawer.Navigator>
  );
};
export default React.memo(DrawerNavigation);
