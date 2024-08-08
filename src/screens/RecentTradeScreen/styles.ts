import {StyleSheet, Platform} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../Constants/enums';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  flexarea: {
    ...styleBase.flex1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.SecondaryGreen,
    marginBottom: Platform.OS === 'ios' ? scaleHeight(50) : scaleHeight(10),
  },
  headerContainer: {
    marginHorizontal: scaleWidth(30),
  },
  title: {
    fontSize: normalizeFont(22),
    fontWeight: 'bold',
    marginBottom: scaleWidth(16),
    color: COLORS.Black,
    textTransform: 'capitalize',
    fontFamily: FONTS.RobotoRegular,
  },
  Currentrade: {
    color: COLORS.Black,
    fontSize: normalizeFont(16),
    fontWeight: '500',
    marginBottom: scaleWidth(16),
    textTransform: 'capitalize',
  },
 StoplossTxt: {
    color: COLORS.Black,
    fontSize: normalizeFont(14),
    fontWeight: '300',
    marginBottom: scaleWidth(10),
    fontFamily:FONTS.RobotoRegular
  },
  tradeView: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: scaleWidth(6),
    paddingHorizontal: scaleWidth(25),
    paddingVertical: scaleHeight(10),
    marginBottom: scaleHeight(10),
  },
  tradename: {
    color: COLORS.Black,
    fontSize: normalizeFont(22),
    fontWeight: 'bold',
  },
  tradeDetailcontainer: {
    backgroundColor: COLORS.white,
    borderRadius: 6,
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(10),
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  Datecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: scaleHeight(10),
  },
  flexDire: {
    flexDirection: 'row',
  },
  flexDirJustCon: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  LockIcon: {
    height: '100%',
    width: '100%',
  },
  icondetail: {
    height: scaleHeight(15),
    width: scaleWidth(15),
    marginRight: scaleWidth(10),
  },
  Profit_LossIcon: {
    height: scaleHeight(17.58),
    width: scaleWidth(17),
    marginRight: scaleWidth(10),
  },
  Datetext: {
    color: '#07090B',
    fontSize: Platform.OS === 'ios' ? normalizeFont(14) : normalizeFont(16),
    fontWeight: '300',
    marginLeft: scaleWidth(5),
  },
  Pricetext: {
    color: '#07090B',
    fontSize: Platform.OS === 'ios' ? normalizeFont(14) : normalizeFont(16),
    fontWeight: '700',
    flex: 1,
    textAlign: 'right',
  },
  AlertContainer: {
    borderLeftWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#C8C8C8',
  },
  AlertIcon: {
    marginLeft: scaleWidth(10),
    height: scaleHeight(51),
    width: scaleWidth(51),
  },
  tradeContainer: {
    color: COLORS.Black,
    fontSize: normalizeFont(16),
    fontWeight: '500',
    marginTop: scaleHeight(20),
    marginBottom: scaleHeight(14),
  },
  Redalertbox: {
    alignSelf: 'flex-start',
    backgroundColor: '#DA1D1E',
    borderRadius: 4.77,
    paddingVertical: scaleHeight(6),
    paddingHorizontal: scaleWidth(5),
  },
  boxtext: {
    color: COLORS.white,
    fontSize: normalizeFont(11),
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.44,
    textTransform: 'uppercase',
  },
  PrevTradecontainer: {
    borderWidth: 0.5,
    borderColor: '#B2B2B2',
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(30),
    marginBottom: scaleHeight(14),
  },
  profit_lossContainer: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(13),
    borderWidth: 0.5,
    borderBottomColor: COLORS.white,
  },
  txt_point: {
    color: COLORS.Black,
    fontSize: normalizeFont(16),
    fontWeight: '600',
  },
  RedContainer: {
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(13),
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
  redtextdetail: {
    color: COLORS.Black,
    fontSize: normalizeFont(16),
    fontWeight: '400',
    marginTop: scaleHeight(5),
  },
  GreenContainer: {
    backgroundColor: '#F2FFF1',
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(13),
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 5,
  },
});
export default styles;
