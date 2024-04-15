import {StyleSheet, Platform} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../../Constants/enums';

const styles = StyleSheet.create({
  flexarea: {
    ...styleBase.flex1,
  },
  scrollviewDe: {
    paddingTop: Platform.OS === 'ios' ? scaleHeight(70) : scaleHeight(85),
    flex: 1,
    marginBottom: scaleHeight(13),
  },
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? scaleHeight(70) : scaleHeight(85),

    backgroundColor: COLORS.SecondaryGreen,
    marginBottom: scaleHeight(60),
    marginHorizontal: scaleWidth(30),
  },
  disclamerView: {
    backgroundColor: COLORS.white,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disclamer: {
    color: COLORS.Black,
    marginBottom: Platform.OS === 'ios' ? scaleHeight(50) : scaleHeight(30),
    margin: scaleHeight(10),
    fontSize: normalizeFont(14),
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  headerContainer: {
    // marginHorizontal: scaleWidth(30),
  },
  title: {
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
    marginBottom: scaleWidth(16),
    color: COLORS.Black,
  },
  shadowContainer: {
    backgroundColor: 'white',
    borderRadius: 11,
    marginBottom: scaleHeight(42),
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  mainContainer: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    marginHorizontal: 25,
    paddingVertical: scaleHeight(20),
  },
  SymbolName: {
    color: COLORS.Black,
    fontSize: normalizeFont(20),
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  // cmp: {
  //   color: '#393F44',
  //   fontSize: normalizeFont(20),
  //   fontWeight: '500',
  // },
  intraView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  Intradaycontainer: {
    backgroundColor: '#3AB57C',
    width: '50%',
    alignItems: 'center',
    paddingVertical: scaleHeight(12),
    borderBottomLeftRadius: 11,
  },
  TextIntraday: {
    color: COLORS.white,
    fontSize: normalizeFont(18),
    fontWeight: '900',
  },
  timeframeText: {
    color: COLORS.Black,
    fontSize: normalizeFont(14),
    fontWeight: '700',
    backgroundColor: COLORS.white,
    paddingVertical: scaleHeight(9),
    paddingHorizontal: scaleWidth(15),
    marginTop: 3,
  },
  swingContainer: {
    backgroundColor: '#4B9375',
    width: '50%',
    alignItems: 'center',
    paddingVertical: scaleHeight(12),
    borderBottomRightRadius: 11,
  },
});
export default styles;
