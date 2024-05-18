import React from 'react';
import {createBottomTabNavigator, BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {Image, Platform, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import HomeScreen from '../screens/Home';
import IMAGES from '../Constants/enums/ImagesEnum';
import {COLORS, dynamicSize, normalizeFont, scaleHeight, scaleWidth} from '../Constants/enums';
import HelpScreen from '../screens/HelpScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import ReferScreen from '../screens/ReferScreen';
import WhatsappScreen from '../screens/Whatsapp';
import StockView from '../screens/Dashboard/Dashboard';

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
  const Tab = createBottomTabNavigator();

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

      case 'whatsapp':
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
              navigation.navigate({name: route.name, merge: true});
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
                <Text style={styles.labelText(isFocused)}>{label}</Text>
              </TouchableOpacity>
            </>
          );
        })}
      </View>
    );
  };

  return (
    <Tab.Navigator tabBar={props => <MyTabBar {...props} />} screenOptions={screenOptions}>
      <Tab.Screen name="Home" component={HomeScreen} options={{title: 'Home'}} />
      <Tab.Screen name="Stocks" component={StockView} options={{title: 'Stocks'}} />
      <Tab.Screen
        name="Subscription"
        component={SubscriptionScreen}
        options={{title: 'Subscription'}}
      />
      <Tab.Screen name="Refer" component={ReferScreen} options={{title: 'Refer'}} />
      <Tab.Screen name="whatsapp" component={WhatsappScreen} options={{title: 'whatsapp'}} />
      {/* <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          unmountOnBlur: false,
          tabBarIcon: ({focused}) => {
            return (
              <>
                <Image
                  source={focused ? IMAGES.ActiveHome : IMAGES.InactiveHome}
                  resizeMode="contain"
                  style={focused ? styles.iconactive : styles.iconInactive}
                />
                <Text style={styles.textstyle}>Home</Text>
              </>
            );
          },
        }}
      />
      <Tab.Screen
        name="Help"
        component={HelpScreen}
        options={{
          tabBarIcon: ({focused}) => {
            return (
              <>
                <Image
                  source={focused ? IMAGES.ActiveStocks : IMAGES.InactiveStocks}
                  resizeMode="contain"
                  style={focused ? styles.iconactive : styles.iconInactive}
                />
                <Text style={styles.textstyle}>Stocks</Text>
              </>
            );
          },
        }}
      />
      <Tab.Screen
        name="Subscription"
        component={SubscriptionScreen}
        options={{
          tabBarIcon: ({focused}) => {
            return (
              <>
                <Image
                  source={focused ? IMAGES.ActiveSubscription : IMAGES.InactiveSubscription}
                  resizeMode="contain"
                  style={focused ? styles.iconactive : styles.iconInactive}
                />
                <Text style={styles.textstyle}>Subscription</Text>
              </>
            );
          },
        }}
      />
      <Tab.Screen
        name="Refer"
        component={ReferScreen}
        options={{
          tabBarIcon: ({focused}) => {
            return (
              <>
                <Image
                  source={focused ? IMAGES.ActiveRefer : IMAGES.InactiveRefer}
                  resizeMode="contain"
                  style={focused ? styles.iconactive : styles.iconInactive}
                />
                <Text style={styles.textstyle}>Refer</Text>
              </>
            );
          },
        }}
      />
      <Tab.Screen
        name="Whatsapp"
        component={WhatsappScreen}
        options={{
          tabBarIcon: ({focused}) => {
            return (
              <>
                <Image
                  source={focused ? IMAGES.ActiveWhatsapp : IMAGES.InactiveWhatsapp}
                  resizeMode="contain"
                  style={focused ? styles.iconactive : styles.iconInactive}
                />
                <Text style={styles.textstyle}>whatsapp</Text>
              </>
            );
          },
        }}
      /> */}
    </Tab.Navigator>
  );
};
const styles = StyleSheet.create({
  iconInactive: {
    height: scaleHeight(24),
    width: scaleWidth(24),
  },
  iconactive: {
    height: scaleHeight(35),
    width: scaleWidth(35),
  },
  textstyle: {
    fontSize: normalizeFont(8),
    marginTop: scaleHeight(5),
  },
  tabItem: {
    height: scaleHeight(26),
    width: scaleWidth(18),
    marginTop: dynamicSize(5),
  },
  labelText: isFocused => ({
    color: isFocused ? COLORS.TAB_GREEN : COLORS.TAB_INACTIVE,
    fontSize: normalizeFont(10),
    // fontFamily: isFocused ? FONTS.MontserratBold : FONTS.MontserratRegular,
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
