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
import {navigation, toggleDrawer} from '../../Navigation/NavigationService';

const styles = StyleSheet.create({
  inRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    shadowColor: COLORS.Black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 5,
  },
  addressView: {
    flex: 1,
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: '#000',
    borderWidth: 1,
    marginHorizontal: scaleWidth(20),
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  logoView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: scaleWidth(25),
  },
  iconView: {
    justifyContent: 'space-between',
    marginRight: scaleWidth(25),
  },
  address: {
    fontSize: normalizeFont(14),
    color: COLORS.Black,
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
  customStyle: {
    position: 'absolute',
    zIndex: 1,
  },
  profileLogo: {
    resizeMode: 'contain',
    height: scaleHeight(36),
    width: scaleWidth(36),
  },
  countText: {
    fontSize: normalizeFont(14),
    color: COLORS.Black,
    marginRight: scaleWidth(8),
  },
});

const LocationBar = (
  {
    // showSearchIcon = false,
  },
) => {
  const dispatch = useDispatch();
  const route = useRoute();
  const isFocused = useIsFocused();
  const onPressAlert = () => {
    navigation(ROUTE_NAME.ALERT_SCREEN);
  };
  return (
    <View style={{overflow: 'hidden'}}>
      <View style={[styles.container, styles.inRow]}>
        <View style={[styles.logoView]}>
          <TouchableOpacity
            onPress={() => toggleDrawer()}
            hitSlop={{top: 50, bottom: 30, left: 50, right: 90}}>
            <Image source={IMAGES.BOTTOM_TAB_ICON.profileLogo} style={[styles.profileLogo]} />
          </TouchableOpacity>
        </View>
        {/* {!showLogo && (
        )} */}
        {/* <TouchableOpacity style={[styles.addressView, styles.inRow]} activeOpacity={1}>
          <Text style={styles.address} numberOfLines={1}>
            lk
          </Text>
        </TouchableOpacity> */}

        <View style={[styles.inRow, styles.iconView]}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              Alert.alert('Under Development');
            }}>
            <Image source={IMAGES.BOTTOM_TAB_ICON.YoutubeIcon} style={styles.YoutubeIcon} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={1} onPress={onPressAlert} style={{marginLeft: 10}}>
            <Image source={IMAGES.BOTTOM_TAB_ICON.AlertIcon} style={styles.notificationIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default memo(LocationBar);
