import {Dimensions, Platform, StyleSheet} from 'react-native';
const {height} = Dimensions.get('window');
import {scaleHeight, scaleWidth, normalizeFont} from '../../../Constants/enums/Dimensions';
import {COLORS} from '../../../Constants/enums/colorsEnum';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E5FFED',
  },
  backgroundcolor: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  container: {
    paddingHorizontal: scaleWidth(30),
    backgroundColor: '#E5FFED',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginBottom: 20,
  },
  backIcon: {
    height: scaleHeight(42),
    width: scaleWidth(42),
    // tintColor: '#339502',
  },
  searchBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    marginHorizontal: scaleWidth(25),
    paddingHorizontal: scaleWidth(8),
    padding: Platform.OS === 'ios' ? scaleHeight(10) : scaleHeight(0),
    borderWidth: 1,
    borderColor: '#D6D6D6',
    borderRadius: scaleWidth(30),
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
    fontSize: normalizeFont(10),
    color: '#878787',
    fontWeight: '400',
  },
  header: {
    color: '#333333',
    fontWeight: '700',
    fontSize: 22,
    marginTop: 31,
  },
  description: {
    color: '#7D7D7D',
    fontWeight: '400',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 5,
  },
  symContainer: {
    alignItems: 'flex-start',
    marginBottom: scaleHeight(26),
    marginTop: scaleHeight(15),
  },
  symButton: {
    backgroundColor: '#0079FE',
    display: 'flex',
    borderRadius: 22,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: scaleWidth(22),
    paddingVertical: scaleHeight(14),
  },
  symbolText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  plusIcon: {
    height: 13.53,
    width: 13.53,
    marginLeft: 8,
  },
  tableContainer: {
    borderWidth: 1,
    borderColor: '#f5f5f5',
    backgroundColor: '#f5f5f5',
    elevation: 5,
    flex: 1,
  },
  loaderContainer: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textError: {
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  nodataContainer: {
    width: '100%',
    alignItems: 'center',
  },
  imageNodata: {
    width: 50,
    height: 50,
    tintColor: '#CCCCCC',
  },
  textNoData: {
    color: '#CCCCCC',
    fontFamily: 'Montreal-Light',
    fontSize: 16,
  },
});
export default styles;
