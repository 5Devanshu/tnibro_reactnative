import React from 'react';
import {
  View,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import IMAGES from '../Constants/enums/ImagesEnum';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {loginReset} from '../apis/Onboarding/authenticationSlice';
import { CONSTANT_TEXT } from '../Constants/enums/constantText';
import {normalizeFont, scaleHeight, scaleWidth} from '../Constants/enums';
import SocialSharingComponent from './SocialSharing';

const {height} = Dimensions.get('window');
const CustomDrawerContent = (props: any) => {
  const {state} = props;
  const dispatch = useDispatch();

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

  const handleLogout = async () => {
    await removeLocalStorage();
    dispatch(loginReset());
    setTimeout(() => {
      props.navigation.push('Splash');
    }, 1000);
  };
  return (
    <View style={{flex: 1}}>
      <ImageBackground source={IMAGES.Tnibro_Back_Light} resizeMode="cover" style={{flex: 1}}>
        <View style={styles.routeContainer}>
          <View style={styles.header}>
            <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
          </View>
          {state?.routes.map((item: any, index: number) => {
            return (
              <TouchableOpacity
                key={`drawer_item${index}`}
                onPress={() => props.navigation.navigate(item?.name)}>
                <View style={styles.optionContainer}>
                  <Text allowFontScaling={false}
                    style={[
                      styles.selectBtnTxt,
                      {color: index === state.index ? 'green' : '#000'},
                    ]}>
                    {item?.name}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity onPress={() => handleLogout()}>
            <Text allowFontScaling={false} style={[styles.selectBtnTxt2, {color: '#000'}]}>
              {CONSTANT_TEXT.LOGOUT}
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            position: 'absolute',
            bottom: scaleHeight(10),
            width: '100%',
          }}>
          <SocialSharingComponent />
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  selectBtnTxt: {
    color: '#000',
    fontSize: normalizeFont(20),
    fontFamily: 'Montreal-Light',
    textAlign: 'center',
    marginTop: scaleHeight(20),
  },
  selectBtnTxt2: {
    color: '#000',
    fontSize: normalizeFont(20),
    fontFamily: 'Montreal-Light',
    marginTop: scaleHeight(20),
    paddingLeft: scaleWidth(20),
  },
  optionContainer: {
    height: scaleHeight(50),
    width: '100%',
    alignItems: 'flex-start',
    paddingLeft: scaleWidth(20),
  },
  routeContainer: {
    height: height - scaleHeight(200),
    width: '100%',
  },
  header: {
    height: scaleHeight(200),
    justifyContent: 'center',
  },
  image1: {
    width: '100%',
    height: scaleHeight(70),
    resizeMode: 'contain',
  },
});

export default CustomDrawerContent;
