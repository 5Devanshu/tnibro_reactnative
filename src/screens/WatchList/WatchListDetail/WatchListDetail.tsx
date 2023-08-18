import React, {useCallback, useEffect, useState, useRef} from 'react';
import {Image, TouchableOpacity, Text, View, FlatList, RefreshControl} from 'react-native';
import WatchListModal from './WatchlistModal';
import styles from './style';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {
  addWatchList,
  deleteWatchlist,
  getWatchlist,
  editWatchList,
} from '../../../apis/Onboarding/watchlistSlice';
import {StatusBar} from 'react-native';
import AlertModalPopup from './AlertModal';
import {ActivityIndicator} from 'react-native';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import {useIsFocused} from '@react-navigation/native';

interface WatchListProps {
  navigation: any;
}
const CreateWatchListScreen: React.FC<WatchListProps> = ({navigation}) => {
  const dispatch = useDispatch();

  const watchListData = useSelector(state => state.totalWatchlist);
  const {
    isloader,
    isWatchlistSuccess,
    isdeleteWatchlistSuccess,
    isaddWatchlistSuccess,
    iseditWatchListSuccess,
    isAlertWatchListError,
    isAlertWatchListSuccess,
    isSymbolSuccess, //when user add symbol
    isdeleteSymbolSuccess, // when user delete symbol
  } = watchListData;

  const errorMsg = isAlertWatchListError?.response; ///use to show tost msg error
  const [watchlistData, setWatchListData] = useState();
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [watchlistId, setWatchListId] = useState<number>();
  const [refreshing, setRefreshing] = useState(false);
  const [alertVisible, setAlertVisible] = useState<boolean>(false);
  const [alertWatchlistId, setAlertID] = useState<number>();
  const [alertName, setAlertName] = useState<string>('');
  const [alerStatus, setAlertStatus] = useState({Buy_Alert: null, Sell_Alert: null});
  const isFocused = useIsFocused();
  React.useEffect(() => {
    if (isWatchlistSuccess) {
      // use to set the all watchlist in state
      setWatchListData(isWatchlistSuccess?.response);
    }
  }, [isWatchlistSuccess]);

  const handleOpenModal = () => {
    setModalVisible(true);
  };
  
  const onRefresh = useCallback(() => {
    ///onrefresh show the updated watchlist
    setRefreshing(true);
    AsyncStorage.getItem('userId').then(userid => {
      dispatch(getWatchlist({userid: userid}));
    });
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);
  const handleCloseModal = () => {
    setModalVisible(false);
  };
  const closeEditModal = () => {
    setEditModalVisible(false);
  };
  const handleSaveWatchList = async (title, Description) => {
    const userid = await AsyncStorage.getItem('userId');
    dispatch(
      addWatchList({
        description: Description,
        name: title,
        userid: userid,
      }),
    );
    console.log(title, Description);
  };
  const getWatchList = async () => {
    //use to show all the listing
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getWatchlist({userid: userid}));
    }
  };
  useEffect(() => {
    // call the function show all the watchlist
    if (isFocused) getWatchList();
  }, [isFocused]);

  const updateWatchlist = async () => {
    //when user delete || edit || add  the watchlist to show updated list
    let userid = await AsyncStorage.getItem('userId');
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
  useEffect(() => {
    //when use delete the list from the screen the update the list and show the updates watchlist
    if (isdeleteWatchlistSuccess) {
      updateWatchlist();
    }
  }, [isdeleteWatchlistSuccess]);
  // useEffect(() => {
  //   //when use delete the list from the screen the update the list and show the updates watchlist
  //   if (isSymbolSuccess) {
  //     updateWatchlist();
  //   }
  // }, [isSymbolSuccess]);

  // useEffect(() => {
  //   //when use delete the list from the screen the update the list and show the updates watchlist
  //   if (isdeleteSymbolSuccess) {
  //     updateWatchlist();
  //   }
  // }, [isdeleteSymbolSuccess]);
  useEffect(() => {
    /// when we add or remove any alert the use to show the updated watchlist folder
    if (isAlertWatchListSuccess) {
      updateWatchlist();
    }
  }, [isAlertWatchListSuccess]);

  const handleDelete = async (id: number) => {
    const userid = await AsyncStorage.getItem('userId');
    dispatch(deleteWatchlist({watchlist_id: id, userid: userid}));
  };
  const handleEdit = (id: number) => {
    setEditModalVisible(true);
    setWatchListId(id);
  };
  const handleEditWatchList = (title: string, Description: string) => {
    dispatch(editWatchList({watchlist_id: watchlistId, description: Description, name: title}));
  };
  useEffect(() => {
    //when use delete the list from the screen the update the list and show the updates watchlist
    if (iseditWatchListSuccess) {
      updateWatchlist();
    }
  }, [iseditWatchListSuccess]);
  const handleAlert = (id: number, name: string, sell, buy) => {
    setAlertVisible(true);
    setAlertID(id);
    setAlertName(name);
    setAlertStatus({Buy_Alert: buy, Sell_Alert: sell});
  };
  const closeAlertModal = () => {
    setAlertVisible(false);
  };

  const WatchListUI = (props: any) => {
    const {item} = props;
    return (
      <>
        <TouchableOpacity
          style={styles.container}
          onPress={() =>
            navigation.navigate('WatchListTable', {
              watchlist_id: item?.id,
              name: item?.name,
              description: item?.description,
            })
          }>
          <View style={styles.header}>
            <Text style={styles.watchListName}>{item?.name}</Text>
            <Text style={styles.count}>{item?.symbol.length}</Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text
              style={[
                styles.alertType,
                {
                  color: item?.buy_alert === true ? 'black' : 'gray',
                  fontWeight: item?.buy_alert === true ? '700' : undefined,
                },
              ]}>
              Buy{item?.buy_alert === true ? '🟢' : ''}
              {'  '}
            </Text>
            <Text
              style={[
                styles.alertType,
                {
                  color: item?.sell_alert === true ? 'black' : 'gray',
                  fontWeight: item?.sell_alert === true ? '700' : undefined,
                },
              ]}>
              Sell{item?.sell_alert === true ? '🟢' : '  '}
            </Text>
          </View>
          <Text style={styles.description}>{item?.description}</Text>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => {
                handleEdit(item?.id);
              }}>
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.alertButton}
              onPress={() => {
                handleAlert(item?.id, item?.name, item?.sell_alert, item?.buy_alert);
              }}
              // onPress={showToast}
            >
              <Text style={styles.buttonText}>Add/Remove{'\n'}Alert</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => {
                handleDelete(item?.id);
              }}>
              <Text style={styles.buttonText}>{CONSTANT_TEXT.DELETE}</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </>
    );
  };
  // const handleToastButtonClick = async () => {
  //   // CustomToast("success", 'This is a success message');
  //   CustomToast({type: 'success', message: 'This is a success message'});
  // };
  const Header = () => {
    return (
      <>
        <View>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
          </TouchableOpacity>
        </View>
        <View style={{alignItems: 'flex-start', marginBottom: 10}}>
          <TouchableOpacity style={styles.button} onPress={handleOpenModal}>
            <Text style={styles.buttonText}>Create New WatchList</Text>
          </TouchableOpacity>
        </View>
        <View>
          <Text style={{color: '#000', fontWeight: 'bold', fontSize: 40, paddingVertical: 10}}>
            Watchlist
          </Text>
          {isWatchlistSuccess?.response == 0 && <Text>No Watchlist Present</Text>}
        </View>
        {/* <Button title="Show Toast" onPress={handleToastButtonClick} /> */}
      </>
    );
  };
  return (
    <View style={styles.scrollView}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      {isloader ? (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
        </View>
      ) : (
        <View style={styles.keyboardAvoidingView}>
          {/* <Toast
          ref={ref => Toast.setRef(ref)}
          config={{
            success: ({text1, props, ...rest}) => (
              <View style={{height: 60, width: '100%', backgroundColor: 'green'}}>
                <Text>{text1}</Text>
              </View>
            ),
            error: ({text1, props, ...rest}) => (
              <View style={{height: 60, width: '100%', backgroundColor: 'red'}}>
                <Text>{text1}</Text>
              </View>
            ),
          }}
        /> */}
          <FlatList
            showsHorizontalScrollIndicator={false}
            data={watchlistData}
            renderItem={({item}) => <WatchListUI item={item} />}
            keyExtractor={item => item.id}
            ListHeaderComponent={<Header />}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor="#000"
                colors={['#000']}
              />
            }
          />
        </View>
      )}
      <WatchListModal //creat new modal
        isVisible={modalVisible}
        onClose={handleCloseModal}
        onSave={handleSaveWatchList}
      />
      <WatchListModal //edit modal
        isVisible={editModalVisible}
        onClose={closeEditModal}
        onSave={handleEditWatchList}
      />
      <AlertModalPopup //add or remove alert
        isVisible={alertVisible}
        onClose={closeAlertModal}
        alertWatchlistId={alertWatchlistId}
        alertName={alertName}
        alerStatus={alerStatus}
      />
    </View>
  );
};
export default CreateWatchListScreen;
