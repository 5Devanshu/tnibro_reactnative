import {View, Text, StyleSheet, Button, Platform} from 'react-native';

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
  },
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
  backbtnView: {
    paddingBottom: 39,
    marginHorizontal: 32,
  },
  txtHelp: {
    color: '#000',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 28,
  },
  txttitle: {
    color: '#5D6166',
    fontSize: 14,
    fontWeight: '400',
    marginTop: 16,
  },
  ////
  container: {
    // flex: 1,
    // justifyContent: 'center',
    // padding: 20,
  },
  selectAllText: {
    fontSize: 18,
    marginBottom: 10,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 21,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: '#EEE',
    marginLeft: 13,
  },
  checked: {
    // backgroundColor: '#000',
  },
  checkmark: {
    color: '#339502',
  },
  labelContainer: { 
    flex: 1,
  },
  label: {
    fontSize: 10.754,
    color: '#5D6166',
    fontWeight: '400',
  },
  input1: {
    color: '#8B9199',
    fontSize: 16,
    fontWeight: '400',
    marginRight: 5,
    alignSelf:'center' 
  },
  input: {
    color: '#000',
    fontSize: 16,
    fontWeight: '400',
  },
  LoginBtn: {
    backgroundColor: '#339502',
    borderRadius: 16,
    alignSelf: 'center',
    marginTop: 38,
    paddingVertical: 20,
    paddingHorizontal: 78,
  },
  loginBtnLbl: {
    textAlign: 'center',
    fontSize: 16,
    color: '#fff',
  },
});
export default styles;
