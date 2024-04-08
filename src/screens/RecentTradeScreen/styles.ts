import {StyleSheet, Platform} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../Constants/enums';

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
    backgroundColor: COLORS.SecondaryGreen,
    marginBottom: scaleHeight(60),
    paddingTop: Platform.OS === 'ios' ? scaleHeight(70) : scaleHeight(85),
  },
  headerContainer: {marginHorizontal: scaleWidth(30)},
  title: {
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
    marginBottom: scaleWidth(16),
    color: COLORS.Black,
  },
  tradeView: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: scaleWidth(6),
    paddingHorizontal: scaleWidth(25),
    paddingVertical: scaleHeight(10),
    marginBottom: scaleHeight(22),
  },
  tradename: {
    color: COLORS.Black,
    fontSize: normalizeFont(26),
    fontWeight: 'bold',
  },
  tradeDetailcontainer: {
    backgroundColor: COLORS.white,
    borderRadius: 6,
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(10),
  },
  containerdivide: {
    width: '50%',
  },
  Datecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icondetail: {
    height: scaleHeight(15),
    width: scaleWidth(15),
    marginRight: scaleWidth(10),
  },
  Datetext: {
    color: '#07090B',
    fontSize: normalizeFont(14),
    fontWeight: '300',
  },
  buycontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: scaleHeight(15),
  },
  traceContainer: {
    color: COLORS.Black,
    fontSize: normalizeFont(16),
    fontWeight: '500',
    marginTop: scaleHeight(32),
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
    borderColor: '#339502',
    borderWidth: 0.5,
    borderBottomColor: COLORS.white,
  },
  txt_point: {
    color: COLORS.Black,
    fontSize: normalizeFont(16),
    fontWeight: '600',
  },
  RedContainer: {
    backgroundColor: '#FAF0F0',
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(13),
    flexDirection: 'row',
  },
  redtextdetail: {
    color: COLORS.Black,
    fontSize: normalizeFont(17),
    fontWeight: '400',
    marginLeft: scaleWidth(16),
    flex: 1,
  },
  GreenContainer: {
    backgroundColor: '#F2FFF1',
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(13),
    flexDirection: 'row',
  },
  ActivityIndicator: {
    marginTop: scaleHeight(26),
    alignSelf: 'center',
    justifyContent: 'center',
    flex: 1,
  },
});
export default styles;
