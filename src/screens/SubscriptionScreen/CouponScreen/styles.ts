import {Dimensions, Platform, StyleSheet} from 'react-native';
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
  container: {
    // flex: 1,
    backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
    flexDirection: 'row',
    ///
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: scaleWidth(8),
    // marginTop: Platform.OS === 'ios' ? 22 : 26,
    paddingVertical: Platform.OS === 'ios' ? scaleHeight(10) : scaleHeight(0),
    borderWidth: 1,
    borderColor: '#E5E6ED',
    marginBottom: scaleHeight(44),
  },
  input: {
    height: 40,
    paddingHorizontal: 10,
    // backgroundColor: 'red',
    flex: 1,
    color: 'black',
    fontSize: normalizeFont(16),
  },
});
export default styles;
