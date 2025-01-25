import React, { useEffect, useState } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import IMAGES from '../Constants/enums/ImagesEnum';
import {
  COLORS,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../Constants/enums';
import { getProfileData, loginReset } from '../apis/Onboarding/authenticationSlice';
import { CONSTANT_TEXT } from '../Constants/enums/constantText';
import SocialMediaContainer from './SocialMediaContainer';
import FONTS from '../Constants/enums/Fonts';

const CustomDrawerContent = ({ state, navigation }) => {
  const dispatch = useDispatch();
  const [bannerUrl, setBannerUrl] = useState(null);
  const authenticationData = useSelector((state) => state.authentication);
  const { getProfileSuccess } = authenticationData;
  const paymentData = useSelector((state) => state.CreateSubscSlice);
  const { isPremiumUser } = paymentData;
  const HomeScreeneData = useSelector((state) => state.HomeScreenSlice);
  const { isAdvertisementBannerSuccess } = HomeScreeneData;
  const market_status = useSelector((state: any) => state.HomeScreenSlice?.market_status);

  useEffect(() => {
    const banner = isAdvertisementBannerSuccess?.response?.data?.find(
      (b) => b.screen_name === 'DrawerNavigation'
    );
    if (banner) {
      setBannerUrl(banner.screen_url);
    }
  }, [isAdvertisementBannerSuccess]);

  useEffect(() => {
    const fetchSubscriptionPlan = async () => {
      const userId = await AsyncStorage.getItem('userId');
      if (userId) {
        dispatch(getProfileData({ userId }));
      }
    };
    fetchSubscriptionPlan();
  }, [dispatch]);

  const removeLocalStorage = async () => {
    const keysToRemove = [
      'accessToken',
      'activeSymbol',
      'emailVerified',
      'selectedCountry',
      'userId',
      'segment_Detail',
      'isverified',
    ];
    await AsyncStorage.multiRemove(keysToRemove);
  };

  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to Log Out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Logout',
          onPress: async () => {
            await removeLocalStorage();
            dispatch(loginReset());
            setTimeout(() => {
              navigation.push('Splash');
            }, 1000);
          },
        },
      ],
      { cancelable: false }
    );
  };

  const getGreetingAndIcon = () => {
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 12) return { greeting: 'Good Morning', icon: IMAGES.DRAWER_TAB_ICON.morningIcon };
    if (hours >= 12 && hours < 17) return { greeting: 'Good Afternoon', icon: IMAGES.DRAWER_TAB_ICON.afternoonIcon };
    if (hours >= 17 && hours < 21) return { greeting: 'Good Evening', icon: IMAGES.DRAWER_TAB_ICON.eveningIcon };
    return { greeting: 'Good Night', icon: IMAGES.DRAWER_TAB_ICON.nightIcon };
  };

  const RenderIcons = (tabName: string, focused: boolean) => {
    switch (tabName) {
      case 'Home':
        return IMAGES.DRAWER_TAB_ICON.MY_PROFILE_ICON;
      case 'How it work':
        return IMAGES.DRAWER_TAB_ICON.HELP_ICON;
      case 'Refund':
        return IMAGES.DRAWER_TAB_ICON.REFUND_ICON;
      case 'Support':
        return IMAGES.DRAWER_TAB_ICON.SUPPORT_ICON;

      default:
        return null;
    }
  };

  const Footer = () => (
    <View style={styles.footerContainer}>
      {!isPremiumUser && bannerUrl && (
        <Image source={{ uri: bannerUrl }} style={styles.bannerImage} resizeMode="cover" />
      )}
      <SocialMediaContainer />
      <View style={styles.divider} />
      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>Version {DeviceInfo.getVersion()}</Text>
        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'Contact Us',
              'For any queries or support, please email us on support@stockyaari.com.',
              [
                { text: 'Email', onPress: () => Linking.openURL(`mailto:${CONSTANT_TEXT.CONTACT_SUPPORT_EMAIL}`) },
                { text: 'OK' },
              ]
            )
          }>
          <Text style={styles.supportText}>support@stockyaari.com</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const { greeting, icon } = getGreetingAndIcon();

  return (
    <View style={styles.container}>
      {/* Greeting Section */}
      <View style={styles.greetingContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Image source={icon} style={styles.greetingIcon} />
        </TouchableOpacity>
        <Text style={styles.greetingText}>{greeting} !</Text>
        <Text style={styles.usernameText}>{getProfileSuccess?.username ?? 'user_00'}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center',marginTop:6}}>
          <Text style={styles.marketStatus}>Market Status</Text>
          <Text
            style={{
              marginLeft:8,
              marginTop:6,
              fontSize: 14,
              fontFamily: 'Open Sans',
              fontWeight: '600',
              color: '#fff',
              backgroundColor: market_status === 'CLOSED' ? 'red' : 'green', // Dynamic background color
              borderRadius: 10, // Rounded corners
              paddingHorizontal: 8, // Add horizontal padding
              paddingVertical: 4, // Add vertical padding
            }}
          >
            {market_status}
          </Text>
        </View>

      </View>
      {/* Drawer Items */}
      <ScrollView>
        {state?.routes.map((item: any, index: number) => {
          const isFocused = state.index === index;
          return (
            <TouchableOpacity
              key={item?.name}
              onPress={() => navigation.navigate(item?.name)}>
              <View style={styles.optionContainer}>
                <Image
                  resizeMode={'contain'}
                  source={RenderIcons(item?.name, isFocused)}
                  style={styles.tabItem}
                />
                <Text
                  allowFontScaling={false}
                  style={styles.selectBtnTxt}>
                  {item?.name}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity onPress={() => handleLogout()}>
          <View style={[styles.optionContainer, { marginBottom: 22 }]}>
            <Image
              resizeMode={'contain'}
              source={IMAGES.DRAWER_TAB_ICON.LOGOUT_ICON}
              style={[styles.tabItem]}
            />
            <Text allowFontScaling={false} style={[styles.selectBtnTxt, , { color: '#000' }]}>
              {CONSTANT_TEXT.LOGOUT}
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Footer Section */}
      <Footer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  greetingContainer: { marginTop: scaleHeight(38), marginLeft: scaleWidth(22), marginBottom: 12 },
  greetingIcon: { height: scaleHeight(100), width: scaleWidth(100), resizeMode: 'contain' },
  greetingText: { fontSize: normalizeFont(24), fontWeight: 'bold', color: COLORS.PrimaryBlack, marginTop: scaleHeight(15) },
  usernameText: { fontSize: normalizeFont(24), fontWeight: 'bold', color: COLORS.PrimaryBlack, maxWidth: 250 },
  marketStatus: { fontSize: normalizeFont(14), color: COLORS.BorderColor, marginTop: 10 ,fontWeight:'400'},
  drawerItemContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: scaleHeight(8), marginLeft: scaleWidth(20), backgroundColor: '#F4F5F7', borderRadius: scaleWidth(15), marginTop: scaleHeight(15), paddingHorizontal: scaleWidth(12) },
  drawerIcon: { height: scaleHeight(44), width: scaleWidth(44) },
  drawerLabel: { marginLeft: scaleWidth(12), fontSize: normalizeFont(14), fontWeight: '400', color: COLORS.PrimaryBlack },
  footerContainer: { marginBottom: scaleHeight(20), width: '100%' },
  bannerImage: { height: scaleHeight(95), width: '70%', alignSelf: 'center', marginTop: scaleHeight(8) },
  divider: { borderBottomWidth: 0.6, borderColor: '#4A4A4A', marginVertical: 10 },
  versionContainer: { marginLeft: scaleWidth(20) },
  versionText: { fontSize: normalizeFont(14), color: COLORS.Black, fontWeight: '400' },
  supportText: { fontSize: normalizeFont(14), color: COLORS.Black, fontWeight: '700' },
  selectBtnTxt: {
    fontSize: normalizeFont(14),
    fontWeight: '400',
    textAlign: 'center',
    marginLeft: scaleWidth(12),
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoRegular,
  },
  optionContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#F4F5F7',
    flexDirection: 'row',
    paddingVertical: scaleHeight(8),
    width: '70%',
    borderRadius: scaleWidth(15),
    marginTop: scaleHeight(15),
    marginLeft: scaleWidth(20),
  },
  tabItem: {
    height: scaleHeight(44),
    width: scaleWidth(44),
    marginLeft: scaleWidth(12),
  },
});

export default React.memo(CustomDrawerContent);
