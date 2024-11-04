import {COLORS} from '../../../Constants/enums/colorsEnum';
import {Platform} from 'react-native';
import {StyleSheet} from 'react-native';
import {FixedValue, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#D0FFDD',
  },
  hitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIconContainer: {
    marginTop: scaleHeight(64),
    marginHorizontal: scaleWidth(32),
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    height: scaleHeight(30),
    width: scaleWidth(30),
    // tintColor: '#339502',
  },
  heardertext: {
    flex: 1,
    textAlign: 'center',
    color: '#051933',
    fontSize: normalizeFont(21),
    fontWeight: '600',
  },
  Maincontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(32),
    backgroundColor: '#FFF',
    marginBottom: scaleHeight(FixedValue.CONSTANT_VALUE_12),
    borderColor: '#ADADAD',
    borderWidth: 0.2,
  },
  ActivityIndicator: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#F4F9F5', //
    borderTopLeftRadius: scaleWidth(30),
    borderTopRightRadius: scaleWidth(30),
    marginTop: scaleHeight(30),
  },
  headerView: {
    marginHorizontal: scaleWidth(32),
    marginTop: scaleHeight(28),
  },
  txtStockDetail: {
    color: '#000',
    paddingVertical: scaleHeight(21),
    marginLeft: scaleWidth(32),
    fontSize: normalizeFont(17),
  },
  stockDetailContainer: {
    backgroundColor: '#FAFFFB',
    paddingBottom: scaleHeight(50),
  },
  noResultContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  TxtNoResult: {
    color: '#000',
    fontSize: normalizeFont(25),
    fontWeight: '500',
  },
  TxtNoResult2: {
    color: COLORS.red,
    fontSize: normalizeFont(20),
    fontWeight: '500',
  },
  SymbolName: {
    color: '#438883',
    fontSize: normalizeFont(26),
    fontWeight: '700',
    letterSpacing: -0.508,
  },
  lineaGradient: {
    alignSelf: 'flex-start',
    borderRadius: scaleWidth(6),
    marginRight: scaleWidth(40),
    marginTop: scaleHeight(10),
  },
  PerformanceContainer: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  performanceIcon: {height: scaleHeight(19), width: scaleWidth(14.68), marginLeft: scaleWidth(5)},
  TextRecent: {
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(8),
    color: COLORS.white,
    fontSize: normalizeFont(12),
    fontWeight: '700',
  },
  backtesting: {
    color: '#438883',
    fontSize: normalizeFont(18),
    fontWeight: '700',
    letterSpacing: -0.254,
    marginTop: scaleHeight(13),
  },
  calendarIcon: {width: scaleWidth(60), height: scaleHeight(60)},
  backtestingcontainer: {
    flexDirection: 'row',
    width: '90%',
    alignItems: 'center',
    marginTop: scaleHeight(6),
  },
  backtesingDes: {
    color: '#454545',
    fontSize: normalizeFont(15),
    fontWeight: '400',
    letterSpacing: -0.2,
    alignSelf: 'center',
    marginLeft: scaleWidth(14),
    width: '85%',
  },
  BuysignalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scaleHeight(12),
  },

  signalView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  signalText: {
    fontSize: normalizeFont(13),
    fontWeight: '600',
    letterSpacing: -0.191,
  },
  signalDate: {
    color: '#414141',
    fontSize: normalizeFont(13),
    fontWeight: '600',
    letterSpacing: -0.191,
  },

  txtBlackColor: {color: '#414141'},
  txtPrice: {
    fontSize: normalizeFont(16),
    fontWeight: '700',
    letterSpacing: -0.269,
  },
  LockIcon: {
    height: '100%',
    width: '100%',
  },
  HighLowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(4),
  },
  HighLowText: {color: '#414141', fontSize: normalizeFont(13), fontWeight: '300'},
  HighLowPrice: {
    color: '#3BAF88',
    fontSize: normalizeFont(16),
    fontWeight: '700',
    letterSpacing: -0.269,
    textAlign: 'right',
  },
  GainSaveText: {
    color: '#414141',
    fontSize: normalizeFont(15),
    fontWeight: '600',
    letterSpacing: -0.191,
  },
  Percentage: {
    color: '#339502',
    fontSize: normalizeFont(16),
    fontWeight: '700',
    letterSpacing: -0.269,
  },
  pctView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  Reccom_View: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  Txtrecommendation_Signal: {
    fontSize: normalizeFont(18),
    fontWeight: '800',
    fontStyle: 'italic',
  },
  txt_SignalSince: {
    color: '#666',
    fontSize: normalizeFont(15),
    fontStyle: 'italic',
  },
  recommendationDate: {
    color: '#000',
    fontSize: normalizeFont(15),
    fontStyle: 'normal',
    fontWeight: '500',
    letterSpacing: -0.16,
    borderColor: '#339502',
    borderWidth: 1,
    padding: 1,
  },

  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textValue: {
    paddingVertical: scaleHeight(6),
    color: '#000',
    fontSize: normalizeFont(14),
    textAlign: 'right',
    // alignSelf:'center',
  },
  DetailText: {
    paddingVertical: scaleHeight(6),
    color: '#666',
    fontSize: normalizeFont(14),
  },
  modalView: {
    margin: 20,
    backgroundColor: '#080516',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scaleWidth(20),
    padding: 35,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: scaleHeight(2),
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  ////
  tag: {
    backgroundColor: '#BBDCD0',
    borderRadius: scaleWidth(5),
    paddingVertical: scaleHeight(6),
    paddingHorizontal: scaleWidth(8),
    marginRight: scaleWidth(8),
    marginBottom: scaleHeight(8),
  },
  tagText: {
    fontSize: normalizeFont(10),
    color: '#555',
    fontWeight: '500',
    letterSpacing: -0.187,
    textTransform: 'uppercase',
  },
  HoldView: {
    marginTop: scaleHeight(16),
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  HoldImage: {
    resizeMode: 'contain',
    height: scaleWidth(54),
    width: scaleWidth(54),
  },
  ChartIcon: {
    width: scaleWidth(34),
    height: scaleWidth(34),
  },
  loaderContainer: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  danger: {
    color: 'black',
    textAlign: 'center',
    textTransform: 'capitalize',
    fontSize: normalizeFont(15),
  },
  txtgreyarea: {
    color: '#fff',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoMedium,
  },
  greyareaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginTop: scaleHeight(5),
  },
  greyContainer: {
    backgroundColor: 'gray',
    borderRadius: scaleWidth(8),
    padding: 8,
  },
  greyareaDesc: {
    flex: 1,
    marginLeft: scaleWidth(10),
    fontFamily: FONTS.RobotoRegular,
    color: '#000',
    fontSize: normalizeFont(14),
  },
});
export default styles;
