import React, {memo} from 'react';
import {View, Image, TouchableOpacity, StyleSheet, Text} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {
  COLORS,
  CONSTANT_TEXT,
  ROUTE_NAME,
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../../Constants/enums';
import {goBack, navigation} from '../../Navigation/NavigationService';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  inRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
    marginTop: scaleHeight(10),
  },
  iconView: {
    justifyContent: 'space-between',
  },
  YoutubeIcon: {
    width: scaleWidth(24),
    height: scaleWidth(24),
    marginRight: dynamicSize(6),
    justifyContent: 'center',
    alignItems: 'center',
    resizeMode: 'contain',
  },
  notificationIcon: {
    width: scaleWidth(22),
    height: scaleWidth(24),
    alignItems: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
  },
  searchBar: {
    padding: scaleHeight(10),
    borderRadius: scaleWidth(14),
    backgroundColor: COLORS.PrimaryBackGround,
    flex: 1,
    marginRight: 20,
  },
  imageStyle: {
    height: scaleHeight(24),
    width: scaleWidth(24),
  },
  searchText: {
    fontSize: normalizeFont(12),
    color: COLORS.BorderColor,
    fontFamily: FONTS.RobotoMedium,
    left: scaleWidth(10),
  },
});

const HeaderBar = () => {
  const onPressAlert = () => {
    navigation(ROUTE_NAME.ALERT_SCREEN);
  };
  const onPress = () => {
    navigation(ROUTE_NAME.SEARCH_SCREEN);
  };
  return (
    <View style={[styles.container, styles.inRow]}>
       <TouchableOpacity style={{ marginRight:8}} onPress={goBack}>
                  <Image source={IMAGES.Back_IconDark} style={style.backIcon} />
                </TouchableOpacity>
      <TouchableOpacity
        style={[styles.inRow, styles.searchBar]}
        activeOpacity={1}
        onPress={onPress}>
        <Image style={styles.imageStyle} source={IMAGES.BOTTOM_TAB_ICON.HomeSearch} />
        <Text style={styles.searchText} allowFontScaling={false}>
          {CONSTANT_TEXT.SEARCH_ANY_STOCKS}
        </Text>
      </TouchableOpacity>
      <View style={[styles.inRow, styles.iconView]}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            navigation(ROUTE_NAME.VIDEO_PLAYER_SCREEN);
          }}>
          <View style={[style.circle, {backgroundColor: '#F4F5F7'}]}>
            <Image
              source={IMAGES.BOTTOM_TAB_ICON.YoutubeIcon}
              style={{resizeMode: 'contain', height: 24, width: 24}}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={1} onPress={onPressAlert} style={{marginLeft: 10}}>
          <View style={[style.circle, {backgroundColor: '#F4F5F7'}]}>
            <Image source={IMAGES.BOTTOM_TAB_ICON.AlertIcon} style={styles.notificationIcon} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default memo(HeaderBar);
const style = StyleSheet.create({
  firstLetter: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  circle: {
    height: 37,
    width: 37,
    borderRadius: 18.5,
    backgroundColor: '#228B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    height: scaleHeight(42),
    width: scaleWidth(42),
  },
});
