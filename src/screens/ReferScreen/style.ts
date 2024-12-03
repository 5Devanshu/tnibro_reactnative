import {Dimensions, Platform, StyleSheet} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import {COLORS} from '../../Constants/enums/colorsEnum';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  header: {
    alignSelf: 'center',
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(20),
    fontFamily: FONTS.RobotoBold,
    paddingVertical: scaleHeight(20),
  },
  referalImage: {
    height: scaleHeight(184),
    width: scaleWidth(357),
    alignSelf: 'center',
  },
  textShare: {
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(23),
    fontFamily: FONTS.RobotoBold,
    alignSelf: 'center',
    marginTop: scaleHeight(30),
  },
  textdesc: {
    color: COLORS.BorderColor,
    fontSize: normalizeFont(16),
    fontFamily: FONTS.RobotoRegular,
    textAlign: 'center',
    marginTop: scaleHeight(12),
    marginHorizontal: scaleWidth(20),
  },
  borderline: {
    height: scaleHeight(20),
    width: scaleWidth(1),
    backgroundColor: '#15294B',
  },
  codeContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginHorizontal: scaleWidth(20),
    borderRadius: 30,
    paddingVertical: scaleHeight(15),
    paddingHorizontal: scaleWidth(30),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(30),
  },
  invitefrndcontainer: {
    backgroundColor: '#228B22',
    paddingVertical: scaleHeight(16),
    paddingHorizontal: scaleWidth(90),
    borderRadius: scaleWidth(26),
    marginHorizontal: scaleWidth(26),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scaleHeight(20),
    alignSelf: 'center',
  },
  referalCode: {
    color: COLORS.borderGray,
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoRegular,
  },
  textShareyoucode: {
    color: COLORS.PrimaryWhite,
    fontSize: normalizeFont(17),
    fontFamily: FONTS.RobotoMedium,
  },
  socialmediaContainer: {
    flexDirection: 'row',
    marginTop: scaleHeight(16),
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(30),
  },

  telegramContainer: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // backgroundColor: '#13A6DD',
    // borderRadius: 48,
    // paddingVertical: scaleHeight(6),
    // paddingHorizontal: scaleWidth(6),
    // height:34,
    // width:23
  },
  socialmediaIcon: {
    height: scaleWidth(35),
    width: scaleWidth(35),
    marginRight: scaleWidth(6),
  },
  Countcontainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginTop: scaleHeight(30),
    borderWidth: 1,
    borderColor: '#DBDBDB',
    borderRadius: scaleWidth(12),
    marginBottom: scaleHeight(50),
    marginHorizontal: scaleWidth(30),
  },
  ReferCount: {
    marginTop: scaleHeight(29),
    marginLeft: scaleWidth(15),
  },
  countNumber: {
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(20),
    marginTop: scaleHeight(5),
    marginBottom: scaleHeight(10),
    fontFamily: FONTS.RobotoBold,
  },
  txtCount: {
    color: '#8F8F8F',
    fontSize: normalizeFont(12.18),
    fontWeight: '600',
  },
  referImage: {
    height: scaleHeight(160),
    width: scaleWidth(230),
    top: 0,
    right: scaleWidth(50),
  },
});
export default styles;
