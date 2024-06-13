import {Dimensions, Platform, StyleSheet} from 'react-native';
const {height} = Dimensions.get('window');
import {scaleHeight, scaleWidth, normalizeFont} from '../../Constants/enums';
import {COLORS} from '../../Constants/enums/colorsEnum';

const styles = StyleSheet.create({
  // safeArea: {
  //   flex: 1,
  //   backgroundColor: '#E5FFED',
  // },
  // backgroundcolor: {
  //   backgroundColor: '#FFFFFF',
  // },
  historyicon: {
    height: scaleHeight(22),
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
    marginBottom: 12,
  },
  tickIcon: {
    height: scaleHeight(12),
    width: scaleWidth(12),
  },
  PremiumPlan: {
    marginLeft: scaleWidth(13),
    fontSize: normalizeFont(14),
    fontWeight: '500',
    lineHeight: scaleHeight(24),
    color: '#2B2B2B',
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
});
export default styles;
