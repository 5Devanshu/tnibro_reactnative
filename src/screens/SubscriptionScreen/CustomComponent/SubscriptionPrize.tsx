import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet, Dimensions, Platform} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import LinearGradient from 'react-native-linear-gradient';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import FONTS from '../../../Constants/enums/Fonts';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import { addCommaToCurrency } from '../../../utils/digitCommaSeparator';

const {height} = Dimensions.get('window');

const SubscriptionPrize = props => {
  const {item, selectedItem, handleubscriptionPrize} = props;
  return (
    <TouchableOpacity
      onPress={() => {
        handleubscriptionPrize(item);
      }}>
      <View
        style={{
          borderWidth: 0.5,
          borderColor: '#4BD874',
          alignItems: 'center',
          alignSelf: 'flex-start',
          borderRadius: 12,
          backgroundColor: '#fff',
          marginTop: 7,
          marginRight: 14,
        }}>
        {selectedItem?.plan_code === item?.plan_code && (
          <View style={{position: 'absolute', zIndex: 999, right: -5, top: -5}}>
            <Image
              source={IMAGES.TickActive}
              style={{
                height: 18,
                width: 18,
                borderRadius: 20,
              }}
            />
          </View>
        )}
        <LinearGradient colors={['#4BD874', '#2E8447']} style={{borderRadius: 12}}>
          <View
            style={{
              alignItems: 'center',
              paddingHorizontal: 11,
              paddingVertical: 23,
            }}>
            <Text
              style={{
                color: '#FFF',
                fontSize: normalizeFont(16),
                fontFamily: FONTS.RobotoMedium,
              }}
              allowFontScaling={false}>
              {item?.interval} {item?.interval_unit}
            </Text>
            <Text
              style={{
                color: '#FFF',
                fontSize: normalizeFont(22),
                fontFamily: FONTS.RobotoBold,
              }}
              allowFontScaling={false}>
              {addCommaToCurrency(item?.price)}
            </Text>
          </View>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(SubscriptionPrize);

const styles = StyleSheet.create({});
