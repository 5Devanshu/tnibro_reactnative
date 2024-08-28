import {StyleSheet} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3FFF6',
    paddingVertical: scaleWidth(25),
  },
  headerText: {
    color: '#2C362C',
    fontSize: normalizeFont(16),
    // fontWeight: '600',
    marginHorizontal: scaleWidth(25),
    marginBottom: scaleHeight(23),
    fontFamily:FONTS.RobotoBold
  },
  rows: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scaleWidth(25),
    justifyContent: 'space-between',
  },
  row2: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scaleWidth(25),
    justifyContent: 'space-between',
    marginTop: scaleHeight(32),
  },
  categoryContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: scaleWidth(60),
    width: scaleWidth(60),
  },
  categoryText: {
    textAlign: 'center',
    color: '#2C362C',
    fontSize: normalizeFont(12),
    // fontWeight: '600',
    marginTop: scaleHeight(8),
    fontFamily:FONTS.RobotoMedium
  },
});
export default styles;
