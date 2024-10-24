import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, Platform} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import LinearGradient from 'react-native-linear-gradient';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import FONTS from '../../../Constants/enums/Fonts';
import {COLORS} from '../../../Constants/enums/colorsEnum';
const {height} = Dimensions.get('window');

const SubscriptionPlanContainer = ({item, planListItem, handleSubscriptionContainer}) => {
  return (
    <View style={{marginBottom: 7, padding: 2}}>
      <TouchableOpacity
        onPress={() => {
          handleSubscriptionContainer(item);
        }}>
        <LinearGradient colors={['#4BD673', '#2E8447']} style={styles.gradientBorder}>
          <View style={[styles.innerContainer]}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                source={IMAGES.LOGOSTOCKYAARI}
                style={{
                  height: 31,
                  width: 31,
                  backgroundColor: '#4BD874',
                  borderRadius: 20,
                }}
              />
              <Text
                style={{
                  color: '#2C362C',
                  marginLeft: 8,
                  fontSize: normalizeFont(14),
                  fontFamily: FONTS.RobotoBold,
                }}
                allowFontScaling={false}>
                {item?.plan_name}
              </Text>
            </View>
            <Image
              source={
                planListItem?.plan_name === item?.plan_name ? IMAGES.TickActive : IMAGES.NonTick
              }
              style={{
                height: 31,
                width: 31,
                backgroundColor: '#4BD874',
                borderRadius: 20,
              }}
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(SubscriptionPlanContainer);

const styles = StyleSheet.create({
  innerContainer: {
    borderRadius: scaleWidth(15),
    backgroundColor: '#fff',
    paddingVertical: scaleHeight(15),
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gradientBorder: {
    borderRadius: scaleWidth(15),
    padding: 1,
  },
});
