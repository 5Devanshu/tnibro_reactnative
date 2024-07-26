import {Platform, StyleSheet} from 'react-native';
import {dynamicSize, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  listContainer: {
    borderWidth: 1,
    borderColor: '#B6B6B6',
    marginBottom: scaleHeight(10),
    padding: dynamicSize(28),
  },
  TxtTitle: {
    color: '#2C362C',
    fontSize: normalizeFont(16),
    fontFamily: FONTS.RobotoBold,
    letterSpacing: 1,
    flex: 1,
    marginRight: 5,
    marginBottom: 2,
  },
  TxtTitle2: {
    color: '#2C362C',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoRegular,
    letterSpacing: 1,
    flex: 1,
    marginRight: 5,
  },
  txtDate: {
    color: '#333',
    fontSize: normalizeFont(13),
    fontFamily: FONTS.RobotoRegular,
  },
  Description: {
    color: '#000',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoRegular,
    marginVertical: scaleHeight(12),
  },
  view_currentStatue: {
    backgroundColor: '#197C5D',
    borderRadius: scaleWidth(6),
    alignSelf: 'flex-start',
  },
  txtCurrentStatue: {
    color: '#fff',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoRegular,
    padding: dynamicSize(10),
  },
});
export default styles;
