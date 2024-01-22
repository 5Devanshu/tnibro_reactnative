import * as React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import StockView from '../screens/Dashboard/Dashboard';
import Settings from '../screens/Settings/Settings';
import Profile from '../screens/Profile/Profile';
import CustomDrawerContent from '../Components/CustomDrawer';
import CreateWatchListScreen from '../screens/WatchList/WatchListDetail/WatchListDetail';
import ReferScreen from '../screens/ReferScreen';
import HelpScreen from '../screens/HelpScreen';
import CategoriesScreen from '../screens/Categories'

const Drawer = createDrawerNavigator();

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
        <Drawer.Screen name='Refer Your Friend' component={ReferScreen}/>
        <Drawer.Screen name='Help' component={HelpScreen}/>
      </Drawer.Navigator>
  );
}
