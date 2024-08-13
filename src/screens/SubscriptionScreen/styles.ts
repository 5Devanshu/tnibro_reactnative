import {Dimensions, Platform, StyleSheet} from 'react-native';
const {height} = Dimensions.get('window');
import {scaleHeight, scaleWidth, normalizeFont} from '../../Constants/enums';
import {COLORS} from '../../Constants/enums/colorsEnum';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  // safeArea: {
  //   flex: 1,
  //   backgroundColor: '#E5FFED',
  // },
  // backgroundcolor: {
  //   backgroundColor: '#FFFFFF',
  // },
  historyicon: {
    height: scaleWidth(22),
    width: scaleWidth(22),
  },
  txtunlock: {
    color: '#575757',
    fontSize: normalizeFont(16),
    textAlign: 'center',
    marginTop: scaleHeight(22),
    fontFamily: FONTS.RobotoRegular,
  },
  graidentView1: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginTop: scaleHeight(20),
  },
  scrollviewDe: {
    marginHorizontal: scaleWidth(30),
  },
  Header_Text: {
    color: COLORS.Black,
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  Text_TryPrem: {
    color: COLORS.Black,
    fontSize: normalizeFont(22),
    fontWeight: 'bold',
    marginBottom: scaleHeight(22),
  },
  planContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  firstItem: {
    borderTopLeftRadius: scaleWidth(15),
    borderTopRightRadius: scaleWidth(15),
  },
  lastItem: {
    borderBottomLeftRadius: scaleWidth(10),
    borderBottomRightRadius: scaleWidth(10),
  },
  tickIcon: {
    height: scaleHeight(12),
    width: scaleWidth(12),
    marginLeft: 22,
  },
  PremiumPlan: {
    marginLeft: scaleWidth(13),
    fontSize: normalizeFont(14),
    fontWeight: '500',
    lineHeight: scaleHeight(24.734),
    color: '#2B2B2B',
    paddingVertical: 10,
  },
  planeImage: {
    alignSelf: 'center',
    height: Platform.OS === 'ios' ? scaleHeight(131) : scaleHeight(142),
    width: scaleWidth(117),
    marginTop: scaleHeight(24),
    marginBottom: scaleHeight(24),
  },
  jetImage: {
    alignSelf: 'center',
    height: Platform.OS === 'ios' ? scaleHeight(131) : scaleHeight(142),
    width: scaleWidth(77.41),
    marginTop: scaleHeight(24),
    marginBottom: scaleHeight(24),
  },

  Plan_1View: {
    paddingVertical: scaleHeight(12),
    borderRadius: scaleWidth(12),
    marginTop: scaleHeight(19),
  },
  monthView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: scaleWidth(40),
  },
  Text_month: {
    color: '#171717',
    fontSize: normalizeFont(22),
    fontWeight: '500',
  },
  // lineaGradient: {
  //   alignSelf: 'center',
  //   borderRadius: scaleWidth(9),
  // },
  // lineaGradientView: {
  //   paddingHorizontal: scaleWidth(10),
  //   paddingVertical: scaleHeight(5),
  // },
  // txt_bestvalue: {
  //   color: COLORS.white,
  //   fontSize: normalizeFont(8),
  //   fontWeight: '700',
  //   textAlign: 'center',
  // },
  plan2_container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(10),
    marginHorizontal: 40,
  },
  txt_Firstday: {
    color: '#2B2B2B',
    fontSize: normalizeFont(12.15),
    fontWeight: '300',
    lineHeight: scaleHeight(20),
  },
  text_12month: {
    color: COLORS.Black,
    fontSize: normalizeFont(12.15),
    fontWeight: '500',
    lineHeight: scaleHeight(17),
  },
  applyCouponContaine: {
    backgroundColor: '#D4F5D6',
    borderRadius: scaleWidth(19),
    paddingVertical: scaleHeight(23),
    paddingHorizontal: scaleWidth(20),
    marginTop: scaleHeight(27),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  couponIcon: {
    height: scaleHeight(30),
    width: scaleWidth(30),
    marginRight: scaleWidth(19),
  },
  textApplyCoupon: {
    color: '#8B8B8B',
    fontSize: normalizeFont(16),
    fontWeight: '600',
  },
  graidentView: {
    // alignSelf: 'center',
    // borderRadius: scaleWidth(16),
    marginTop: scaleHeight(20),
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

  ////
  container: {
    marginTop: scaleHeight(27),
    padding: 2, // Padding to show gradient border
  },
  gradientBorder: {
    borderRadius: scaleWidth(10),
    padding: 2, // Padding to show gradient border
  },
  innerContainer: {
    borderRadius: scaleWidth(10),
    backgroundColor: '#fff',
    paddingVertical: scaleHeight(5),
  },
  textContainer: {
    paddingVertical: scaleHeight(14),
    justifyContent: 'center',
    marginLeft: scaleWidth(14),
  },
  textContainer2: {
    paddingVertical: scaleHeight(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  txttotalamount: {
    color: '#7F7F7F',
    fontSize: normalizeFont(26),
    fontFamily: FONTS.RobotoMedium,
    textDecorationLine: 'line-through',
  },
  totalPrice: {
    color: '#393939',
    fontSize: 18,
    fontFamily: FONTS.RobotoBold,
  },
  BestvalueView: {
    backgroundColor: '#4BD874',
    borderRadius: 10,
    padding: 5,
  },
  txtbestValue: {
    color: '#fff',
    fontSize: 10,
    fontFamily: FONTS.RobotoMedium,
  },
  text: {
    color: '#171717',
    fontSize: normalizeFont(22),
    fontFamily: FONTS.RobotoBold,
  },
  textDesc: {
    color: '#2B2B2B',
    fontSize: normalizeFont(10),
    fontFamily: FONTS.RobotoMedium,
    flex: 1,
    marginTop: 8,
  },
  separator: {
    borderWidth: 0.5,
    borderColor: '#2F8648',
    marginVertical: 5,
  },
  ///
  mainheader: {
    color: '#2C362C',
    fontSize: normalizeFont(21),
    fontFamily: FONTS.RobotoBold,
    textAlign: 'center',
  },
  centermessage: {
    color: '#2C362C',
    fontSize: normalizeFont(30),
    fontFamily: FONTS.RobotoBold,
    textAlign: 'center',
    marginTop: scaleHeight(16),
  },
  lastMessage: {
    color: '#2C362C',
    fontSize: normalizeFont(20),
    fontFamily: FONTS.RobotoRegular,
    textAlign: 'center',
    marginTop: scaleHeight(10),
  },
  offerView: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 6,
  },
  offertxt: {
    color: '#fff',
    fontSize: normalizeFont(20),
    fontFamily: FONTS.RobotoBold,
  },
  offertxtoff: {
    color: '#fff',
    fontSize: normalizeFont(16),
    fontFamily: FONTS.RobotoBold,
  },
});
export default styles;
