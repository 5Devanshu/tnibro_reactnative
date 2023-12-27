import React from 'react';
import {View, Text, StyleSheet, StatusBar, Image, TouchableOpacity} from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {scaleHeight, scaleWidth, normalizeFont} from '../../Constants/enums/Dimensions';
import {COLORS} from '../../Constants/enums/colorsEnum';
import FONTS from '../../Constants/enums/Fonts';

const data = [
  {
    title: 'Trade like a pro!',
    text: 'Welcome to StockYaari, your gateway to in-depth stocks analysis. Explore a wealth of data, trends, and insights to make informed decisions',
    image: IMAGES.onboarding,
  },
  {
    title: 'Secured & Reliable',
    text: 'Trust in a platform built with your security in mind. Our robust infrastructure ensures the reliability you need for accurate stock analysis',
    image: IMAGES.onboarding2,
  },
  {
    title: 'Start Growing',
    text: 'Embark on a journey of growth with StockYaari. Start building and growing your investment portfolio strategically. Your financial future begins here.',
    image: IMAGES.onboarding3,
  },
  {
    title: 'Watch Our Tutorial',
    text: 'Explore and enhance your experience by watching our tutorial – your gateway to discovering all the features at your fingertips',
    image: IMAGES.onboarding4,
  },
];
const onBoardingScreen = ({navigation}) => {
  const renderItem = ({item}) => {
    return (
      <View style={{flex: 1, marginHorizontal: 32, marginTop: 59}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Image source={IMAGES.Logotnibro} style={{height: 21.14, width: '50%'}} />
          {/* <Text allowFontScaling={false}
            style={{
              fontWeight: '400',
              fontSize: 15.33,
              lineHeight: 23,
              color: COLORS.PrimaryGreen,
            }}>
            login
          </Text> */}
        </View>
        <View style={{alignItems: 'center'}}>
          <Image source={item.image} style={styles.mainImage} resizeMode={'contain'} />
          <View style={styles.parentTitleText}>
            <Text allowFontScaling={false} style={styles.titleText}>
              {item.title}
            </Text>
            <Text allowFontScaling={false} style={styles.descText}>
              {item.text}
            </Text>
            {/* <Text allowFontScaling={false} style={styles.Logintext}>
              Already have an account?{' '}
              <Text allowFontScaling={false} style={{color: COLORS.PrimaryGreen, fontWeight: '600'}}>Login</Text>
            </Text> */}
          </View>
        </View>
      </View>
    );
  };
  const keyExtractor = item => item.title;
  const renderNextButton = () => {
    return (
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <View style={styles.rightTextWrapper}>
          <Text allowFontScaling={false} style={styles.rightText}>
            NEXT
          </Text>
        </View>
        {/* <Image source={IMAGES.arrowRight} style={styles.arrowRight} /> */}
      </View>
    );
  };
  const renderDoneButton = () => {
    return (
      <TouchableOpacity
        style={styles.donContinerr}
        onPress={() => navigation.navigate('SelectCountry')}>
        <Text allowFontScaling={false} style={styles.doneButtonText}>
          START
        </Text>
      </TouchableOpacity>
    );
  };
  const renderPrevButton = () => {
    return (
      <>
        <View style={styles.leftTextWrapper}>
          <Text allowFontScaling={false} style={styles.leftText}>
            SKIP
          </Text>
        </View>
      </>
    );
  };
  return (
    <View style={{flex: 1, backgroundColor: '#DFFFE8'}}>
      <StatusBar backgroundColor={'transparent'} translucent />
      <AppIntroSlider
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        data={data}
        // showSkipButton={true}
        renderDoneButton={renderDoneButton}
        renderNextButton={renderNextButton}
        // renderSkipButton={renderPrevButton}
        dotStyle={{
          backgroundColor: '#FFFFFF',
          // width: 10,
          // height: 10,
          // position: 'relative',
          // bottom: 50,
        }}
        activeDotStyle={{
          backgroundColor: COLORS.PrimaryGreen,
          // bottom: 50,
        }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  titleText: {
    color: '#17181A',
    // fontFamily: FONTS.RobotoBold,
    fontSize: normalizeFont(34),
    // fontStyle:'normal',
    // fontWeight: '700',
    textAlign: 'center',
  },
  descText: {
    color: '#5D6166',
    textAlign: 'center',
    // fontFamily: FONTS.RobotoRegular,
    fontSize: normalizeFont(16),
    // fontWeight: '900', ///////
    lineHeight: scaleHeight(24),
    marginTop: scaleHeight(27),
  },
  rightTextWrapper: {
    marginRight: scaleWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    marginTop: scaleHeight(26),
  },
  rightText: {
    fontSize: normalizeFont(16),
    // color: COLORS.RGB_33_77_166,
  },
  leftTextWrapper: {
    marginLeft: scaleWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    marginTop: scaleHeight(26),
  },
  leftText: {
    fontSize: normalizeFont(16),
    // color: COLORS.RGB_24_24_24,
    lineHeight: scaleHeight(24),
  },
  doneButtonText: {
    // marginVertical: scaleHeight(16),
    color: COLORS.PrimaryWhite,
    fontSize: normalizeFont(16),
    borderRadius: scaleWidth(10),
    alignSelf: 'center',
    width: scaleWidth(170),
    textAlign: 'center',
  },
  donContinerr: {
    flex: 1,
    backgroundColor: COLORS.PrimaryGreen,
    borderRadius: scaleWidth(16),
    alignSelf: 'center',
    bottom: scaleHeight(92),
    marginHorizontal: scaleWidth(65),
    paddingHorizontal: scaleWidth(28),
    paddingVertical: scaleHeight(17),
  },
  mainImage: {
    // flex: 1,
    height: scaleHeight(200),
    width: scaleWidth(195),
    marginTop: scaleHeight(68.86),
  },
  arrowRight: {
    marginTop: scaleHeight(26),
  },
  parentTitleText: {
    marginTop: scaleHeight(93),
  },
  Logintext: {
    color: '#5D6166',
    textAlign: 'center',
    fontSize: normalizeFont(14),
    fontWeight: '400',
    marginTop: scaleHeight(31),
  },
});

export default onBoardingScreen;
