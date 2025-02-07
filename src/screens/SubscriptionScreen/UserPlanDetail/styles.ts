import {StyleSheet} from 'react-native';
import {scaleHeight, scaleWidth, normalizeFont} from '../../../Constants/enums';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import FONTS from '../../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  scrollviewDe: {
    marginHorizontal: scaleWidth(18),
  },
  Header_Text: {
    color: COLORS.Black,
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoBold,
    textAlign: 'center',
    flex: 1,
  },
  historyicon: {
    height: scaleHeight(22),
    width: scaleWidth(22),
    resizeMode:'contain'
  },
  flatlistcontainer: {
    marginTop: scaleHeight(20),
    paddingBottom:20
  },
  bottomContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: scaleWidth(18),
    borderTopWidth: 0.3,
  },
  mainstyle: {
    borderRadius: scaleWidth(9),
    marginTop: scaleHeight(10),
    marginBottom: scaleHeight(8),
  },
  textStyle: {
    fontSize: normalizeFont(15),
    fontFamily: FONTS.RobotoBold,
  },
});
export default styles;
