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
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  lastItem: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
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
  // container_2plan: {
  //   paddingVertical: scaleHeight(12),
  //   marginTop: scaleHeight(19),
  //   borderRadius: scaleWidth(12),
  //   marginBottom: scaleHeight(39),
  // },
  // Text12: {
  //   color: '#171717',
  //   fontSize: normalizeFont(22),
  //   fontWeight: '500',
  //   marginLeft: scaleWidth(41),
  // },
  // container2: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   marginTop: scaleHeight(12),
  // },
  // plan2_Text: {
  //   color: '#2B2B2B',
  //   fontSize: normalizeFont(12),
  //   fontWeight: '300',
  //   lineHeight: scaleHeight(17),
  //   marginLeft: scaleWidth(41),
  // },
  // plan2_Text2: {
  //   color: COLORS.Black,
  //   fontSize: normalizeFont(12),
  //   fontWeight: '500',
  //   lineHeight: scaleHeight(17),
  //   marginRight: scaleWidth(40),
  // },
  graidentView: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginTop: scaleHeight(39),
  },
  gradientStyle: {
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(72),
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
    marginTop: 40,
    padding: 2, // Padding to show gradient border
    // backgroundColor:'red'
  },
  gradientBorder: {
    borderRadius: 10,
    padding: 2, // Padding to show gradient border
  },
  innerContainer: {
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    // width: '100%',
  },
  textContainer: {
    paddingVertical: 14,
    justifyContent: 'center',
    marginLeft: 14,
  },
  textContainer2: {
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txttotalamount: {
    color: '#2D2D2D',
    fontSize: 12,
    fontFamily: FONTS.RobotoLight,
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
    fontSize: normalizeFont(15),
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
    fontSize: normalizeFont(28),
    fontFamily: FONTS.RobotoBold,
    textAlign: 'center',
  },
  centermessage: {
    color: '#2C362C',
    fontSize: normalizeFont(16),
    fontFamily: FONTS.RobotoMedium,
    textAlign: 'center',
    marginTop: 12,
  },
  lastMessage: {
    color: '#777',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoThin,
    textAlign: 'center',
    marginTop: 10,
  },
  offerView: {
    backgroundColor: '#4BD673',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  offertxt: {
    color: '#fff',
    fontSize: normalizeFont(22),
    fontFamily: FONTS.RobotoBold,
    paddingHorizontal: 5,
  },
  offertxtoff: {
    color: '#fff',
    fontSize: normalizeFont(19),
    fontFamily: FONTS.RobotoBold,
  },
});
export default styles;
