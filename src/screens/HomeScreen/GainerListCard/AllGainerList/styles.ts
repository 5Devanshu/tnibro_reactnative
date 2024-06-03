import {Platform, StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../../Constants/enums';
import FONTS from '../../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  Container: {
    marginTop: Platform.OS === 'android' ? scaleHeight(10) : 0,
  },
  header: {
    marginTop: scaleHeight(2),
    marginBottom: scaleHeight(20),
    marginLeft: scaleWidth(25),
    color: '#2C362C',
    fontSize: normalizeFont(17),
    fontFamily: FONTS.RobotoBold,
  },

  searchBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scaleWidth(25),
    paddingHorizontal: scaleWidth(8),
    marginTop: scaleHeight(20),
    marginBottom: scaleHeight(20),
    padding: Platform.OS === 'ios' ? scaleHeight(12) : scaleHeight(0),
    borderWidth: 1,
    borderColor: '#D6D6D6',
    borderRadius: 30,
    ...Platform.select({
      ios: {},
      android: {
        height: scaleHeight(44),
      },
    }),
  },
  searchIcon: {
    height: scaleHeight(15),
    width: scaleWidth(15),
    marginRight: 10,
    tintColor: '#878787',
  },
  searchInput: {
    flex: 1,
    fontSize: normalizeFont(12),
    color: '#878787',
    fontWeight: '400',
  },
});

export default styles;
