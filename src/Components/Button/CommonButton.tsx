import React from 'react';
import {StyleSheet, Text, TouchableOpacity, TouchableOpacityProps} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';

interface CommonButtonProps extends TouchableOpacityProps {
  text: string;
  backgroundColor?: string;
  paddingHorizontal?: number;
  paddingVertical?: number;
  borderRadius?: number;
  fontSize?: number;
  marginHorizontal?: number;
  marginVertical?: number;
  color?: string;
}
const CommonButton: React.FC<CommonButtonProps> = ({
  text,
  onPress,
  backgroundColor = '#34C85A',
  paddingHorizontal = scaleWidth(14),
  paddingVertical = scaleHeight(7),
  borderRadius = 7,
  fontSize = normalizeFont(10),
  marginHorizontal = scaleWidth(0),
  marginVertical = 0,
  color = '#fff',
  ...props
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
      onPress={onPress}
      {...props}>
      <Text allowFontScaling={false} style={[styles.buttonText, {fontSize, color}]}>
        {text}
      </Text>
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
