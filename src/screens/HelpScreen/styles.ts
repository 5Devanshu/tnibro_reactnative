import {View, Text, StyleSheet, Button, Platform} from 'react-native';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    // backgroundColor: 'red',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  hitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIconstyle: {
    // marginTop: Platform.OS === 'ios' ? 0 : 30,
    marginTop: Platform.OS === 'ios' ? 50 : 30,
    // marginHorizontal: 32,
  },
  backIcon: {
    height: 30,
    width: 30,
    tintColor: '#339502',
  },
  // container: {
  //   flex: 1,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  // text: {
  //   fontSize: 20,
  //   fontWeight: 'bold',
  // },
});
export default styles;
