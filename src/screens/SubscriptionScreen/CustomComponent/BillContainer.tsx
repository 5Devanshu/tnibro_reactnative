import React, {FC, useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Platform,
  FlatList,
} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import LinearGradient from 'react-native-linear-gradient';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import FONTS from '../../../Constants/enums/Fonts';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import { addCommaToCurrency } from '../../../utils/digitCommaSeparator';
const {height} = Dimensions.get('window');

const BillContainer = ({selectedItem, couponcode, NET_PAYABLE_AMOUNT}) => {
  return (
    <View
      style={{
        backgroundColor: '#fff',
        borderRadius: scaleWidth(8),
        paddingVertical: scaleHeight(14),
        marginTop: scaleHeight(18),
        borderWidth: 1,
        borderColor: '#BFBFBF',
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingLeft: scaleWidth(25),
          paddingRight: scaleWidth(46),
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: '#777',
            fontSize: normalizeFont(16),
            fontFamily: FONTS.RobotoRegular,
          }}
          allowFontScaling={false}>
          Item Total:
        </Text>
        <Text
          style={{
            color: '#2C362C',
            fontSize: normalizeFont(19),
            fontFamily: FONTS.RobotoRegular,
          }}
          allowFontScaling={false}>
          ₹ {addCommaToCurrency(selectedItem?.price)}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingLeft: scaleWidth(25),
          paddingRight: scaleWidth(46),
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: '#777',
            fontSize: normalizeFont(16),
            fontFamily: FONTS.RobotoRegular,
          }}
          allowFontScaling={false}>
          Apply Coupon:
        </Text>
        <Text
          style={{
            color: '#2C362C',
            fontSize: normalizeFont(19),
            fontFamily: FONTS.RobotoRegular,
          }}
          allowFontScaling={false}>
          {couponcode?.final_report?.discount ? '- ₹' : ''} 
          {couponcode?.final_report?.discount ? addCommaToCurrency(couponcode?.final_report?.discount) : '- - - - -'}
        </Text>
      </View>
      <Text
        ellipsizeMode="clip"
        numberOfLines={1}
        style={{marginVertical: scaleHeight(15), color: '#8B8B8B'}}
        allowFontScaling={false}>
        - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -{' '}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingLeft: scaleWidth(25),
          paddingRight: scaleWidth(46),
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: '#777',
            fontSize: normalizeFont(16),
            fontFamily: FONTS.RobotoRegular,
          }}
          allowFontScaling={false}>
          To pay
        </Text>
        <Text
          style={{
            color: '#2C362C',
            fontSize: normalizeFont(19),
            fontFamily: FONTS.RobotoBold,
          }}
          allowFontScaling={false}>
            
          ₹ {addCommaToCurrency(NET_PAYABLE_AMOUNT)}
        </Text>
      </View>
    </View>
  );
};

export default React.memo(BillContainer);
