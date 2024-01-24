import {Dimensions, Platform, StyleSheet} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import {COLORS} from '../../Constants/enums/colorsEnum';

const styles = StyleSheet.create({
  flex: {flex: 1},
  safeArea: {
    flex: 1,
    backgroundColor: '#D0FFDD',
  },
  container: {
    marginHorizontal: scaleWidth(30),
  },
  hitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIconstyle: {
    marginTop: Platform.OS === 'ios' ? 0 : 10,
  },
  backIcon: {
    height: 30,
    width: 30,
    tintColor: '#339502',
  },
  header: {
    color: '#000000',
    fontSize: normalizeFont(24),
    fontWeight: '700',
    marginTop: scaleHeight(28),
  },
  referalImage: {
    height: Platform.OS === 'ios' ? 420 : 440,
    // width: 355,
    position: 'absolute',
    marginTop: 140,
    alignSelf: 'center',
  },
  viewContainer: {
    marginTop: 256,
    justifyContent: 'center',
    alignItems: 'center',
  },
  TextRewaed: {
    width: scaleWidth(176),
    color: '#717171',
    fontSize: normalizeFont(9),
    fontWeight: '300',
    letterSpacing: -0.18,
  },
  codeContainer: {
    backgroundColor: '#D0FFDD',
    borderWidth: 1,
    borderColor: '#339502',
    borderStyle: 'dashed',
    marginTop: 19,
    paddingVertical: scaleHeight(5),
    paddingHorizontal: scaleWidth(11),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text_referalCode: {
    color: '#5C5C5C',
    fontSize: 8,
    fontWeight: '300',
    letterSpacing: -0.171,
    textAlign: 'center',
    lineHeight: 11,
  },
  referalCode: {
    color: '#5E5E5E',
    fontSize: 18,
    fontWeight: '800',
    // lineHeight: 22,
    letterSpacing: -0.36,
  },
  TouchableShareCode: {
    alignItems: 'center',
    borderLeftColor: '#FFFFFF',
    borderLeftWidth: 3,
    height: 29,
    justifyContent: 'center',
    marginLeft: 14,
  },
  textShare: {
    textAlign: 'center',
    paddingLeft: scaleWidth(14),
    color: '#5E5E5E',
    fontSize: 6,
    fontWeight: '400',
    letterSpacing: -0.136,
  },
  textCode: {
    textAlign: 'center',
    paddingLeft: scaleWidth(14),
    color: '#5E5E5E',
    fontSize: 6,
    fontWeight: '400',
    letterSpacing: -0.136,
  },
  textShareyoucode: {
    marginTop: 28,
    color: '#5B5B5B',
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 13,
    letterSpacing: -0.194,
  },
  socialmediaContainer: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
  },

  telegramContainer: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // backgroundColor: '#13A6DD',
    // borderRadius: 48,
    // paddingVertical: scaleHeight(6),
    // paddingHorizontal: scaleWidth(6),
    // height:34,
    // width:23
  },
  socialmediaIcon: {
    height: scaleWidth(35),
    width: scaleWidth(35),
    marginRight: 6,
  },
  textstyle: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '500',
    lineHeight: 11.295,
    letterSpacing: -0.161,
  },
  bottomContainer: {
    marginTop: 50,
    marginBottom: Platform.OS === 'ios' ? 0 : 50,
  },
  bottomcontent: {
    paddingTop: scaleHeight(18),
    paddingBottom: scaleHeight(22),
    paddingHorizontal: scaleWidth(20),
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    marginHorizontal: 56,
  },
  FAQcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textquestion: {
    fontWeight: '400',
    fontSize: 11,
    color: '#717171',
    letterSpacing: -0.222,
    fontStyle: 'italic',
    marginBottom: 5,
  },
  textanswer: {
    color: '#9F9F9F',
    fontSize: 8,
    fontWeight: '300',
    lineHeight: 12,
    letterSpacing: -0.16,
    marginBottom: 22,
  },
});
export default styles;
