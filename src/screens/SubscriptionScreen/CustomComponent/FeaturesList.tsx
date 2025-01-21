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
const {height} = Dimensions.get('window');
const FeaturesList = ({selectPlan}) => {
  return (
    <View
      style={{
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 8,
        borderColor: '#ccc',
        borderWidth: 1,
        marginTop: 25,
      }}>
      <View
        style={{
          backgroundColor: '#fff',
          marginBottom: 10,
          borderRadius: 25,
          borderColor: '#ccc',
          borderWidth: 1,
          alignSelf: 'center',
          position: 'absolute',
          top: -15,
        }}>
        <Text
          style={{fontSize: 11, textAlign: 'center', padding: 10, color: '#505252'}}
          allowFontScaling={false}>
          What we provide
        </Text>
      </View>
      <FlatList
        data={selectPlan}
        renderItem={({item}) => (
          <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 16}}>
            <Text
              style={{
                fontSize: 18,
                color: 'green',
                marginRight: 10,
                fontFamily: FONTS.RobotoBold,
              }}
              allowFontScaling={false}>
              ✓
            </Text>
            <Text
              style={{fontSize: 16, color: '#000', fontFamily: FONTS.RobotoMedium}}
              allowFontScaling={false}>
              {item}
            </Text>
          </View>
        )}
        keyExtractor={item => item.toString()}
      />
    </View>
  );
};
export default React.memo(FeaturesList);
