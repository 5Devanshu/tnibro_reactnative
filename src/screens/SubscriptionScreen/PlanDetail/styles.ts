import {Platform, StyleSheet} from 'react-native';
import {scaleHeight, scaleWidth, normalizeFont} from '../../../Constants/enums';
import {COLORS} from '../../../Constants/enums/colorsEnum';
// const {height} = Dimensions.get('window');

const styles = StyleSheet.create({
  scrollviewDe: {
    paddingTop: Platform.OS === 'ios' ? scaleHeight(5) : scaleHeight(5),
    marginHorizontal: scaleWidth(30),
  },
  Header: {
    color: COLORS.Black,
    fontWeight: '700',
    fontSize: normalizeFont(24),
  },
  Plan_1View: {
    backgroundColor: COLORS.white,
    paddingVertical: scaleHeight(12),
    borderRadius: scaleWidth(12),
    marginTop: scaleHeight(28),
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
        shadowColor: '#000',
      },
    }),
  },

  monthView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Text_month: {
    color: '#171717',
    fontSize: normalizeFont(22),
    fontWeight: '500',
    marginLeft: scaleWidth(26),
  },
  // lineaGradient: {
  //   alignSelf: 'center',
  //   borderRadius: scaleWidth(9),
  //   marginRight: 40,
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

  txt_Firstday: {
    color: '#2B2B2B',
    fontSize: normalizeFont(12),
    fontWeight: '300',
    lineHeight: scaleHeight(17),
    marginLeft: scaleWidth(26),
  },
  yourPlan: {
    marginTop: scaleHeight(28),
    color: '#2B2B2B',
    fontSize: normalizeFont(18),
    fontWeight: '600',
    marginBottom: scaleHeight(28),
  },
  container_plan: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  tickIcon: {
    height: scaleHeight(17),
    width: scaleWidth(15),
  },
  PremiumPlan: {
    marginLeft: scaleWidth(13),
    fontSize: normalizeFont(14),
    fontWeight: '500',
    lineHeight: scaleHeight(24.734),
    color: '#2B2B2B',
  },
  billDetailContainer: {
    backgroundColor: '#D4F5D6',
    borderRadius: scaleWidth(18),
    paddingVertical: scaleHeight(18),
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: scaleWidth(25),
    paddingRight: scaleWidth(46),
    alignItems: 'center',
  },
  txtItemTotal: {
    color: '#8B8B8B',
    fontSize: normalizeFont(14),
    fontWeight: '500',
  },
  textAmount: {
    color: '#2B2B2B',
    fontSize: normalizeFont(18),
    fontWeight: '600',
  },
  dash: {
    marginVertical: scaleHeight(15),
    color: '#8B8B8B',
  },
  TextPay: {
    color: '#2B2B2B',
    fontSize: normalizeFont(14),
    fontWeight: '500',
  },
  applyCouponContaine: {
    backgroundColor: '#D4F5D6',
    borderRadius: scaleWidth(19),
    paddingVertical: scaleHeight(23),
    paddingHorizontal: scaleWidth(20),
    marginVertical: scaleHeight(27),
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
  payContainer: {
    marginBottom: scaleHeight(110),
  },
  graidentView: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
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
});
export default styles;
