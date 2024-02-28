import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import { normalizeFont, scaleHeight, scaleWidth } from '../../Constants/enums';

const CommonButton = ({
  text,
  onPress,
  backgroundColor = '#34C85A',
  paddingHorizontal = scaleWidth(14),
  paddingVertical = scaleHeight(7),
  borderRadius = 7,
  fontSize = normalizeFont(10),
  marginHorizontal = scaleWidth(0),
  marginVertical = 0,
  color='#fff'
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.buttonDesign,
        {
          backgroundColor,
          paddingHorizontal,
          paddingVertical,
          borderRadius,
          marginHorizontal,
          marginVertical,
        },
      ]}
      onPress={onPress}>
      <Text allowFontScaling={false} style={[styles.buttonText, {fontSize,color}]}>{text}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  buttonDesign: {
    alignSelf: 'center',
    marginHorizontal: scaleWidth(5),
    marginVertical: 5,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default CommonButton;
