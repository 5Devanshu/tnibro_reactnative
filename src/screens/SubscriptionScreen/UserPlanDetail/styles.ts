import {Dimensions, Platform, StyleSheet} from 'react-native';
const {height} = Dimensions.get('window');
import {scaleHeight, scaleWidth, normalizeFont} from '../../../Constants/enums';
import {COLORS} from '../../../Constants/enums/colorsEnum';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E5FFED',
  },
  backgroundcolor: {
    backgroundColor: '#FFFFFF',
  },
  scrollviewDe: {
    marginHorizontal: scaleWidth(30),
  },
  Header_Text: {
    color: COLORS.Black,
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
    // marginTop: scaleHeight(5),
    // paddingTop: 30,
  },
  historyicon: {
    height: scaleHeight(22),
    width: scaleWidth(22),
  },
  Text_TryPrem: {
    marginTop: scaleHeight(28),
    color: '#2B2B2B',
    fontSize: normalizeFont(18),
    fontWeight: '600',
    marginBottom: scaleHeight(28),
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
    backgroundColor: COLORS.white,
    paddingVertical: scaleHeight(12),
    borderRadius: scaleWidth(12),
    elevation: 20,
    shadowColor: 'red',
    marginTop: scaleHeight(32),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 2,
        shadowOffset: {
          height: 4,
          width: -2,
        },
      },
      android: {
        elevation: 20,
        shadowColor: 'red',
      },
    }),
    alignSelf: 'flex-start',
    paddingHorizontal: scaleWidth(20),
  },

  monthView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Text_month: {
    color: '#000',
    fontSize: normalizeFont(22),
    fontWeight: '500',
  },
  txt_Firstday: {
    color: '#2B2B2B',
    fontSize: normalizeFont(12),
    fontWeight: '300',
    lineHeight: scaleHeight(17),
    textAlign: 'center',
  },
  lineaGradient: {
    alignSelf: 'center',
    borderRadius: scaleWidth(9),
    // marginRight: scaleWidth(40),
  },
  lineaGradientView: {
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(5),
  },
  txt_bestvalue: {
    color: COLORS.white,
    fontSize: normalizeFont(8),
    fontWeight: '700',
    textAlign: 'center',
  },
  plan2_container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(12),
    // backgroundColor:'red',
    marginHorizontal: 35,
  },

  text_12month: {
    color: COLORS.Black,
    fontSize: normalizeFont(12),
    fontWeight: '500',
    lineHeight: scaleHeight(17),
    // marginRight: scaleWidth(40),
  },
  container_2plan: {
    // backgroundColor: '#D0FFDD',
    paddingVertical: scaleHeight(12),
    marginTop: scaleHeight(19),
    borderRadius: scaleWidth(12),
    marginBottom: scaleHeight(39),
  },
  Text12: {
    color: '#171717',
    fontSize: normalizeFont(22),
    fontWeight: '500',
    marginLeft: scaleWidth(41),
  },
  container2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(12),
  },
  plan2_Text: {
    color: '#2B2B2B',
    fontSize: normalizeFont(12),
    fontWeight: '300',
    lineHeight: scaleHeight(17),
    marginLeft: scaleWidth(41),
  },
  plan2_Text2: {
    color: COLORS.Black,
    fontSize: normalizeFont(12),
    fontWeight: '500',
    lineHeight: scaleHeight(17),
    marginRight: scaleWidth(40),
  },
  graidentView: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginTop: scaleHeight(39),
  },
  graidentView1: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginTop: scaleHeight(20),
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
