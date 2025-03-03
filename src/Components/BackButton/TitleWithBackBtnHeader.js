import React from 'react';
import {Image, StyleSheet, TouchableOpacity, Text, View} from 'react-native';
import {scaleWidth, scaleHeight, normalizeFont, COLORS} from '../../Constants/enums';
import IMAGES from '../../Constants/enums/ImagesEnum';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // paddingHorizontal: 10,
  },
  centerText: {
    left: scaleWidth(-30),
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(20),
    fontFamily: FONTS.RobotoBold,
  },
  sideView: {
    width: scaleWidth(10),
    height: scaleWidth(5),
  },
  backBtnIcon: {
    paddingHorizontal: scaleWidth(20),
    paddingTop: scaleHeight(5),
    paddingBottom: scaleHeight(10),
  },
  backIcon: {
    height: scaleWidth(42),
    width: scaleWidth(42),
    resizeMode:'contain'
  },
});

export default function TitleWithBackBtnHeader({centerTitle, onPressBackArrow}) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtnIcon} onPress={onPressBackArrow}>
        <Image source={IMAGES.Back_Icon} style={styles.backIcon}  />
      </TouchableOpacity>
      <Text style={styles.centerText} allowFontScaling={false}>
        {centerTitle}
      </Text>
      <View style={styles.sideView} />
    </View>
  );
}

{
  /* <TitleWithBackBtnHeader
centerTitle=""
onPressBackArrow={() => goBack()}
/> */
}
// const onPressBackArrow = () => goBack();

// <TitleWithBackBtnHeader
// onPressBackArrow={onPressBackArrow}
// centerTitle="Prizes"
// />
