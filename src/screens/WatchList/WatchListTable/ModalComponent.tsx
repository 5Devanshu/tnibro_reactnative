import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getWatchlistTable,
  symboleAddedWatchList,
  deleteSymbol,
} from '../../../apis/Onboarding/watchlistSlice';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import React, {useEffect, useState} from 'react';
import {Image} from 'react-native';
import {
  View,
  Modal,
  TouchableOpacity,
  Text,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import {postSearchDetail} from '../../../apis/Onboarding/SearchSlice';

const ModalComponent = ({visible, onClose, navigation, watchlistid}) => {
  const dispatch = useDispatch();
  const watchListData = useSelector((state: any) => state.totalWatchlist);
  const {isSymbolListSuccess, isSymbolSuccess, isWatchlistTableSuccess, isdeleteSymbolSuccess} =
    watchListData;
  const listing = isSymbolListSuccess?.response;
  const [data, setData] = useState(listing);
  const [originalData, setOriginalData] = useState(listing);
  const [searchQuery, setSearchQuery] = useState('');

  const showElement = () => {
    if (isSymbolListSuccess?.response) {
      setData(listing);
      setOriginalData(listing);
    }
  };
  useEffect(() => {
    showElement();
  }, [isSymbolListSuccess]);

  useEffect(() => {
    const updateWatchListTable = async () => {
      // user to show the update total stocks when user add the symbol in table insinde the modal
      const userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(
          getWatchlistTable({
            watchlist_id: watchlistid,
            userid: userid,
          }),
        );
      }
    };
    updateWatchListTable();
  }, [isSymbolSuccess]);
  useEffect(() => {
    const updateWatchListTable = async () => {
      // user to show the update total stocks when user add the symbol in table insinde the modal
      const userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(
          getWatchlistTable({
            watchlist_id: watchlistid,
            userid: userid,
          }),
        );
      }
    };
    updateWatchListTable();
  }, [isdeleteSymbolSuccess]);
  useEffect(() => {
    if (searchQuery) {
      // Filter the data based on the search query
      const filteredData = originalData.filter(item =>
        item?.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setData(filteredData);
    } else {
      // If searchQuery is empty, show the original data
      setData(originalData);
    }
  }, [searchQuery, originalData]);

  const handleAddSymbol = async (item: string) => {
    /// dispatch the add symbol api ... when we add any sumbol
    const userid = await AsyncStorage.getItem('userId');
    dispatch(symboleAddedWatchList({userid: userid, symbol: [item], watchlist_id: watchlistid}));
  };
  const handleDeleteSymbol = async (item: string) => {
    ///delete symbol function
    /// dispatch the delete symbol api ... when we add any sumbol
    const userid = await AsyncStorage.getItem('userId');
    dispatch(deleteSymbol({userid: userid, symbol: item, watchlist_id: watchlistid}));
  };

  const isAddedSymbol = (symbol: string) => {
    const alertIndex =
      isWatchlistTableSuccess &&
      isWatchlistTableSuccess.findIndex((item: any) => item.symbol === symbol);
    if (alertIndex > -1) {
      return true;
    }
    return false;
  };
  const RenderItem = React.memo((props: any) => {
    const {item} = props;
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.itemContainer}
          onPress={() => {
            dispatch(postSearchDetail({symbol: item?.name, segment: item?.segment}));
            navigation.navigate('SearchDetailScreen', {symbol: item?.name, segment: item?.segment});
            onClose();
          }}>
          <Text style={styles.itemName}>{item?.name}</Text>
          {!isAddedSymbol(item?.name) && (
            <TouchableOpacity
              style={styles.iconContainer}
              onPress={() => {
                handleAddSymbol(item?.name); ///add symbol
              }}>
              <Image style={styles.icon} source={IMAGES.Add_icon} />
            </TouchableOpacity>
          )}
          {isAddedSymbol(item?.name) && (
            <TouchableOpacity
              style={styles.iconContainer}
              onPress={() => {
                handleDeleteSymbol(item?.name); ////delete symbol
              }}>
              <Image
                style={[styles.icon, {tintColor: COLORS.Binance_green}]}
                source={IMAGES.Tick_icon}
              />
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </View>
    );
  });
  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={() => onClose()}>
      <View style={styles.modalContainer}>
        <KeyboardAvoidingView
          behavior="padding"
          style={{
            backgroundColor: 'transparent',
            height: '95%',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          }}>
          <View style={styles.modalContent}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View style={styles.searchcontainer}>
                <Image
                  alt=""
                  resizeMode="contain"
                  style={{height: 20, width: 20, marginRight: 8}}
                  source={IMAGES.SearchIcon}
                />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search..."
                  onChangeText={text => setSearchQuery(text)}
                  value={searchQuery}
                  placeholderTextColor={'#fff'}
                />
              </View>
              <TouchableOpacity onPress={() => onClose()} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={data}
              renderItem={({item}) => <RenderItem item={item} />}
              keyExtractor={(item, index) => index.toString()}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    // alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 10,
    borderRadius: 10,
    height: '100%',
  },
  closeButton: {
    alignSelf: 'center',
  },
  closeButtonText: {
    color: 'blue',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listItem: {
    color: '#000',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  searchcontainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
    backgroundColor: 'lightgray',
    borderRadius: 30,
  },
  searchInput: {
    color: 'black',
    backgroundColor: 'lightgray',
    height: 35,
    flex: 1,
    fontSize: 16,
    borderRadius: 30,
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
  },
  container: {
    paddingHorizontal: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  iconContainer: {
    backgroundColor: '#ddd',
    borderRadius: 20,
    padding: 10,
  },
  icon: {
    height: 20,
    width: 20,
  },
});

export default ModalComponent;
