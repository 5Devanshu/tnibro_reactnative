import {StyleSheet} from 'react-native';
const borderColor = '#C1C0B9';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    elevation: 10,
  },
  cell: {
    height: '100%',
    justifyContent: 'center',
  },
  tableContainer: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    borderRadius: 10,
  },
  sortIcon: {
    width: 10,
    height: 20,
    marginHorizontal: 5,
  },
  paginationNavIcon: {
    width: 20,
    height: 20,
    tintColor: 'blue',
  },
  leftCol: {
    width: 150,
  },
  rightCol: {
    flex: 1,
    backgroundColor: 'white',
  },
  blankCell: {
    height: 66,  ///// symbol height
    // height: 57,
    backgroundColor: '#CCCCCC',
    borderBottomColor: borderColor,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderTopLeftRadius: 10,
  },
  tableStyle: {
    borderWidth: 1,
    borderColor,
  },
  slidingTable: {borderWidth: 1, borderColor},
  head: {height: 60, textAlign: 'center', fontWeight: '400'},
  wrapper: {flexDirection: 'row'},
  title: {flex: 1, backgroundColor: '#f6f8fa'},
  row: {height: 90, flexDirection: 'row'},
  text: {
    textAlign: 'center',
    color: '#000',
    fontSize: 15, //10
    fontFamily: 'Montreal-Light',
  },
  dataWrapper: {marginTop: -1},
  mainScroll: {
    flex: 1,
    backgroundColor: 'white',
    borderRightWidth: 1,
    borderColor: 'silver',
  },
  tableHeader: {
    height: 75,
    justifyContent: 'center',
    //flexDirection: 'row',
    alignItems: 'center',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  paginationSet: {
    flexDirection: 'row',
  },
  paginationItemBox: {
    height: 30,
    width: 30,
    borderColor: 'gray',
    borderWidth: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerTextStyle: {
    color: 'white',
  },
  alertIcon: {
    width: 20,
    height: 20,
  },
  ArrowIcon: {
    width: 10,
    height: 10,
    marginHorizontal: 5,
  },
  rightIcon: {
    width: 50,
    height: 50,
    tintColor: '#CCCCCC',
  },
  noDataLabel: {
    color: '#CCCCCC',
    fontFamily: 'Montreal-Light',
    fontSize: 16,
  },
  ItemContainer: {
    height: 50,
    padding: 15,
  },
  searchInputs: {
    width: '90%',
    height: 40,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'gray',
    alignSelf: 'center',
    marginTop: 20,
    paddingLeft: 15,
    color: 'black',
    fontSize: 15,
  },
});
export default styles;
