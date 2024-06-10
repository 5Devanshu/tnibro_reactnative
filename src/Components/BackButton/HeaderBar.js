import React, {memo} from 'react';
import {View, Image, TouchableOpacity, StyleSheet, Text, Alert} from 'react-native';
import {useIsFocused, useRoute} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {
  COLORS,
  ROUTE_NAME,
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../../Constants/enums';
import {navigation} from '../../Navigation/NavigationService';

const styles = StyleSheet.create({
  inRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
  },
  iconView: {
    justifyContent: 'space-between',
  },
  YoutubeIcon: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    marginRight: dynamicSize(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    padding: scaleHeight(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D6D6D6',
    borderRadius: scaleWidth(41),
    backgroundColor: COLORS.PrimaryWhite,
  },
  imageStyle: {
    height: scaleHeight(15),
    width: scaleWidth(15),
    tintColor: '#878787',
  },
  searchText: {
    fontSize: normalizeFont(10),
    color: '#878787',
    fontWeight: '400',
    left: scaleWidth(10),
  },
});

const HeaderBar = () => {
  const dispatch = useDispatch();
  const route = useRoute();
  const isFocused = useIsFocused();
  const onPressAlert = () => {
    navigation(ROUTE_NAME.ALERT_SCREEN);
  };
  const onPress = () => {
    navigation(ROUTE_NAME.SEARCH_SCREEN);
  };
  return (
    <View style={[styles.container, styles.inRow]}>
      <View style={styles.searchBar}>
        <TouchableOpacity style={styles.inRow} activeOpacity={1} onPress={onPress}>
          <Image style={styles.imageStyle} source={IMAGES.BOTTOM_TAB_ICON.HomeSearch} />
          <Text style={styles.searchText} allowFontScaling={false}>
            {'Search any stock, (E.g:AXIS BANK)...'}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.inRow, styles.iconView]}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            navigation(ROUTE_NAME.VIDEO_PLAYER_SCREEN);
          }}>
          <Image source={IMAGES.BOTTOM_TAB_ICON.YoutubeIcon} style={styles.YoutubeIcon} />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={1} onPress={onPressAlert} style={{marginLeft: 10}}>
          <Image source={IMAGES.BOTTOM_TAB_ICON.AlertIcon} style={styles.notificationIcon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default memo(HeaderBar);
