import React from 'react';
import { View, Text, StyleSheet, StatusBar, Image, TouchableOpacity } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import IMAGES from '../../Constants/enums/ImagesEnum';
import { scaleHeight, scaleWidth, normalizeFont } from '../../Constants/enums/Dimensions';
import { COLORS } from '../../Constants/enums/colorsEnum';
import FONTS from '../../Constants/enums/Fonts';
import MainContainer from '../../Components/MainContainer';
import { styleBase } from '../../Constants/enums';
import OnboardingImage1 from '../../assets/svg/LoginImages/OnboardingImage1';
import OnboardingImage2 from '../../assets/svg/LoginImages/OnboardingImage2';
import OnboardingImage3 from '../../assets/svg/LoginImages/OnboardingImage3';
import OnboardingImage4 from '../../assets/svg/LoginImages/OnboardingImage4';

const data = [
  {
    title: 'Trade like a pro!',
    text: 'Welcome to StockYaari, your gateway to in-depth stocks analysis. Explore a wealth of data, trends, and insights to make informed decisions',
    image: <OnboardingImage1 />,
  },
  {
    title: 'Secured & Reliable',
    text: 'Trust in a platform built with your security in mind. Our robust infrastructure ensures the reliability you need for accurate stock analysis',
    image: <OnboardingImage2 />,
  },
  {
    title: 'Watch Our Tutorial',
    text: 'Explore and enhance your experience by watching our tutorial – your gateway to discovering all the features at your fingertips',
    image: <OnboardingImage4 />,
  },
  {
    title: 'Start Growing',
    text: 'Embark on a journey of growth with StockYaari. Start building and growing your investment portfolio strategically. Your financial future begins here.',
    image: <OnboardingImage3 />,
  },
];
const OnBoardingScreen = ({ navigation }) => {
  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.indexContainer}>
          <Text style={styles.indextxt} allowFontScaling={false}>
            {index + 1} of 4
          </Text>
        </View>
        {item.image && <View style={styles.mainImage}>{item.image}</View>}
        <Text allowFontScaling={false} style={styles.titleText}>
          {item.title}
        </Text>
        <Text allowFontScaling={false} style={styles.descText}>
          {item.text}
        </Text>
      </View>
    );
  };
  const keyExtractor = item => item.title;

  const renderNextButton = () => {
    return (
      <View style={styleBase.inRow}>
        <View style={styles.rightTextWrapper}>
          <Text allowFontScaling={false} style={styles.rightText}>
            NEXT
          </Text>
        </View>
      </View>
    );
  };
  const renderDoneButton = () => {
    return (
      <TouchableOpacity
        style={styles.donContinerr}
        onPress={() => navigation.navigate('Login')}>
        {/* SelectCountry */}
        <Text allowFontScaling={false} style={styles.doneButtonText}>
          Get Started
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
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      {/* <StatusBar backgroundColor={'transparent'} translucent /> */}
      <View style={{ backgroundColor: COLORS.PrimaryBackGround, flex: 1 }}>
        <AppIntroSlider
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          data={data}
          showSkipButton={true}
          renderDoneButton={renderDoneButton}
          renderNextButton={renderNextButton}
          renderSkipButton={renderPrevButton}
          dotStyle={{
            backgroundColor: COLORS.PrimaryWhite,
          }}
          activeDotStyle={{
            backgroundColor: COLORS.PrimaryGreen,
          }}
        />
      </View>
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  titleText: {
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoBold,
    fontSize: normalizeFont(28),
    textAlign: 'center',
    marginTop: scaleHeight(40),
  },
  descText: {
    color: COLORS.BorderColor,
    textAlign: 'center',
    fontFamily: FONTS.RobotoRegular,
    fontSize: normalizeFont(16),
    lineHeight: scaleHeight(24),
    marginTop: scaleHeight(27),
    marginBottom: scaleHeight(37),
    paddingHorizontal: 20,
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
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoMedium,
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
    lineHeight: scaleHeight(24),
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoMedium,
  },
  doneButtonText: {
    color: COLORS.PrimaryWhite,
    fontSize: normalizeFont(18),
    textAlign: 'center',
    width: scaleWidth(200),
  },
  donContinerr: {
    flex: 1,
    backgroundColor: '#228B22',
    borderRadius: scaleWidth(26),
    bottom: scaleHeight(55),
    paddingVertical: scaleHeight(15),
    marginHorizontal: scaleWidth(65),
  },
  mainImage: {
    // height: scaleHeight(279),
    // width: scaleWidth(272),
    marginTop: scaleHeight(41),
  },
  itemContainer: {
    marginHorizontal: scaleWidth(20),
    backgroundColor: COLORS.PrimaryWhite,
    borderRadius: scaleWidth(20),
    alignItems: 'center',
  },
  indexContainer: {
    backgroundColor: '#228B22',
    paddingHorizontal: scaleWidth(21),
    paddingVertical: scaleHeight(7),
    borderRadius: scaleWidth(18),
    marginTop: scaleHeight(23),
  },
  indextxt: {
    color: COLORS.PrimaryWhite,
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoRegular,
  },
});

export default OnBoardingScreen;
