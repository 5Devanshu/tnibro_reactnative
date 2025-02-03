import React, { useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { COLORS, normalizeFont } from '../../../Constants/enums';
import MainContainer from '../../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import { goBack } from '../../../Navigation/NavigationService';
import { useSelector } from 'react-redux';
import AlertScreen from '../index';
import StarStocksAlertScreen from '../StarStocksAlertScreen';

const AlertTabsScreen: React.FC = () => {
  const layout = useWindowDimensions();
  const isStarStocksScreen = useSelector((state: any) => state.HomeScreenSlice?.isStarStocksScreen);

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'alerts', title: 'Your Alerts' },
    ...(isStarStocksScreen ? [{ key: 'starStocks', title: 'Star Stocks' }] : []),
  ]);

  const renderScene = SceneMap({
    alerts: AlertScreen,
    ...(isStarStocksScreen && { starStocks: StarStocksAlertScreen }),
  });

  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader centerTitle="Alerts" onPressBackArrow={() => goBack()} />
      <View style={{ flex: 1, marginTop: 10 }}>
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={props => (
            <TabBar
              {...props}
              style={styles.tabBarStyle}
              indicatorStyle={styles.indicatorStyle}
              labelStyle={styles.labelStyle}
              activeColor="#fff"
              inactiveColor="#777"
            />
          )}
        />
      </View>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: '#FFF', // Light gray for inactive tabs
    borderRadius: 25, // Makes it capsule-like
    marginHorizontal: 25,
    marginVertical: 10,
    height: 40, // Adjust height for a pill-like look
  },
  indicatorStyle: {
    backgroundColor: '#197C5D', // Active tab color
    height: '90%', // Covers most of the tab
    borderRadius: 25, // Matches the tabBarStyle for capsule effect
    width: '50%', // Makes it proportional to the number of tabs
    margin: 3, // Creates a padding effect
  },
  labelStyle: {
    fontSize: normalizeFont(12),
    fontWeight: '600',
    paddingBottom:10
  },
});

export default React.memo(AlertTabsScreen);