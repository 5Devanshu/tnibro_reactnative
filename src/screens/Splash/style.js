import {FixedValue} from '../../Constants/enums/numberEnum';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import {StyleSheet, Dimensions} from 'react-native';
import { COLORS } from '../../Constants/enums';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image1: {
    width: 300,
    height: 100,
    resizeMode: 'contain',
  },
  image2: {
    width: width - 60,
    height: 50,
    resizeMode: 'contain',
    aspectRatio: 7,
  },
  logosplash: {
    height: scaleHeight(FixedValue.CONSTANT_VALUE_300),
    width: scaleWidth(FixedValue.CONSTANT_VALUE_300),
  },
  ////
  version: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(50),
    height: scaleHeight(50),
  },
  infoText: {
    color: COLORS.Black,
    fontSize: normalizeFont(12),
    lineHeight: 17,
    textAlign: 'center',
    marginBottom: scaleHeight(1),
  },
});
export default styles;