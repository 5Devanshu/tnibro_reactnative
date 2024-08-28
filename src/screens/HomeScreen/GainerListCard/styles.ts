import {StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  container: {
    marginTop: scaleHeight(15),
  },
  inrows: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
  },
  headerText: {
    color: '#1D1D21',
    fontSize: normalizeFont(16),
    // fontWeight: '600',
    fontFamily: FONTS.RobotoBold,
  },
  txtSeeall: {
    color: '#C2C2C2',
    fontSize: normalizeFont(13),
    fontWeight: '600',
  },
  docsScrollView: {
    marginLeft: scaleWidth(10),
  },
  scrollView: {
    paddingVertical: scaleHeight(18),
    backgroundColor: COLORS.PrimaryWhite,
  },
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginHorizontal: scaleWidth(8),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(12),
    borderWidth: 1,
    borderColor: '#C6C6C6',
    borderRadius: scaleWidth(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  inrow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageContainer: {
    height: scaleWidth(26),
    width: scaleWidth(26),
    backgroundColor: 'gray',
    borderRadius: scaleWidth(50),
  },
  headerTxt: {
    color: '#2C362C',
    fontSize: normalizeFont(14),
    fontWeight: '600',
  },
  starStyle:{
    height: scaleHeight(18),
    width: scaleWidth(18),
    marginLeft: scaleWidth(5),
  },
  graphIcon: {
    height: scaleHeight(24),
    width: scaleWidth(50),
    marginLeft: scaleWidth(15),
  },
  inrow2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(32),
  },
  txtPrice: {
    color: '#2C362C',
    fontSize: normalizeFont(13),
    fontWeight: '700',
  },
  txtPercentage: {
    color: COLORS.PrimaryGreen,
    fontSize: normalizeFont(14),
    fontWeight: '400',
  },
});

export default styles;
