import {Platform, StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/enums';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';

const styles = StyleSheet.create({
  scrollviewDe: {
    paddingTop: Platform.OS === 'ios' ? scaleHeight(70) : scaleHeight(85),
    marginHorizontal: scaleWidth(10),
    flex: 1,
    marginBottom: scaleHeight(13),
  },
  Header_Text: {
    color: COLORS.Black,
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
  },
  loaderContainer: {
    height: scaleHeight(650),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default styles;
