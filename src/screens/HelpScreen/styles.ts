import {View, Text, StyleSheet, Button, Platform} from 'react-native';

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
    marginTop: Platform.OS === 'ios' ? 50 : 30,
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
    color: '#9F9F9F',
    fontSize: 12,
    fontWeight: '300',
    lineHeight: 12,
    letterSpacing: -0.16,
  },
  textanswer2: {
    color: '#000',
    fontSize: 12,
    fontWeight: '900',
    lineHeight: 12,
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
    paddingBottom: 39,
    marginHorizontal: 28,
  },
  FaqContainer: {
    marginBottom: 12,
    paddingVertical: 12,
    borderTopColor: '#ADADAD',
    borderBottomColor: '#ADADAD',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingLeft: 33,
    paddingRight: 45,
  },
  txtquestion: {
    color: '#666',
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: -0.297,
    paddingRight: 5,
  },
  txtHelp: {
    color: '#575757',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 28,
  },
  txttitle: {
    color: '#5C5C5C',
    fontSize: 24,
    fontWeight: '500',
    marginTop: 22,
  },
  txtDescription: {
    color: '#5D6166',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 22,
  },
});
export default styles;
