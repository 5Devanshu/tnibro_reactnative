import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase } from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import { navigation } from '../../../Navigation/NavigationService';

const AdsContainer: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{`Update Prime Now 🎉\nStay Ahead In The Market !`}</Text>
      <View style={styles.contentContainer}>
        <TouchableOpacity onPress={() => navigation('SubscriptionScreen')} style={styles.button}>
          <Text style={styles.buttonText}>Go Premium</Text>
        </TouchableOpacity>
        <Image source={IMAGES.HOME_SCREEN_ICON.PREMIUM_Icon} style={styles.image} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.PrimaryWhite,
    marginVertical: scaleWidth(24),
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(5),
  },
  title: {
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(20),
    fontFamily: FONTS.RobotoBold,
    fontWeight: '700',
    marginLeft: scaleWidth(27),
    marginBottom: scaleHeight(10),
  },
  contentContainer: {
    ...styleBase.inRow,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#228B22',
    paddingHorizontal: scaleWidth(30),
    paddingVertical: scaleHeight(5),
    borderRadius: scaleWidth(5),
    marginLeft: scaleWidth(27),
  },
  buttonText: {
    color: COLORS.PrimaryWhite,
    fontSize: normalizeFont(13),
    fontFamily: FONTS.RobotoBold,
  },
  image: {
    height: 100,
    width: 100,
    resizeMode: 'contain',
  },
});

export default React.memo(AdsContainer);