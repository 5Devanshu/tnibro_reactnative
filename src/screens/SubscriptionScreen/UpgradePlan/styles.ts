import {Dimensions, Platform, StyleSheet} from 'react-native';
const {height} = Dimensions.get('window');
import {scaleHeight, scaleWidth, normalizeFont} from '../../../Constants/enums';
import {COLORS} from '../../../Constants/enums/colorsEnum';

const styles = StyleSheet.create({
  scrollviewDe: {
    marginHorizontal: scaleWidth(30),
  },
  Header_Text: {
    color: COLORS.Black,
    fontSize: normalizeFont(24),
    fontWeight: 'bold',
    marginTop: scaleHeight(5),
    marginBottom: scaleHeight(32),
  },

  graidentView: {
    alignSelf: 'center',
    borderRadius: scaleWidth(16),
    marginBottom: scaleHeight(120),
  },

  gradientStyle: {
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(72),
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '500',
    textAlign: 'center',
    fontSize: normalizeFont(16),
  },
});
export default styles;
