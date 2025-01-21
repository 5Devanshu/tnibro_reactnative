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
import {navigation, toggleDrawer, goBack} from '../../Navigation/NavigationService';

const styles = StyleSheet.create({
  inRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.PrimaryWhite,
    justifyContent: 'space-between',
    shadowColor: COLORS.Black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 5,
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
  backIcon: {
    height: scaleHeight(30),
    width: scaleWidth(30),
  },
  profileLogo: {
    resizeMode: 'contain',
    height: scaleHeight(36),
    width: scaleWidth(36),
  },
});

const LocationBar = ({
  showBackIcon = false,
  showDrawer = false,
  additionalAction = () => {},
  onlyActionPerform = false,
}) => {
  const dispatch = useDispatch();
  const route = useRoute();
  const isFocused = useIsFocused();
  const onPressAlert = () => {
    navigation(ROUTE_NAME.ALERT_SCREEN);
  };
  const goBackAction = () => {
    if (onlyActionPerform) {
      additionalAction();
    } else {
      additionalAction();
      goBack();
    }
  };
  return (
    <View style={{overflow: 'hidden', backgroundColor: 'red'}}>
      <View style={[styles.container, styles.inRow]}>
        <View style={[styles.logoView]}>
          {showDrawer && (
            <TouchableOpacity
              onPress={() => toggleDrawer()}
              hitSlop={{top: 50, bottom: 30, left: 50, right: 90}}>
              <Image source={IMAGES.BOTTOM_TAB_ICON.profileLogo} style={[styles.profileLogo]} />
            </TouchableOpacity>
          )}
          {showBackIcon && (
            <TouchableOpacity
              onPress={goBackAction}
              hitSlop={{top: 50, bottom: 30, left: 50, right: 90}}>
              <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
            </TouchableOpacity>
          )}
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
    </View>
  );
};
export default memo(LocationBar);
