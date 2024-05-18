import React, { memo } from "react";
import { View, Image, TouchableOpacity, StyleSheet, Text } from "react-native";
import { useIsFocused, useRoute } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";

import { BadgeIcon } from "..";
import { TYPE, COLORS, FONTS, IMAGES, navigateToLogin } from "../../constants";
import { navigation } from "../../navigationService";
import { SaveScreenName } from "../../redux/actions/navigation.action";
import {
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from "../../utils/responsive";
import LuckyPointsText from "../LuckPoints";
import { ToastHandler } from "../../utils/utils";
import { fetchNotificationCount } from "../../redux/actions/Notification.action";

const styles = StyleSheet.create({
  inRow: {
    flexDirection: TYPE.ROW,
    alignItems: TYPE.CENTER,
  },
  container: {
    paddingVertical: scaleHeight(16),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.RGB_244_244_244,
    backgroundColor: COLORS.WHITE,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 5,
    justifyContent: "space-between",
  },
  addressView: {
    flex: 1,
    alignItems: "center",
    alignSelf: "center",
    right: dynamicSize(10),
  },
  logoView: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    zIndex: -1,
  },
  iconView: {
    justifyContent: "space-between",
    marginRight: 10,
  },
  address: {
    fontFamily: FONTS.WorkSansRegular,
    fontSize: normalizeFont(14),
    color: COLORS.BLACK,
  },
  searchIcon: {
    width: scaleWidth(24),
    height: scaleWidth(24),
    marginHorizontal: dynamicSize(5),
    justifyContent: "center",
    alignItems: "center",
  },
  notificationIcon: {
    width: scaleWidth(24),
    height: scaleWidth(24),
    marginHorizontal: dynamicSize(5),
    alignItems: "center",
    justifyContent: "center",
  },
  customStyle: {
    position: "absolute",
    zIndex: 1,
  },
  appLogo: {
    marginLeft: dynamicSize(5),
    tintColor: COLORS.RGB_104_140_234,
    resizeMode: "contain",
  },
  countText: {
    fontSize: normalizeFont(14),
    fontFamily: FONTS.WorkSansMedium,
    color: COLORS.BLACK,
    marginRight: scaleWidth(8),
  },
});

const LocationBar = ({
  currentAddress,
  currentLocationCoordinates,
  showSearchIcon = false,
  showLogo,
  activeTab,
}) => {
  const { UnreadNotificationCount } = useSelector(
    (store) => store.NotificationReducer
  );
  const { userSelectedLocation } = useSelector((store) => store.homeReducer);
  const { userLoginInfo } = useSelector((store) => store.loginUser);
  const dispatch = useDispatch();
  const route = useRoute();
  const isFocused = useIsFocused();
  const notificationCount =
    UnreadNotificationCount.onSuccessData?.notification_count ?? 0;

//   const getAddress = () => {
//     return userSelectedLocation?.address
//       ? userSelectedLocation?.address
//       : currentAddress;
//   };

//   const getUserLocation = () => {
//     return userSelectedLocation?.address
//       ? userSelectedLocation
//       : currentLocationCoordinates;
//   };

//   const openLocation = () => navigation("LocationScreen");

//   const onPressNotification = () => {
//     if (userLoginInfo != null) navigation("Notifications");
//     else {
//       dispatch(SaveScreenName(route.name));
//       ToastHandler(false, "Please sign in to explore this feature.");
//       navigation("LoginPage", {
//         navigateFrom: navigateToLogin.BOTTOM_TAB,
//       });
//     }
//   };

//   const openSearch = () => {
//     navigation("Search", {
//       address: getAddress(),
//       location: getUserLocation(),
//       searchType: activeTab,
//     });
//   };

//   React.useEffect(() => {
//     if (isFocused && userLoginInfo != null)
//       dispatch(fetchNotificationCount({ page: 1 }));
//   }, [isFocused]);

  return (
    <View style={{ overflow: "hidden", paddingBottom: 5 }}>
      <View style={[styles.container, styles.inRow]}>
        <LuckyPointsText />
        <View style={[styles.logoView, styles.inRow]}>
          <Image source={IMAGES.APP_LOGO} style={[styles.appLogo]} />
        </View>
        {!showLogo && (
          <TouchableOpacity
            style={[styles.addressView, styles.inRow]}
            activeOpacity={1}
          >
            <Text style={styles.address} numberOfLines={1}></Text>
          </TouchableOpacity>
        )}

        <View style={[styles.inRow, styles.iconView]}>
          {showSearchIcon && (
            <TouchableOpacity
              activeOpacity={1}
              onPress={openSearch}
              style={styles.searchIcon}
            >
              <Image source={IMAGES.SEARCH_ICON} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            activeOpacity={1}
            style={styles.notificationIcon}
            onPress={onPressNotification}
          >
            <Image source={IMAGES.NOTIFICATION} />
            {notificationCount > 0 && (
              <BadgeIcon
                value={notificationCount}
                customStyle={styles.customStyle}
              />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default memo(LocationBar);
