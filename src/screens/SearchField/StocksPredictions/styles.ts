import {Platform, StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';

const styles = StyleSheet.create({
  backcontainer: {
    justifyContent: 'center',
    marginTop: Platform.OS === 'ios' ? scaleHeight(70) : scaleHeight(85),
    marginHorizontal: scaleWidth(30),
  },
  textRecent: {
    color: COLORS.Black,
    fontSize: normalizeFont(20),
    fontWeight: '600',
  },
  description: {
    color: '#5D6166',
    fontSize: normalizeFont(15),
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: scaleHeight(5),
  },
  container3: {
    backgroundColor: '#E5FFED',
    marginLeft: scaleWidth(10),
    marginTop: scaleHeight(15),
    marginBottom: Platform.OS === 'ios' ? scaleHeight(20) : scaleHeight(20),
    flex: 1,
  },
  head: {
    height: scaleHeight(50),
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#D9D9D9',
    backgroundColor: '#F0F0F0',
  },
  headText: {
    color: '#051933',
    fontSize: normalizeFont(15),
    fontWeight: '600',
    textAlign: 'center',
  },
  rowbox: {
    flexDirection: 'row',
  },
  cell: {
    justifyContent: 'center',
    borderColor: '#D9D9D9',
    paddingVertical: scaleHeight(21),
  },
  text: {
    fontSize: normalizeFont(14),
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
    color: '#07090B',
  },
  textDate: {
    textAlign: 'center',
    color: '#37383A',
    fontSize: normalizeFont(11),
    fontWeight: '400',
    letterSpacing: -0.239,
  },
  loaderContainer: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIcon: {
    width: scaleWidth(50),
    height: scaleHeight(50),
    tintColor: '#000000',
  },
  noDataLabel: {
    color: 'black',
    fontFamily: 'Montreal-Light',
    fontSize: normalizeFont(26),
    textAlign: 'center',
    marginHorizontal: scaleWidth(20),
  },
});
export default styles;
