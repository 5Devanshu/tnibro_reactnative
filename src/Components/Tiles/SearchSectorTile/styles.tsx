import {StyleSheet} from 'react-native';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import {
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../../../Constants/enums/Dimensions';

export const styles = StyleSheet.create({
  label: {
    color: COLORS.RGB_46_46_46,
    fontSize: normalizeFont(16),
  },
  ListBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(10),
  },
  nameBox: {
    marginLeft: dynamicSize(11),
    alignSelf: 'center',
    width: '80%',
  },
  arrow:{
    height: scaleWidth(32),
    width: scaleWidth(32),
    borderColor: '#9C9C9C',
    borderWidth: 0.5,
    borderRadius: scaleWidth(25),
  }
});
