import React, {useEffect} from 'react';
import {View, Image, StyleSheet, StatusBar, ImageBackground, Dimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { setInternalToken } from '../../apis/Onboarding/authenticationSlice';
import { requestUserPermission } from '../../utils/notificationServices';

const {width} = Dimensions.get('window');
const Splash = ({navigation}) => {
  const dispatch = useDispatch()

  useEffect(() => {
    requestUserPermission();
  }, [])

  useEffect(() => {
    handleAutoNavigate()
  }, [navigation]);

  const handleAutoNavigate = async() => {
    var token = await AsyncStorage.getItem('accessToken')
    setTimeout(() => {
      try{
        if (token) {
          dispatch(setInternalToken(token))
          navigation.navigate('Home');
        } else {
          navigation.navigate('SelectCountry');
        }
      }catch(error) {
        console.log(error)
      }
    }, 4000);
  }

  return (
    <View style={{ flex: 1}}>
      <ImageBackground source={require('../../assets/tni_back.jpeg')} resizeMode="cover" style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.splashContainer}>
        <View>
          <Image source={require('../../assets/logotnibro-new.png')} style={styles.image1} />
        </View>
        <View>
          <Image source={require('../../assets/splash-about.png')} style={styles.image2} />
        </View>
      </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image1: {
    width: 300,
    height: 100,
    resizeMode: 'contain',
  },
  image2: {
    width: width - 60,
    height: 50,
    resizeMode: 'contain',
    aspectRatio: 7
  },
});

export default Splash;
