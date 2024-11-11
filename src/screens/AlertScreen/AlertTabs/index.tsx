import React, {useEffect} from 'react';
import {StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import MainContainer from '../../../Components/MainContainer';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import StarStocksAlertScreen from '../StarStocksAlertScreen';
import TriggeredAlertScreen from '../StarTriggeredAlertScreen';
import AlertScreen from '../index';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../../Navigation/NavigationService';
import {useSelector} from 'react-redux';

const Tab = createMaterialTopTabNavigator();

const AlertTabsScreen: React.FC = props => {
  const isStarStocksScreen = useSelector((state: any) => state.HomeScreenSlice?.isStarStocksScreen);
  return (
    <MainContainer bgColor="#fff">
      {/* <BackWithCenterIcons /> */}
      <TitleWithBackBtnHeader centerTitle="Alerts" onPressBackArrow={() => goBack()} />
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: styles.containerStyle,
          tabBarIndicatorStyle: styles.indicator,
          tabBarLabelStyle: {fontSize: normalizeFont(12), fontWeight: '600'},
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#777',
          tabBarItemStyle: styles.tabBarItemStyle, // Added tabBarItemStyle
        }}>
        <Tab.Screen name="Your Alerts" component={AlertScreen} />
        {isStarStocksScreen && <Tab.Screen name="Star Stocks" component={StarStocksAlertScreen} />}
      </Tab.Navigator>
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  indicator: {
    backgroundColor: '#197C5D',
    position: 'absolute',
    zIndex: -1,
    botton: '15%',
    height: '100%',
  },
  containerStyle: {
    backgroundColor: '#F6F6F6',
    borderWidth: 0.5,
    borderColor: '#b2d5a1',
    marginHorizontal: 25,
    // justifyContent: 'space-between',
  },
  tabBarItemStyle: {
    // justifyContent: 'space-between',
    // marginHorizontal: 10, // Adjust this value to add space between tabs
  },
});
export default React.memo(AlertTabsScreen);
