import {StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';

const styles = StyleSheet.create({
  inrow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  marginTop: {
    paddingVertical: scaleHeight(12),
    backgroundColor: COLORS.PrimaryWhite,
  },
  docsScrollView: {
    flexDirection: 'row',
    marginLeft: scaleWidth(10),
  },
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginHorizontal: scaleWidth(6),
    paddingVertical: scaleHeight(6),
    paddingHorizontal: scaleWidth(14),
    borderWidth: 1,
    borderRadius: scaleWidth(4),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },

  indexName: {},
  indexValue: {},
});

export default styles;
