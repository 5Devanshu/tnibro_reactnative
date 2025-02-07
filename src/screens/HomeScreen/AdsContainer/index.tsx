import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';
import IMAGES from '../../../Constants/enums/ImagesEnum';

const AdsContainer: React.FC = () => {
  return (
    <View
      style={{
        backgroundColor: COLORS.PrimaryWhite,
        marginVertical: scaleWidth(24),
        paddingBottom: scaleHeight(5),
        paddingTop: scaleHeight(17),
        paddingRight: scaleWidth(5),
      }}>
      <Text style={styles.title}>{`Update Prime Now 🎉\nStay Ahead In The Market !`}</Text>
      <View
        style={[
          styleBase.inRow,
          {
            flex: 1,
            justifyContent: 'space-between',
          },
        ]}>
        <View
          style={{
            backgroundColor: '#228B22',
            paddingHorizontal: scaleWidth(30),
            paddingVertical: scaleHeight(5),
            borderRadius: scaleWidth(5),
            marginLeft: scaleWidth(27),
          }}>
          <Text
            style={{
              color: COLORS.PrimaryWhite,
              fontSize: normalizeFont(13),
              fontFamily: FONTS.RobotoBold,
            }}>
            Go Premium
          </Text>
        </View>
        <Image
          source={IMAGES.HOME_SCREEN_ICON.PREMIUM_Icon}
          style={{
            height: 100,
            width: 100,
          }}
          // resizeMode="contain"
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  title: {
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(20),
    fontFamily: FONTS.RobotoBold,
    fontWeight: '700',
    marginLeft: scaleWidth(27),
  },
});

export default React.memo(AdsContainer);
