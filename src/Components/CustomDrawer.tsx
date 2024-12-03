import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import IMAGES from '../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getProfileData, loginReset} from '../apis/Onboarding/authenticationSlice';
import {CONSTANT_TEXT} from '../Constants/enums/constantText';
import {
  COLORS,
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  styleBase,
} from '../Constants/enums';
import DeviceInfo from 'react-native-device-info';
import FONTS from '../Constants/enums/Fonts';

const {height} = Dimensions.get('window');
const CustomDrawerContent = (props: any) => {
  const {state} = props;
  const dispatch = useDispatch();
  const [bannerUrl, setBannerUrl] = useState(null);
  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess} = authenticationData;
  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const {isPremiumUser} = paymentData;
  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isAdvertisementBannerSuccess} = HomeScreeneData;
  const currentScreen = 'DrawerNavigation';
  useEffect(() => {
    const banner = isAdvertisementBannerSuccess?.response?.data.find(
      b => b.screen_name === currentScreen,
    );
    if (banner) {
      setBannerUrl(banner.screen_url);
    }
  }, [isAdvertisementBannerSuccess]);
  const GetSubsPlan = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(
        getProfileData({
          userId: userid,
        }),
      );
    }
  };
  useEffect(() => {
    GetSubsPlan();
  }, []);
  const removeLocalStorage = () => {
    AsyncStorage.removeItem('accessToken');
    AsyncStorage.removeItem('activeSymbol');
    AsyncStorage.removeItem('emailVerified');
    AsyncStorage.removeItem('selectedCountry');
    AsyncStorage.removeItem('userId');
    // AsyncStorage.removeItem('oneSignal_userId');
    AsyncStorage.removeItem('segment_Detail');
    AsyncStorage.removeItem('isverified');
  };
  const phoneNumber = '9355789123';
  const URL = `whatsapp://send?phone=91${phoneNumber}`;

  const handleLogout = async () => {
    await removeLocalStorage();
    dispatch(loginReset());
    setTimeout(() => {
      props.navigation.push('Splash');
    }, 1000);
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
  return (
    <View style={{flex: 1}}>
      <View
        style={{
          width: '100%',
          marginTop: scaleHeight(50),
          marginLeft: scaleWidth(20),
        }}>
        <TouchableOpacity onPress={() => props.navigation.navigate('Profile')}>
          <Image
            source={IMAGES.DRAWER_TAB_ICON.PROFILE_ICON}
            style={{
              height: scaleHeight(100),
              width: scaleWidth(100),
            }}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: normalizeFont(24),
            fontWeight: 'bold',
            color: COLORS.PrimaryBlack,
            marginBottom: scaleHeight(6),
            marginTop: scaleHeight(30),
          }}>
          Hello, {getProfileSuccess?.username ?? 'user_00'}
        </Text>
        <Text
          style={{
            fontSize: normalizeFont(15),
            color: COLORS.BorderColor,
          }}>
          Manage your account & Preferences
        </Text>
      </View>
      <ScrollView>
        {state?.routes.map((item: any, index: number) => {
          const isFocused = state.index === index;
          return (
            <TouchableOpacity
              key={item?.name}
              onPress={() => props.navigation.navigate(item?.name)}>
              <View style={styles.optionContainer}>
                <Image
                  resizeMode={'contain'}
                  source={RenderIcons(item?.name, isFocused)}
                  style={styles.tabItem}
                />
                <Text
                  allowFontScaling={false}
                  style={[styles.selectBtnTxt, {color: index === state.index ? 'green' : '#000'}]}>
                  {item?.name}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity onPress={() => handleLogout()}>
          <View style={[styles.optionContainer, {marginBottom: 22}]}>
            <Image
              resizeMode={'contain'}
              source={IMAGES.DRAWER_TAB_ICON.LOGOUT_ICON}
              style={[styles.tabItem]}
            />
            <Text allowFontScaling={false} style={[styles.selectBtnTxt, , {color: '#000'}]}>
              {CONSTANT_TEXT.LOGOUT}
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
      <View
        style={{
          marginBottom: scaleHeight(20),
          width: '100%',
        }}>
        {isPremiumUser
          ? null
          : bannerUrl && (
              <Image
                source={{uri: bannerUrl}}
                style={{height: scaleHeight(95), width: '70%', marginTop: scaleHeight(8), alignSelf: 'center'}}
                resizeMode="cover"
              />
            )}
        <View style={styles.version}>
          <Text style={styles.infoText}>App Version {'V' + DeviceInfo.getVersion()}</Text>
          <View style={styleBase.inRow}>
            {/* Support email */}
            <TouchableOpacity
              activeOpacity={1}
              onPress={() =>
                Alert.alert(
                  'Contact Us',
                  'For any queries or support, please email us on support@stockyaari.com.',
                  [
                    {
                      text: 'Email',
                      onPress: () => {
                        Linking.openURL(`mailto:${CONSTANT_TEXT.CONTACT_SUPPORT_EMAIL}`);
                      },
                    },
                    {
                      text: 'OK',
                    },
                  ],
                )
              }>
              <Text style={styles.infoText}>support@stockyaari.com</Text>
            </TouchableOpacity>
            {/* Whatsapp icon */}
            <TouchableOpacity
              onPress={() => {
                Linking.canOpenURL(URL)
                  .then(supported => {
                    if (supported) {
                      Linking.openURL(URL);
                    } else {
                      Alert.alert(
                        'WhatsApp not found',
                        'Please install WhatsApp to contact support.',
                      );
                    }
                  })
                  .catch(err => console.error('An error occurred', err));
              }}>
              <Image
                source={IMAGES.whatsapp}
                style={{height: scaleHeight(30), width: scaleWidth(30), marginLeft: scaleWidth(10)}}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    backgroundColor: COLORS.white,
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
  version: {
    marginLeft: scaleWidth(20),
  },
  infoText: {
    color: COLORS.Black,
    fontSize: normalizeFont(12),
    lineHeight: 17,
  },
});

export default React.memo(CustomDrawerContent);
