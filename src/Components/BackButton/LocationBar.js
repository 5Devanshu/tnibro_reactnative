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
import Header from '../../screens/HomeScreen/Header';

const LocationBar = ({showBackIcon = false, showDrawer = false, onlyActionPerform = false}) => {
  const dispatch = useDispatch();
  const route = useRoute();
  const isFocused = useIsFocused();
  const authenticationData = useSelector((state: any) => state.authentication);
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
    <View
      style={{
        overflow: 'hidden',
        marginHorizontal: scaleWidth(20),
        padding: 10,
        paddingHorizontal: 0,
      }}>
      <View style={[styles.container, styles.inRow]}>
        <View style={[styles.logoView]}>
          {showDrawer && (
            <TouchableOpacity
              onPress={() => toggleDrawer()}
              hitSlop={{top: 50, bottom: 30, left: 50, right: 90, borderWidth: 1}}>
              <View style={styles.circle}>
                {authenticationData?.getProfileSuccess?.username ? (
                  <Text style={styles.firstLetter}>
                    {authenticationData.getProfileSuccess.username.charAt(0).toUpperCase()}
                  </Text>
                ) : (
                  <Image source={IMAGES.BOTTOM_TAB_ICON.profileLogo} style={[styles.profileLogo]} />
                )}
              </View>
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
        <Header />
        <View style={[styles.iconView]}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              navigation(ROUTE_NAME.VIDEO_PLAYER_SCREEN);
            }}>
            <View style={[styles.circle, {backgroundColor: '#F4F5F7'}]}>
              <Image
                source={IMAGES.BOTTOM_TAB_ICON.YoutubeIcon}
                style={{resizeMode: 'contain', height: 24, width: 24}}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={onPressAlert}
            style={{marginLeft: scaleWidth(10)}}>
            <View style={[styles.circle, {backgroundColor: '#F4F5F7'}]}>
              <Image
                source={IMAGES.BOTTOM_TAB_ICON.AlertIcon}
                style={{resizeMode: 'contain', height: 24, width: 22}}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default memo(LocationBar);

const styles = StyleSheet.create({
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
  inRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoView: {
    // alignItems: 'center',
    // justifyContent: 'center',
    // marginLeft: scaleWidth(25),
  },
  iconView: {
    justifyContent: 'space-between',
    flexDirection: 'row',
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
    height: scaleHeight(42),
    width: scaleWidth(42),
  },
  profileLogo: {
    resizeMode: 'contain',
    height: scaleHeight(36),
    width: scaleWidth(36),
  },
});
