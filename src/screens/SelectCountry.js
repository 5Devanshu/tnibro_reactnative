import {getCountries, saveGlobalData} from '../apis/Onboarding/authenticationSlice';
import React, {useEffect, useState} from 'react';
import {StyleSheet, View, Platform, Image, Dimensions, ImageBackground} from 'react-native';
import {useDispatch} from 'react-redux';
import Dropdown from '../Components/DropDown';
import {countriesData} from '../constants';
import IMAGES from '../Constants/enums/ImagesEnum';
import OneSignal from 'react-native-onesignal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MainComponent from '../Components/MainContainer';
import { scaleWidth } from '../Constants/enums/Dimensions';

export default function SelectCountry({navigation}) {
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
    } catch (error) {
      console.log('HCSERR::', error);
    }
  };
  useEffect(() => {
    // OneSignal.setAppId('3a7e2c4a-c9e1-4eb1-9257-cbd1130f4c49'); //production
    OneSignal.setAppId('87badf4c-4538-49b8-884c-aa6ee6809b62'); ///staging

    OneSignal.promptForPushNotificationsWithUserResponse();

    OneSignal.setNotificationWillShowInForegroundHandler(notificationReceivedEvent => {
      console.log('OneSignal: notification will show in foreground:', notificationReceivedEvent);
      let notification = notificationReceivedEvent.getNotification();
      console.log('notification: ', notification);
      const data = notification.additionalData;
      console.log('additionalData: ', data);
      notificationReceivedEvent.complete(notification);
    });

    OneSignal.setNotificationOpenedHandler(notification => {
      console.log('OneSignal: notification opened:', notification);
    });
    const timeout = setTimeout(() => {
      OneSignal.getDeviceState().then(data => {
        const oneSignal_userId = data?.userId;
        console.log('DEVICE_ID', oneSignal_userId);
        if (oneSignal_userId) {
          AsyncStorage.setItem('oneSignal_userId', oneSignal_userId)
            .then(() => console.log('Data stored successfully in AsyncStorage'))
            .catch(error => console.log('Error storing data in AsyncStorage:', error));
        }
      });
    }, 17000);
    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <MainComponent bgColor="#fff">
      <View style={{flex: 1, paddingHorizontal: scaleWidth(20), backgroundColor: '#fff'}}>
        <ImageBackground
          source={IMAGES.Splash_Back}
          resizeMode="contain"
          style={[styles.container, {marginTop: Platform.OS === 'ios' ? 40 : 0}]}>
          <View>
            <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
          </View>
          <Dropdown data={countriesData} onSelect={handleCountrySelect} />
        </ImageBackground>
      </View>
    </MainComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#ffff',
  },
  selectBtn: {
    width: Dimensions.get('window').width - 40,
    height: 40,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectBtnTxt: {
    color: '#fff',
    fontWeight: '400',
    fontSize: 20,
    fontFamily: 'Montreal-Light',
  },
  image1: {
    width: 300,
    height: 100,
    marginTop: 30,
    resizeMode: 'contain',
  },
  countrySelectWrapper: {
    marginTop: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 40,
  },
});
