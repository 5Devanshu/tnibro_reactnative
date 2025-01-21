import React, {useEffect, useState} from 'react';
import {createBottomTabNavigator, BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {Alert, Image, Linking, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  COLORS,
  TAB_BAR_NAME,
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../Constants/enums';
import FONTS from '../Constants/enums/Fonts';
import IMAGES from '../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getSubscriptionPlan} from '../apis/Onboarding/PaymentApi/CreateSubscSlice';
import HomeScreen from '../screens/HomeScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import ReferScreen from '../screens/ReferScreen';
import WhatsappScreen from '../screens/Whatsapp';
import StockView from '../screens/Dashboard/Dashboard';
import UserPlanDetailScreen from '../screens/SubscriptionScreen/UserPlanDetail';

const Tab = createBottomTabNavigator();
interface RenderIconsProps {
  tabName: string;
  focused: boolean;
}
const screenOptions = {
  tabBarHideOnKeyboard: true,
  tabBarShowLabel: false,
  headerShown: false,
  tabBarStyle: {
    borderTopWidth: 1,
    backgroundColor: COLORS.SecondaryGreen,
  },
};

const BottomTabNavigator: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {isSubscPlanSuccess} = paymentData;
  const lock_data = useSelector((state: any) => state.HomeScreenSlice?.lock_data);

  useEffect(() => {
    const checkSubscriptionStatus = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(getSubscriptionPlan({userid: userid}));
      }
    };
    checkSubscriptionStatus();
    // }, [dispatch, isFocused]);
  }, [dispatch]);

  const RenderIcons = (tabName: string, focused: boolean) => {
    switch (tabName) {
      case 'Home':
        return focused ? IMAGES.BOTTOM_TAB_ICON.ActiveHome : IMAGES.BOTTOM_TAB_ICON.InactiveHome;

      case 'Stocks':
        return focused
          ? IMAGES.BOTTOM_TAB_ICON.ActiveStocks
          : IMAGES.BOTTOM_TAB_ICON.InactiveStocks;

      case 'Subscription':
        return focused
          ? IMAGES.BOTTOM_TAB_ICON.ActiveSubscription
          : IMAGES.BOTTOM_TAB_ICON.InactiveSubscription;

      case 'Refer':
        return focused ? IMAGES.BOTTOM_TAB_ICON.ActiveRefer : IMAGES.BOTTOM_TAB_ICON.InactiveRefer;

      case 'Whatsapp':
        return focused
          ? IMAGES.BOTTOM_TAB_ICON.ActiveWhatsapp
          : IMAGES.BOTTOM_TAB_ICON.InactiveWhatsapp;

      default:
        return null;
    }
  };

  const getTabLabel = (options: any, route: any) => {
    if (options.tabBarLabel !== undefined) {
      return options.tabBarLabel;
    }
    return options.title !== undefined ? options.title : route.name;
  };
  // const phoneNumber = '9355789123';
  // const URL = `whatsapp://send?phone=91${phoneNumber}`;
  const url = 'https://whatsapp.com/channel/0029VaKLeAKBA1euEWO1Pk18';

  const MyTabBar: React.FC<BottomTabBarProps> = ({state, descriptors, navigation}) => {
    return (
      <View style={styles.tabBarCustomStyle}>
        {state.routes.map((route, index) => {
          const {options} = descriptors[route.key];
          const label = getTabLabel(options, route);
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              if (label === 'Whatsapp') {
                Linking.canOpenURL(url).then(supported => {
                  if (supported) {
                    Linking.openURL(url);
                  } else {
                    console.log("Don't know how to open URI: " + url);
                  }
                });
              } else {
                navigation.navigate({name: route.name, merge: true});
              }
            }
          };

          return (
            <>
              <TouchableOpacity
                key={route.name}
                accessibilityRole="button"
                onPress={onPress}
                activeOpacity={1}
                style={styles.singleTabView}>
                <Image
                  resizeMode={'contain'}
                  source={RenderIcons(label, isFocused)}
                  style={styles.tabItem}
                />
                <Text style={styles.labelText(isFocused)} allowFontScaling={false}>
                  {label}
                </Text>
              </TouchableOpacity>
            </>
          );
        })}
      </View>
    );
  };

  const ActiveScreen =
    isSubscPlanSuccess && isSubscPlanSuccess?.response?.active
      ? UserPlanDetailScreen
      : SubscriptionScreen;

  return (
    <Tab.Navigator tabBar={props => <MyTabBar {...props} />} screenOptions={screenOptions}>
      <Tab.Screen name="Home" component={HomeScreen} options={{title: 'Home'}} />
      {!lock_data && (
        <Tab.Screen name={TAB_BAR_NAME.STOCKS} component={StockView} options={{title: 'Stocks'}} />
      )}
      <Tab.Screen
        name={TAB_BAR_NAME.SUBSCRIPTION}
        component={ActiveScreen}
        options={{title: 'Subscription'}}
      />
      {!lock_data && (
        <Tab.Screen
          name={TAB_BAR_NAME.REFER_SCREEN}
          component={ReferScreen}
          options={{title: 'Refer'}}
        />
      )}
      {!lock_data && (
        <Tab.Screen
          name={TAB_BAR_NAME.WHATSAPP_SCREEN}
          component={WhatsappScreen}
          options={{title: 'Whatsapp'}}
        />
      )}
    </Tab.Navigator>
  );
};
const styles = StyleSheet.create({
  tabItem: {
    height: scaleHeight(26),
    width: scaleWidth(18),
    marginTop: dynamicSize(5),
  },
  labelText: isFocused => ({
    color: isFocused ? COLORS.TAB_GREEN : COLORS.TAB_INACTIVE,
    fontSize: normalizeFont(10),
    fontFamily: isFocused ? FONTS.RobotoMedium : FONTS.RobotoMedium,
    marginTop: scaleHeight(5),
    paddingBottom: scaleHeight(5),
  }),

  tabBarCustomStyle: {
    flexDirection: 'row',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.58,
    shadowRadius: 16.0,
    elevation: 24,
  },
  singleTabView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.SecondaryGreen,
    paddingVertical: scaleHeight(20),
    borderTopColor: 'rgba(0, 0, 0, 0.12)',
    borderTopWidth: 0.5,
  },
});
export default React.memo(BottomTabNavigator);


// if (label === 'Whatsapp') {
//   Linking.canOpenURL(URL)
//     .then(supported => {
//       if (supported) {
//         Linking.openURL(URL);
//       } else {
//         Alert.alert(
//           'WhatsApp not found',
//           'Please install WhatsApp to contact support.',
//         );
//       }
//     })
//     .catch(err => console.error('An error occurred', err));
// }
