import {Dimensions, Platform, StyleSheet} from 'react-native';
import {scaleHeight, scaleWidth, normalizeFont, dynamicSize} from '../../../Constants/enums';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import FONTS from '../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  graidentView: {
    alignSelf: 'center',
    // borderRadius: scaleWidth(16),
    // marginTop: scaleHeight(39),
  },

  scrollviewDe: {
    marginHorizontal: scaleWidth(30),
  },
  Header_Text: {
    color: COLORS.Black,
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
    marginBottom: scaleHeight(46),
  },
  textDesc: {
    color: '#4E4E4E',
    fontSize: normalizeFont(9),
    fontWeight: '400',
    lineHeight: scaleHeight(20),
    textAlign: 'center',
    marginTop: scaleHeight(25),
  },
  textTermsCon: {
    color: '#878787',
    fontSize: normalizeFont(9),
    fontWeight: '500',
    lineHeight: scaleHeight(20),
    marginBottom: scaleHeight(120),
    alignSelf: 'center',
    marginTop: scaleHeight(14),
  },
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginBottom: scaleHeight(18),
    borderRadius: scaleWidth(12),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(22),
  },
  txtHead: {
    color: COLORS.Black,
    fontFamily: FONTS.RobotoMedium,
    fontSize: normalizeFont(12),
  },
  txtamount: {
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoBold,
    fontSize: normalizeFont(20),
  },
  transationNo: {
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoBold,
    fontSize: normalizeFont(12),
  },
  dateno: {
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoLight,
    fontSize: normalizeFont(9),
    marginTop: scaleHeight(4),
  },
  txtActive: {
    color: COLORS.PrimaryBlack,
    fontFamily: FONTS.RobotoMedium,
    fontSize: normalizeFont(10),
    marginTop: scaleHeight(4),
  },
  noDataView: {
    alignItems: 'center',
    paddingHorizontal: dynamicSize(20),
    justifyContent: 'center',
    marginBottom: scaleHeight(50),
  },
  noDataTitle: {
    fontSize: normalizeFont(20),
    color: COLORS.Black,
  },
});
export default styles;
