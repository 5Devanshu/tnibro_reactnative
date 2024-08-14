import {StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F2FAF2',
    borderColor: '#63BC5B',
    borderWidth: 1,
    marginHorizontal: 18,
    paddingBottom: 8,
    marginTop:scaleHeight(10)
  },
  txtheader: {
    color: '#2C362C',
    textAlign: 'center',
    fontSize: normalizeFont(16),
    marginTop: scaleHeight(8),
    fontFamily: FONTS.RobotoBold,
  },
  imagestyle: {
    height: scaleHeight(210),
    width: scaleWidth(311),
    marginTop: 8,
    alignSelf: 'center',
  },
  txt30Days: {
    color: '#2C362C',
    textAlign: 'center',
    fontSize: normalizeFont(17),
    marginTop: scaleHeight(10),
    fontFamily: FONTS.RobotoRegular,
  },
  txtNoQue: {
    color: '#2C362C',
    textAlign: 'center',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoRegular,
    marginTop: scaleHeight(5),
  },
  mainContainer:{
    borderWidth: 1,
    borderColor: '#4BD874',
    alignSelf: 'center',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 9,
  },
  totalamount: {
    color: '#2C362C',
    textAlign: 'center',
    fontSize: normalizeFont(13),
    fontFamily: FONTS.RobotoBold,
    paddingHorizontal: 10,
    textDecorationLine: 'line-through',
  },
  viewContainer: {
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  txt3499: {
    color: '#FFF',
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoBold,
  },
  linearGradient: {
    borderRadius: 20,
  },
});

export default styles;
