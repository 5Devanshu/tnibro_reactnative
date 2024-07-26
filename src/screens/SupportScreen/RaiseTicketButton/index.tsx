import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View, ViewStyle} from 'react-native';
import FONTS from '../../../Constants/enums/Fonts';
import LinearGradient from 'react-native-linear-gradient';
import {dynamicSize, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';

interface FloatingButtonProps {
  onPress: () => void;
  isChecked?: boolean;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({onPress, isChecked}) => {
  return (
    <View style={styles.container}>
      {!isChecked && (
        <View>
          <Text style={styles.headerTxt} allowFontScaling={false}>
            How Can I Help You?
          </Text>
          <Text style={styles.description} allowFontScaling={false}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s, when an unknown
            printer took a galley of type and scrambled
          </Text>
        </View>
      )}
      <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.gradientView}>
        <TouchableOpacity style={[styles.button]} onPress={onPress}>
          <Text style={styles.buttontxt} allowFontScaling={false}>
            + ANY PROBLEM
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: scaleHeight(50),
    marginHorizontal: scaleWidth(44),
    alignSelf: 'center',
  },
  headerTxt: {
    color: '#2C362C',
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoBold,
    letterSpacing: 1,
    textAlign: 'center',
    fontWeight: '900',
  },
  description: {
    color: '#878787',
    fontSize: normalizeFont(10),
    fontFamily: FONTS.RobotoRegular,
    marginTop: scaleHeight(17),
    textAlign: 'center',
    lineHeight: dynamicSize(19),
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(25),
    paddingVertical: scaleHeight(15),
  },
  buttontxt: {
    color: '#fff',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoBold,
  },
  gradientView: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginTop: scaleHeight(27),
  },
});

export default React.memo(FloatingButton);
