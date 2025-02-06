import {Platform, StyleSheet} from 'react-native';
import {scaleHeight, scaleWidth, normalizeFont} from '../../../Constants/enums/Dimensions';
import { COLORS } from '../../../Constants/enums';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E5FFED',
  },
  backgroundcolor: {
    backgroundColor: COLORS.PrimaryBackGround,
    flex: 1,
  },
  container: {
    paddingHorizontal: scaleWidth(20),
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginBottom: 10,
  },
  backIcon: {
    height: scaleHeight(42),
    width: scaleWidth(42),
    resizeMode:'contain'
  },
  searchBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D6D6D6',
    borderRadius: scaleWidth(30),
    ...Platform.select({
      ios: {},
      android: {
        height: scaleHeight(45),
      },
    }),
  },
  searchIcon: {
    height: scaleHeight(24),
    width: scaleWidth(24),
    marginLeft:15,
    resizeMode:'contain'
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
    backgroundColor: '#228B22',
    marginLeft:10,
    display: 'flex',
    borderRadius: 22,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(12),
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
