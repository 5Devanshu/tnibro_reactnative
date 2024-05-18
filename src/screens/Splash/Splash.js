import React, {useEffect} from 'react';
import {View, Image, StyleSheet, StatusBar, ImageBackground, Dimensions, Text} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {setInternalToken} from '../../apis/Onboarding/authenticationSlice';
import {requestUserPermission} from '../../utils/notificationServices';
import styles from './style';
import IMAGES from '../../Constants/enums/ImagesEnum';
import DeviceInfo from 'react-native-device-info';

const {width} = Dimensions.get('window');
const Splash = ({navigation}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    requestUserPermission();
  }, []);

  useEffect(() => {
    handleAutoNavigate();
  }, [navigation]);

  const handleAutoNavigate = async () => {
    var token = await AsyncStorage.getItem('accessToken');
    var emailVerified = await AsyncStorage.getItem('emailVerified');
    var selectedCountry = await AsyncStorage.getItem('selectedCountry');
    setTimeout(() => {
      try {
        if (!token) {
          navigation.navigate('OnBoardingScreen');
        } else if (selectedCountry === 'India' || emailVerified === 'true') {
          dispatch(setInternalToken(token));
          // navigation.navigate('Home');//BottomTabNavigator
          navigation.navigate('DrawerNavigation'); //BottomTabNavigator
          // navigation.navigate('BottomTabNavigator');//BottomTabNavigator //DrawerNavigation
        } else {
          navigation.navigate('OnBoardingScreen'); //
        }
      } catch (error) {
        console.log(error);
      }
    }, 4000);
  };

  return (
    <View style={{flex: 1}}>
      <ImageBackground source={IMAGES.splashBackground} resizeMode="cover" style={styles.container}>
        {/* <StatusBar barStyle="light-content" /> */}
        <View style={styles.splashContainer}>
          <Image source={IMAGES.logo_splash} style={styles.logosplash} />
        </View>
        <View style={styles.version}>
          <Text style={styles.infoText}>App Version</Text>
          <Text style={styles.infoText}>{'V' + DeviceInfo.getVersion()}</Text>
        </View>
      </ImageBackground>
      {/* <ImageBackground source={IMAGES.Tni_Back} resizeMode="cover" style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.splashContainer}>
        <View>
          <Image source={require('../../assets/logotnibro-new.png')} style={styles.image1} />
        </View>
        <View>
          <Image source={require('../../assets/splash-about.png')} style={styles.image2} />
        </View>
      </View>
      </ImageBackground> */}
    </View>
  );
};
export default Splash;
