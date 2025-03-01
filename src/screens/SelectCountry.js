import { getCountries, saveGlobalData } from '../apis/Onboarding/authenticationSlice';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Platform, Image, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import Dropdown from '../Components/DropDown';
import { countriesData } from '../constants';
import IMAGES from '../Constants/enums/ImagesEnum';
import OneSignal from 'react-native-onesignal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MainComponent from '../Components/MainContainer';
import { normalizeFont, scaleHeight, scaleWidth } from '../Constants/enums/Dimensions';
import OneSignalConfig from '../Services/PushNotification';
import { COLORS } from '../Constants/enums';
import CommonButton from '../Components/Button/CommonButton';
import FONTS from '../Constants/enums/Fonts';
import { apiEnviornment } from '../constants';

export default function SelectCountry({ navigation, route }) {
  const { customData } = route?.params;
  const [selectedCountry, setSelectedCountry] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCountries());
  }, []);

  const handleCountrySelect = async country => {
    try {
      setSelectedCountry(country.country);
      await dispatch(saveGlobalData(country?.country));
      navigation.navigate('Login');
    } catch (error) { }
  };
  // useEffect(() => {
  // const appId = apiEnviornment === 'PRODUCTION'
  //   ? '3a7e2c4a-c9e1-4eb1-9257-cbd1130f4c49'
  //   : '87badf4c-4538-49b8-884c-aa6ee6809b62';

  // OneSignal.setAppId(appId);
  //   OneSignal.promptForPushNotificationsWithUserResponse();

  //   OneSignal.setNotificationWillShowInForegroundHandler(notificationReceivedEvent => {
  //     let notification = notificationReceivedEvent.getNotification();
  //     const data = notification.additionalData;
  //     notificationReceivedEvent.complete(notification);
  //   });

  //   OneSignal.setNotificationOpenedHandler(notification => {});
  //   const timeout = setTimeout(() => {
  //     OneSignal.getDeviceState().then(data => {
  //       const oneSignal_userId = data?.userId;
  //       if (oneSignal_userId) {
  //         AsyncStorage.setItem('oneSignal_userId', oneSignal_userId)
  //           .then(() => console.log('Data stored successfully in AsyncStorage'))
  //           .catch(error => console.log('Error storing data in AsyncStorage:', error));
  //       }
  //     });
  //   }, 17000);
  //   return () => {
  //     clearTimeout(timeout);
  //   };
  // }, []);

  return (
    <MainComponent bgColor={COLORS.PrimaryBackGround}>
      <OneSignalConfig />
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View style={styles.container}>
          <Image source={IMAGES.LOGO_APP} style={styles.logoImage} />
        </View>
        <Text style={styles.txtheader} allowFontScaling={false}>
          Welcome To Stockyaari
        </Text>
        <Text style={styles.subtitle} allowFontScaling={false}>
          Deliver your order around the world without hesitation
        </Text>
        <CommonButton
          text="Login"
          paddingHorizontal={scaleWidth(130)}
          paddingVertical={scaleHeight(15)}
          borderRadius={26}
          marginVertical={scaleHeight(27)}
          onPress={() => navigation.navigate('Login')}
        />
        <CommonButton
          text="Sign up"
          paddingHorizontal={scaleWidth(130)}
          paddingVertical={scaleHeight(15)}
          backgroundColor={'#265B26'}
          borderRadius={26}
          onPress={() => {
            navigation.navigate('Signup', { referred_by: customData });
          }}
        />
        {/* <Dropdown data={countriesData} onSelect={handleCountrySelect} /> */}
      </View>
    </MainComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.PrimaryWhite,
    alignItems: 'center',
    marginHorizontal: scaleWidth(30),
    borderRadius: scaleWidth(20),
    paddingHorizontal: 18,
    paddingVertical: 20,
  },
  txtheader: {
    fontFamily: FONTS.RobotoBold,
    fontSize: normalizeFont(30),
    color: COLORS.PrimaryBlack,
    marginTop: scaleHeight(30),
    marginBottom: scaleHeight(27),
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FONTS.RobotoRegular,
    fontSize: normalizeFont(16),
    color: COLORS.BorderColor,
    marginHorizontal: scaleHeight(60),
    textAlign: 'center',
  },
  logoImage: {
    width: scaleWidth(292),
    height: scaleHeight(292),
    resizeMode: 'contain',
  },
});
