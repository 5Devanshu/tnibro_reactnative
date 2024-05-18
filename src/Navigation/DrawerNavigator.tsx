import * as React from 'react';
import {Image, Platform, SafeAreaView, Text, View} from 'react-native';
import {DrawerItemList, createDrawerNavigator} from '@react-navigation/drawer';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import IMAGES from '../Constants/enums/ImagesEnum';
import {COLORS, DRAWER_ROUTE_NAME, normalizeFont, scaleHeight} from '../Constants/enums';
import StockView from '../screens/Dashboard/Dashboard';
import Settings from '../screens/Settings/Settings';
import Profile from '../screens/Profile/Profile';
import CustomDrawerContent from '../Components/CustomDrawer';
import CreateWatchListScreen from '../screens/WatchList/WatchListDetail/WatchListDetail';
import ReferScreen from '../screens/ReferScreen';
import HelpScreen from '../screens/HelpScreen';
import CategoriesScreen from '../screens/Categories';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import UserPlanDetailScreen from '../screens/SubscriptionScreen/UserPlanDetail';
import NewsScreen from '../screens/NewsScreen';
import BottomTabNavigator from './BottomTabNavigator';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      initialRouteName="BottomTabNavigator"
      // drawerContent={CustomDrawerContent}
      drawerContent={props => {
        return (
          <SafeAreaView>
            <View
              style={{
                height: 200,
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: COLORS.white,
              }}>
              <Image
                source={IMAGES.DRAWER_TAB_ICON.PROFILE_ICON}
                style={{
                  height: 100,
                  width: 100,
                  borderRadius: 50,
                  marginBottom: 12,
                }}
              />
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: COLORS.Black,
                  marginBottom: 6,
                }}>
                Bhumika bala
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  color: COLORS.Black,
                }}>
                Manage your account & Preferences
              </Text>
            </View>
            <DrawerItemList {...props} />
          </SafeAreaView>
        );
      }}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#fff',
          width: 350,
        },
        headerStyle: {
          backgroundColor: 'yellow',
        },
        headerTintColor: COLORS.Black,
        drawerLabelStyle: {
          color: 'black',
          fontSize: 14,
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
              style={{height: 30, width: 30}}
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
      {/* //dashboard */}
      {/* <Drawer.Screen name="Stocks" component={StockView} /> 
      <Drawer.Screen name="Settings" component={Settings} />
      <Drawer.Screen name="Profile" component={Profile} />
      <Drawer.Screen name="WatchList" component={CreateWatchListScreen} />
      <Drawer.Screen name="Sectors / Categories" component={CategoriesScreen} />
      <Drawer.Screen name="Refer Your Friend" component={ReferScreen} />
      <Drawer.Screen name={DRAWER_ROUTE_NAME.NEWS_SCREEN} component={NewsScreen} />
      <Drawer.Screen name={DRAWER_ROUTE_NAME.SUBSCRIPTION_SCREEN} component={SubscriptionScreen} />
      <Drawer.Screen name={DRAWER_ROUTE_NAME.USER_PLAN_DETAIL} component={UserPlanDetailScreen} />
     */}
    </Drawer.Navigator>
  );
};
export default DrawerNavigation;
