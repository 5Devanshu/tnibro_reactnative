import {StyleSheet} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import {Platform} from 'react-native';

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: '#E5FFED',
  },
  container: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    borderRadius: 16,
    height: '85%',
  },
  mainView: {
    marginHorizontal: 37,
    flex: 1,
  },
  symbolName: {
    color: '#333333',
    marginLeft: 15,
    fontSize: normalizeFont(14),
  },
  input: {
    flex: 1,
    color: 'black',
  },
  hitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backButton: {
    height: 30,
    width: 30,
    tintColor: '#339502',
  },
  backButtonContainer: {
    marginTop: Platform.OS === 'ios' ? 0 : 30,
    alignSelf: 'flex-start',
  },
  searchIcon: {
    height: 15,

    width: 15,
    marginRight: 16,
    tintColor: '#6D7985',
  },
  ActivityIndicatorView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  FlatlistStyle: {
    marginTop: 21,
    marginBottom: 30,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: scaleWidth(8),
    marginTop: Platform.OS === 'ios' ? 22 : 26,
    paddingVertical: Platform.OS === 'ios' ? scaleHeight(12) : scaleHeight(0),
    borderWidth: 1,
    borderColor: '#E5E6ED',
  },
  touchableView: {
    marginVertical: 2,
    padding: 15,
  },
  noResultView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
});
export default styles;
