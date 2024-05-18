import * as React from 'react';
import {Image, Platform} from 'react-native';
import {createDrawerNavigator} from '@react-navigation/drawer';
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

const Drawer = createDrawerNavigator();
const BottomStack = createBottomTabNavigator();

function AppBottomStack() {
  return (
    <BottomStack.Navigator
      initialRouteName="StockView"
      screenOptions={{
        tabBarHideOnKeyboard: true,
        headerShown: false,
        unmountOnBlur: true,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: COLORS.borderGray,
          backgroundColor: COLORS.primaryBG,
          height: Platform.OS === 'android' ? scaleHeight(80) : scaleHeight(90),
        },
        tabBarLabelStyle: {
          fontSize: normalizeFont(10),
          bottom: Platform.OS === 'android' ? scaleHeight(18) : scaleHeight(8),
        },
        // initialRouteName={ROUTE_NAME.DASHBOARD}
        //
      }}>
      <BottomStack.Screen
        name="StockView"
        component={StockView}
        options={{
          unmountOnBlur: false,
          tabBarLabel: 'Home',
          headerShown: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={focused ? IMAGES.TabHome : IMAGES.TabHome}
              style={{tintColor: focused ? COLORS.primaryGreen : COLORS.inActiveColor}}
            />
          ),
          tabBarInactiveTintColor: COLORS.inActiveColor,
          tabBarActiveTintColor: COLORS.primaryGreen,
        }}
      />
      <BottomStack.Screen
        name="Profile"
        component={Profile}
        options={{
          unmountOnBlur: false,
          tabBarLabel: 'Home',
          headerShown: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={focused ? IMAGES.TabHome : IMAGES.TabHome}
              style={{tintColor: focused ? COLORS.primaryGreen : COLORS.inActiveColor}}
            />
          ),
          tabBarInactiveTintColor: COLORS.inActiveColor,
          tabBarActiveTintColor: COLORS.primaryGreen,
        }}
      />
      <BottomStack.Screen
        name="HelpScreen"
        component={HelpScreen}
        options={{
          unmountOnBlur: false,
          tabBarLabel: 'Home',
          headerShown: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={focused ? IMAGES.TabHome : IMAGES.TabHome}
              style={{tintColor: focused ? COLORS.primaryGreen : COLORS.inActiveColor}}
            />
          ),
          tabBarInactiveTintColor: COLORS.inActiveColor,
          tabBarActiveTintColor: COLORS.primaryGreen,
        }}
      />
      <BottomStack.Screen
        name="BottomScreenTwo"
        component={ReferScreen}
        options={{
          unmountOnBlur: false,
          tabBarLabel: 'Payment',
          headerShown: false,
          tabBarIcon: ({color, size, focused}) => (
            <Image
              source={focused ? IMAGES.TabEmptyWalet : IMAGES.TabEmptyWalet}
              style={{tintColor: focused ? COLORS.primaryGreen : COLORS.inActiveColor}}
            />
          ),
          tabBarInactiveTintColor: COLORS.inActiveColor,
          tabBarActiveTintColor: COLORS.primaryGreen,
        }}
      />
    </BottomStack.Navigator>
  );
}
export default function Home() {
  return (
    <Drawer.Navigator
      initialRouteName="Stocks"
      drawerContent={CustomDrawerContent}
      screenOptions={{
        headerShown: false,
      }}>
      <Drawer.Screen name="Stocks" component={StockView} />
      {/* <Drawer.Screen name="Settings" component={Settings} /> */}
      <Drawer.Screen name="Profile" component={Profile} />
      <Drawer.Screen name="WatchList" component={CreateWatchListScreen} />
      <Drawer.Screen name="Sectors / Categories" component={CategoriesScreen} />
      <Drawer.Screen name="Refer Your Friend" component={ReferScreen} />
      {/* <Drawer.Screen name={DRAWER_ROUTE_NAME.NEWS_SCREEN} component={NewsScreen} /> */}
      {/* <Drawer.Screen name={DRAWER_ROUTE_NAME.SUBSCRIPTION_SCREEN} component={SubscriptionScreen} /> */}
      {/* <Drawer.Screen name={DRAWER_ROUTE_NAME.USER_PLAN_DETAIL} component={UserPlanDetailScreen} /> */}
      <Drawer.Screen name="Help" component={HelpScreen} />
    </Drawer.Navigator>
  );
}
