import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import FONTS from '../../Constants/enums/Fonts';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';

const TabBarCompo = ({activeTab, setActiveTab}) => {
  return (
    <View style={styles.tabBar}>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'OPEN_TRADE' ? styles.activeTab : styles.inactiveTab,
        ]}
        onPress={() => setActiveTab('OPEN_TRADE')}>
        <Text
          style={[
            styles.tabText,
            activeTab === 'OPEN_TRADE' ? styles.activeTabTxt : styles.inactiveTabTxt,
          ]}
          allowFontScaling={false}>
          Open Trade
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'CLOSE_TRADE' ? styles.activeTab : styles.inactiveTab,
        ]}
        onPress={() => setActiveTab('CLOSE_TRADE')}>
        <Text
          style={[
            styles.tabText,
            activeTab === 'CLOSE_TRADE' ? styles.activeTabTxt : styles.inactiveTabTxt,
          ]}
          allowFontScaling={false}>
          Close Trade
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(30),
  },
  tabButton: {
    paddingVertical: scaleHeight(14),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scaleWidth(6),
  },
  activeTab: {
    backgroundColor: 'green', // Active tab color
  },
  inactiveTab: {
    backgroundColor: '#C0C0C0', // Inactive tab color
  },
  tabText: {
    fontSize: normalizeFont(16),
    color: '#FFF',
    fontFamily: FONTS.RobotoRegular,
    letterSpacing: 1,
    paddingHorizontal: scaleWidth(25),
  },
  activeTabTxt: {
    color: '#FFF', // Active tab color
  },
  inactiveTabTxt: {
    color: '#5D5D5D', // Inactive tab color
  },
  activeTabRed: {
    backgroundColor: '#FF3838', // Active tab color for Red Alert
  },
});

export default React.memo(TabBarCompo);
