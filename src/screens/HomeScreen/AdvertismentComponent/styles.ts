import {StyleSheet} from 'react-native';
import {COLORS, scaleHeight, scaleWidth} from '../../../Constants/enums';

const styles = StyleSheet.create({
  container: {
    // backgroundColor: COLORS.PrimaryWhite,
    paddingHorizontal: scaleWidth(5),
    paddingVertical: scaleHeight(5),
    marginVertical: scaleWidth(10),
  },
  imagestyle: {
    height: scaleHeight(223),
    width: '100%',
    alignSelf: 'center',
    resizeMode: 'contain',
  },
});

export default styles;
