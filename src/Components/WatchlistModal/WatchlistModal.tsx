import React, {useEffect, useState} from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addWatchList,
  deleteSymbol,
  getWatchlist,
  symboleAddedWatchList,
} from '../../apis/Onboarding/watchlistSlice';
import DropdownM from './dropDown';
import WatchListModal from '../../screens/WatchList/WatchListDetail/WatchlistModal';
import IMAGES from '../../Constants/enums/ImagesEnum';

const WatchListPopUp = (props: any) => {
  const {
    isVisible,
    onCancel,
    symbol_name,
    updateWatchlistTable,
    updateWatchlistRemove,
    showContent,
  } = props;
  const dispatch = useDispatch();
  const watchListData = useSelector(state => state.totalWatchlist);
  const {isWatchlistSuccess, isaddWatchlistSuccess, isdeleteWatchlistSuccess} = watchListData;
  const [selectedWatchlist, setSelectedWatchlist] = useState('');
  const [watchlist_id, setWatchlist_id] = useState(''); //use to store the watchlist id to save to watchlist
  const [modalVisible, setModalVisible] = useState(false); //open modal when we click on create new
  const [removeWatchlist, setremoveWatchlist] = useState('');
  const [removeWatchlist_id, setRemoveWatchlist_id] = useState(''); //use to store the  delet the symbol from watchlist

  const getWatchList = async () => {
    //use to show all the listing
    const userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getWatchlist({userid: userid}));
    }
  };

  useEffect(() => {
    // call the function show all the watchlist
    getWatchList();
  }, []);

  const handleWatchlistData = value => {
    console.log('value', value);
    setSelectedWatchlist(value.name);
    setWatchlist_id(value.id);
  };
  const handleAddSymbol = async () => {
    /// dispatch the add symbol api ... when we add any sumbol
    const userid = await AsyncStorage.getItem('userId');
    dispatch(
      symboleAddedWatchList({
        userid: userid,
        symbol: [symbol_name],
        watchlist_id: watchlist_id,
      }),
    );
    updateWatchlistTable(symbol_name); ///use to show the green save symbol in table
    onCancel();
  };
  const handleRemoveWatchlist = value => {
    setremoveWatchlist(value.name);
    setRemoveWatchlist_id(value.id);
  };
  const handleDeleteSymbol = async item => {
    ///delete symbol function
    /// dispatch the delete symbol api ... when we add any sumbol
    const userid = await AsyncStorage.getItem('userId');
    dispatch(deleteSymbol({userid: userid, symbol: symbol_name, watchlist_id: removeWatchlist_id}));
    updateWatchlistRemove(symbol_name);
    onCancel();
  };

  const updateWatchlist = async () => {
    //when user delete || edit || add  the watchlist to show updated list
    const userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getWatchlist({userid: userid}));
    }
  };
  useEffect(() => {
    //when we add a new watch list then this code will exexute to show the updated list
    if (isaddWatchlistSuccess) {
      updateWatchlist();
    }
  }, [isaddWatchlistSuccess]);

  // useEffect(() => {
  //   //when use delete the list from the screen the update the list and show the updates watchlist
  //   if (isdeleteWatchlistSuccess) {
  //     updateWatchlist();
  //   }
  // }, [isdeleteWatchlistSuccess]);

  const handleOpenModal = () => {
    setModalVisible(true);
  };
  const handleCloseModal = () => {
    setModalVisible(false);
  };
  const handleSaveWatchList = async (title, Description) => {
    const userid = await AsyncStorage.getItem('userId');
    dispatch(addWatchList({description: Description, name: title, userid: userid}));
    // console.log(title, Description);
  };
  const newWatchlistsForActiveSymbol =
    isWatchlistSuccess &&
    isWatchlistSuccess?.response
      ?.filter(item => item.symbol?.includes(symbol_name))
      .map(item => {
        return {
          name: item.name,
          id: item.id,
        };
      });
  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={isVisible}
      onRequestClose={() => onCancel()}>
      <KeyboardAvoidingView
        style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
        }}
        behavior={Platform.OS === 'ios' ? '' : ''}
        enabled
        keyboardVerticalOffset={Platform.OS === 'ios' ? 30 : 30}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={onCancel}
            style={{
              flex: 1,
              justifyContent: 'center',
              marginTop: 200,
            }}>
            <View
              style={{
                position: 'relative',
                margin: 20,
                backgroundColor: 'white',
                borderRadius: 10,
                padding: 25,
                shadowColor: '#000',
                shadowOffset: {
                  width: 0,
                  height: 2,
                },
                shadowOpacity: 0.25,
                shadowRadius: 4,
                elevation: 5,
              }}>
              <View style={styles.closeContainer}>
                <TouchableOpacity onPress={() => onCancel()}>
                  <Image //add cut icon
                    alt=""
                    resizeMode="contain"
                    style={styles.sortIcon}
                    source={IMAGES.Rejected}
                  />
                </TouchableOpacity>
              </View>
              <Text style={{textAlign: 'center'}}>ADD TO WATCHLIST</Text>
              <View style={{borderWidth: 1, borderColor: 'black', marginTop: 5}}>
                <Text style={{textAlign: 'center', marginTop: 5}}>Save To Watchlist</Text>
                <View style={{padding: 10}}>
                  <Text>Choose a watchlist</Text>
                  <DropdownM
                    data={isWatchlistSuccess?.response}
                    height={350}
                    value={selectedWatchlist}
                    onSelect={value => handleWatchlistData(value)}
                  />
                  <View
                    style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 10}}>
                    <TouchableOpacity
                      style={{
                        backgroundColor: 'green', // Change color as desired
                        padding: 10,
                        borderRadius: 5,
                      }}
                      onPress={() => {
                        handleAddSymbol(); //SAVE
                      }}>
                      <Text style={{color: 'white', textAlign: 'center'}}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{
                        backgroundColor: 'blue', // Change color as desired
                        padding: 10,
                        borderRadius: 5,
                      }}
                      onPress={handleOpenModal}>
                      <Text style={{color: 'white', textAlign: 'center'}}>Create New</Text>
                    </TouchableOpacity>
                    <WatchListModal
                      isVisible={modalVisible}
                      onClose={handleCloseModal}
                      onSave={handleSaveWatchList}
                    />
                  </View>
                </View>
              </View>
              {showContent == true && (
                <View style={{borderWidth: 1, borderColor: 'black', marginTop: 5}}>
                  <Text style={{textAlign: 'center', marginTop: 5}}>Remove from Watchlist</Text>
                  <View style={{padding: 10}}>
                    <Text>Choose a watchlist</Text>
                    {newWatchlistsForActiveSymbol && (
                      <DropdownM
                        data={newWatchlistsForActiveSymbol}
                        height={350}
                        value={removeWatchlist}
                        onSelect={value => handleRemoveWatchlist(value)}
                      />
                    )}
                    <View style={{flexDirection: 'row', marginTop: 10}}>
                      <TouchableOpacity
                        style={{
                          backgroundColor: 'blue', // Change color as desired
                          padding: 10,
                          borderRadius: 5,
                        }}
                        onPress={handleDeleteSymbol}>
                        <Text style={{color: 'white', textAlign: 'center'}}>Remove</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  closeContainer: {
    position: 'absolute',
    right: -10,
    top: -10,
  },
  sortIcon: {
    height: 30,
    width: 30,
    tintColor: 'green',
  },
});
const WatchlistPopup = React.memo(WatchListPopUp);
export default WatchlistPopup;
