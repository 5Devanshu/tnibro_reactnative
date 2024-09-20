import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import FONTS from '../../Constants/enums/Fonts';

const TabBarComponent = ({activeTab, setActiveTab}) => {
  return (
    <View style={styles.tabBar}>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'GREEN_SIGNAL' ? styles.activeTab : styles.inactiveTab,
        ]}
        onPress={() => setActiveTab('GREEN_SIGNAL')}>
        <Text
          style={[
            styles.tabText,
            activeTab === 'GREEN_SIGNAL' ? styles.activeTabTxt : styles.inactiveTabTxt,
          ]}>
          GREEN SIGNAL
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'RED_ALERT' ? styles.activeTabRed : styles.inactiveTab,
        ]}
        onPress={() => setActiveTab('RED_ALERT')}>
        <Text
          style={[
            styles.tabText,
            activeTab === 'RED_ALERT' ? styles.activeTabTxt : styles.inactiveTabTxt,
          ]}>
          RED ALERT
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 53,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D4D4D4',
    marginHorizontal: 25,
    backgroundColor: '#F3F9F4',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 81,
  },
  activeTab: {
    backgroundColor: 'green', // Active tab color
  },
  inactiveTab: {
    backgroundColor: '#F3F9F4', // Inactive tab color
  },
  tabText: {
    fontSize: 12,
    color: '#FFF',
    fontFamily: FONTS.RobotoBlack,
    letterSpacing: 1,
  },
  activeTabTxt: {
    color: '#FFF', // Active tab color
  },
  inactiveTabTxt: {
    color: '#9A9A9A', // Inactive tab color
  },
  activeTabRed: {
    backgroundColor: '#FF3838', // Active tab color for Red Alert
  },
});

export default React.memo(TabBarComponent);
