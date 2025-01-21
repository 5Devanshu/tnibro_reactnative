import {View, Text, StyleSheet, Button, Platform} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    backgroundColor: '#E5FFED',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  hitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIconstyle: {
    marginTop: Platform.OS === 'ios' ? 0 : scaleHeight(10),
  },
  backIcon: {
    height: scaleHeight(30),
    width: scaleWidth(30),
    // tintColor: '#339502',
  },
  bottomContainer: {
    marginTop: scaleHeight(19),
    // marginBottom: Platform.OS === 'ios' ? 0 : 50,
  },
  FAQcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textanswer: {
    color: '#4D4D4D',
    fontSize: normalizeFont(14),
    fontWeight: '300',
    lineHeight: scaleHeight(20),
    letterSpacing: -0.16,
    marginTop: scaleHeight(10),
    textAlign: 'left',
  },
  textanswer2: {
    color: '#000',
    fontSize: normalizeFont(15),
    fontWeight: '900',
    // lineHeight: 12,
    letterSpacing: -0.16,
  },
  faqTxt: {
    color: '#6E6D6D',
    fontSize: normalizeFont(18),
    fontWeight: '700',
    marginTop: scaleHeight(39),
    marginHorizontal: scaleWidth(28),
  },
  backbtnView: {
    paddingBottom: scaleHeight(39),
    marginHorizontal: scaleWidth(28),
  },
  FaqContainer: {
    marginBottom: scaleHeight(12),
    paddingVertical: scaleHeight(12),
    borderTopColor: '#ADADAD',
    borderBottomColor: '#ADADAD',
    borderTopWidth: scaleHeight(1),
    borderBottomWidth: 1,
    paddingLeft: scaleWidth(33),
    paddingRight: scaleWidth(45),
  },
  txtquestion: {
    color: '#323232',
    fontSize: normalizeFont(14),
    fontWeight: '400',
    letterSpacing: -0.297,
    paddingRight: scaleWidth(5),
  },
  txtHelp: {
    color: '#575757',
    fontSize: normalizeFont(24),
    fontWeight: '700',
    marginTop: scaleHeight(28),
  },

  txtDescription: {
    color: '#5D6166',
    fontSize: normalizeFont(14),
    fontWeight: '400',
    marginTop: scaleHeight(22),
  },
  DisclaimerView: {
    marginHorizontal: scaleWidth(30),
    marginBottom: Platform.OS === 'ios' ? scaleHeight(20) : scaleHeight(50),
  },
  disclaimerText: {
    fontWeight: 'bold',
    fontSize: normalizeFont(18),
    color: '#6E6D6D',
  },
  DisclaimerDes: {
    letterSpacing: 0.5,
    color: COLORS.Black,
    marginTop: scaleHeight(8),
    fontSize: normalizeFont(14),
    textAlign: 'auto',
  },
  Termandcondition: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scaleHeight(10),
    marginHorizontal: scaleWidth(10),
  },
});
export default styles;
