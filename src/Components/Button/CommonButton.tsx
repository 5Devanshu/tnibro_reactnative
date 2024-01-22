import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import { scaleWidth } from '../../Constants/enums/Dimensions';

const CommonButton = ({
  text,
  onPress,
  backgroundColor = '#34C85A',
  paddingHorizontal = scaleWidth(14),
  paddingVertical = 7,
  borderRadius = 7,
  fontSize = 10,
  marginHorizontal = 0,
  marginVertical = 0,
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
      <Text allowFontScaling={false} style={[styles.buttonText, {fontSize}]}>{text}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  buttonDesign: {
    alignSelf: 'center',
    marginHorizontal: 5,
    marginVertical: 5,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default CommonButton;
