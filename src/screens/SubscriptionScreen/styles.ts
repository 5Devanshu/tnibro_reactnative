import {Dimensions, Platform, StyleSheet} from 'react-native';
import {scaleHeight, scaleWidth, normalizeFont} from '../../Constants/enums';
import {COLORS} from '../../Constants/enums/colorsEnum';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  historyicon: {
    height: scaleWidth(22),
    width: scaleWidth(22),
  },

  scrollviewDe: {
    marginHorizontal: scaleWidth(20),
  },
  backIcon: {
    height: scaleHeight(42),
    width: scaleWidth(42),
  },
  Header_Text: {
    color: COLORS.Black,
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  couponContainer: {
    backgroundColor: '#fff',
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(14),
    paddingHorizontal: scaleWidth(23),
    marginTop: scaleHeight(18),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: scaleWidth(1),
    borderColor: '#BFBFBF',
  },
  couponIcon: {
    height: scaleHeight(30),
    width: scaleWidth(30),
    marginRight: scaleWidth(19),
  },
  textApplyCoupon: {
    color: '#777',
    fontSize: normalizeFont(16),
    fontFamily: FONTS.RobotoRegular,
  },
  textRemove: {
    fontSize: normalizeFont(12),
    color: COLORS.gray,
    fontFamily: FONTS.RobotoRegular,
  },
  graidentView: {
    marginTop: scaleHeight(10),
    marginBottom: 10,
  },
  gradientStyle: {
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(80),
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '500',
    textAlign: 'center',
    fontSize: normalizeFont(16),
    fontFamily: FONTS.RobotoMedium,
  },
  bottominnercontainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.2,
    alignSelf: 'center',
    borderRadius: scaleWidth(4),
    padding: 5,
    marginTop: scaleHeight(10),
  },
  bottomContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: scaleWidth(20),
    borderTopWidth: 0.3,
    paddingBottom: scaleHeight(10),
  },
  iconTick: {
    height: scaleHeight(22),
    width: scaleWidth(22),
    resizeMode:'contain'
  },
});
export default styles;
