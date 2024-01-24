import {View, Text, StyleSheet, Button, Platform} from 'react-native';
import {scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';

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
    marginTop: Platform.OS === 'ios' ? 0 : 10,
  },
  backIcon: {
    height: 30,
    width: 30,
    tintColor: '#339502',
  },
  bottomContainer: {
    marginTop: 19,
    marginBottom: Platform.OS === 'ios' ? 0 : 50,
  },
  FAQcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textanswer: {
    color: '#4D4D4D',
    fontSize: 14,
    fontWeight: '300',
    lineHeight: 20,
    letterSpacing: -0.16,
    marginTop: 10,
    textAlign: 'left',
  },
  textanswer2: {
    color: '#000',
    fontSize: 15,
    fontWeight: '900',
    // lineHeight: 12,
    letterSpacing: -0.16,
  },
  faqTxt: {
    color: '#6E6D6D',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 39,
    marginHorizontal: 28,
  },
  backbtnView: {
    paddingBottom: scaleHeight(39),
    marginHorizontal: 28,
  },
  FaqContainer: {
    marginBottom: 12,
    paddingVertical: scaleHeight(12),
    borderTopColor: '#ADADAD',
    borderBottomColor: '#ADADAD',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingLeft: scaleWidth(33),
    paddingRight: scaleWidth(45),
  },
  txtquestion: {
    color: '#323232',
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: -0.297,
    paddingRight: scaleWidth(5),
  },
  txtHelp: {
    color: '#575757',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 28,
  },

  txtDescription: {
    color: '#5D6166',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 22,
  },
});
export default styles;
