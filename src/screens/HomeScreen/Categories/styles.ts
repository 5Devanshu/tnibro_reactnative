import {StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.PrimaryWhite,
    paddingVertical: scaleWidth(17),
    paddingHorizontal: scaleWidth(12),
    marginHorizontal: scaleWidth(20),
    borderBottomLeftRadius: scaleWidth(17),
    borderBottomRightRadius: scaleWidth(17),
    marginTop: scaleHeight(24),
  },
  headerText: {
    color: '#2C362C',
    fontSize: normalizeFont(16),
    marginHorizontal: scaleWidth(25),
    marginBottom: scaleHeight(15),
    fontFamily: FONTS.RobotoBold,
  },
  rows: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: scaleHeight(15),
    paddingBottom: 10,
  },
  detailContainer: {
    overflow: 'hidden', // Ensures content doesn't spill over during animation
  },
  categoryContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: scaleWidth(43),
    width: scaleWidth(43),
  },
  categoryText: {
    textAlign: 'center',
    color: '#2C362C',
    fontSize: normalizeFont(12),
    marginTop: scaleHeight(8),
    fontFamily: FONTS.RobotoMedium,
  },
  categoryText2: {
    textAlign: 'center',
    color: '#2C362C',
    fontSize: normalizeFont(11),
    fontFamily: FONTS.RobotoMedium,
  },
});
export default styles;
