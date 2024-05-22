import React from 'react';
import {
  View,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import IMAGES from '../Constants/enums/ImagesEnum';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {loginReset} from '../apis/Onboarding/authenticationSlice';
import {CONSTANT_TEXT} from '../Constants/enums/constantText';
import {COLORS, dynamicSize, normalizeFont, scaleHeight, scaleWidth} from '../Constants/enums';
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
  const RenderIcons = (tabName: string, focused: boolean) => {
    switch (tabName) {
      case 'Home':
        return IMAGES.DRAWER_TAB_ICON.MY_PROFILE_ICON;

      case 'Help':
        return IMAGES.DRAWER_TAB_ICON.HELP_ICON;

      default:
        return null;
    }
  };
  return (
    <View style={{flex: 1}}>
      <View
        style={{
          height: 200,
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: COLORS.BackgroundGreen,
          marginTop:20
        }}>
        <Image
          source={IMAGES.DRAWER_TAB_ICON.PROFILE_ICON}
          style={{
            height: 100,
            width: 100,
            marginBottom: 12,
          }}
        />
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: COLORS.Black,
            marginBottom: 6,
          }}>
          Bhumika bala
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: COLORS.Black,
          }}>
          Manage your account & Preferences
        </Text>
      </View>
      <ScrollView style={{}}>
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
          marginBottom: scaleHeight(10),
          width: '100%',
        }}>
        <SocialSharingComponent />
      </View>
    </View>
  );
  // return (
  //   <View style={{flex: 1}}>
  //     <ImageBackground source={IMAGES.Tnibro_Back_Light} resizeMode="cover" style={{flex: 1}}>
  //       <View style={styles.routeContainer}>
  //         <View style={styles.header}>
  //           <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
  //         </View>
  //         {state?.routes.map((item: any, index: number) => {
  //           return (
  //             <TouchableOpacity
  //               key={`drawer_item${index}`}
  //               onPress={() => props.navigation.navigate(item?.name)}>
  //               <View style={styles.optionContainer}>
  //                 <Text allowFontScaling={false}
  //                   style={[
  //                     styles.selectBtnTxt,
  //                     {color: index === state.index ? 'green' : '#000'},
  //                   ]}>
  //                   {item?.name}
  //                 </Text>
  //               </View>
  //             </TouchableOpacity>
  //           );
  //         })}
  //         <TouchableOpacity onPress={() => handleLogout()}>
  //           <Text allowFontScaling={false} style={[styles.selectBtnTxt2, {color: '#000'}]}>
  //             {CONSTANT_TEXT.LOGOUT}
  //           </Text>
  //         </TouchableOpacity>
  //       </View>
  //       <View
  //         style={{
  //           position: 'absolute',
  //           bottom: scaleHeight(10),
  //           width: '100%',
  //         }}>
  //         <SocialSharingComponent />
  //       </View>
  //     </ImageBackground>
  //   </View>
  // );
};

const styles = StyleSheet.create({
  selectBtnTxt: {
    fontSize: normalizeFont(14),
    fontWeight: '400',
    textAlign: 'center',
    marginLeft: 22,
  },
  selectBtnTxt2: {
    color: '#000',
    fontSize: normalizeFont(20),
    fontFamily: 'Montreal-Light',
    marginTop: scaleHeight(20),
    paddingLeft: scaleWidth(20),
  },
  optionContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignSelf: 'center',
    paddingVertical: 13,
    width: '70%',
    borderBottomColor: 'rgba(0, 0, 0, 0.12)',
    borderBottomWidth: 0.5,
    borderRadius: 15,
    marginTop: 26,
  },
  tabItem: {
    height: scaleHeight(44),
    width: scaleWidth(44),
    // marginTop: dynamicSize(5),
    marginLeft: 12,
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
