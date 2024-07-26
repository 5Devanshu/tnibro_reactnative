import React from 'react';
import {StyleSheet, Text, TouchableOpacity, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {dynamicSize, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import FONTS from '../../Constants/enums/Fonts';

interface CommonButtonProps {
  onPress: () => void;
  text: string;
  gradientColors?: string[];
  style?: ViewStyle;
  textStyle?: ViewStyle;
}

const GradientButton: React.FC<CommonButtonProps> = ({
  onPress,
  text,
  gradientColors = ['#4BD874', '#2E8447'],
  style,
  textStyle,
}) => {
  return (
    <LinearGradient colors={gradientColors} style={[styles.gradientView]}>
      <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
        <Text style={[styles.buttonText, textStyle]} allowFontScaling={false}>
          {text}
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientView: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginTop: scaleHeight(25),
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(25),
    paddingVertical: scaleHeight(15),
  },
  buttonText: {
    color: '#fff',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoBold,
  },
});

export default React.memo(GradientButton);
