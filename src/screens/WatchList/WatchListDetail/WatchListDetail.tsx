import React, {useCallback, useEffect, useState, useRef} from 'react';
import {Image, TouchableOpacity, Text, View, FlatList, RefreshControl} from 'react-native';
import CreateNewWatchlist from './CreateNewWatchlist';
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
import {scaleHeight, scaleWidth} from '../../../Constants/enums/Dimensions';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import Toast from 'react-native-toast-message';
import MainComponent from '../../../Components/MainContainer';
import {ToastHandler} from '../../../utils/utils';
import UserGuideModal from '../../../Components/Modal/UserGuideModal';
import {getTinymce} from '../../../apis/Onboarding/TinymceApi/TinymceSlice';

interface WatchListProps {
  navigation: any;
}
const CreateWatchListScreen: React.FC<WatchListProps> = ({navigation}) => {
  const dispatch = useDispatch();

  const watchListData = useSelector(state => state.totalWatchlist);
  const {
    isloader,
    isWatchlistSuccess,
    isWatchlistError,
    isdeleteWatchlistSuccess,
    isaddWatchlistSuccess,
    iseditWatchListSuccess,
    isAlertWatchListError,
    isAlertWatchListSuccess,
    isSymbolSuccess, //when user add symbol
    isdeleteSymbolSuccess, // when user delete symbol
    isaddWatchlistError,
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
  const [watchlistdetail, setWatchListDetail] = useState({Name: '', Desc: ''});
  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const {isTinymceSuccess} = TinymceData;
  const [userGuideModalVisible, setuserGuideModalVisible] = React.useState(false);

  const [tinymcedata, setTinymceData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);

  const isFocused = useIsFocused();
  React.useEffect(() => {
    if (isWatchlistSuccess) {
      // use to set the all watchlist in state
      setWatchListData(isWatchlistSuccess?.response);
    } else if (isWatchlistError) {
      ToastHandler(false, isWatchlistError?.data?.detail);
    } else {
      console.log('ELSE part execute');
    }
  }, [isWatchlistSuccess, isWatchlistError]);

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

  const getTinymceData = async () => {
    dispatch(getTinymce({screen_name: 'watchlist'}));
  };
  React.useEffect(() => {
    if (isFocused) getTinymceData();
  }, [isFocused]);
  useEffect(() => {
    if (isTinymceSuccess) {
      setTinymceData(isTinymceSuccess?.response);
    }
  }, [isTinymceSuccess]);
  useEffect(() => {
    if (isTinymceSuccess && isclick) {
      const timer = setTimeout(() => {
        setuserGuideModalVisible(true);
      }, 5000); // 5000 milliseconds = 5 seconds
      return () => clearTimeout(timer); // Cleanup function to clear the timer
    }
  }, [isTinymceSuccess]);
  const userGuidCloseModal = () => {
    setuserGuideModalVisible(false);
    setIsClick(false);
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
  const handleEdit = (id: number, name: string, desc: string) => {
    setWatchListDetail({Name: name, Desc: desc});
    setWatchListId(id);
    setEditModalVisible(true);
  };
  const handleEditWatchList = (title: string, Description: string) => {
    if (title === '') {
      dispatch(
        editWatchList({
          watchlist_id: watchlistId,
          description: Description,
          name: watchlistdetail?.Name,
        }),
      );
    } else {
      dispatch(editWatchList({watchlist_id: watchlistId, description: Description, name: title}));
    }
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
  useEffect(() => {
    if (isaddWatchlistError) {
      Toast.show({
        position: 'top',
        type: 'error',
        text1: 'Watchlist Msg',
        text2: isaddWatchlistError?.data?.response,
        autoHide: true,
        visibilityTime: 4000,
      });
    }
  }, [isaddWatchlistError]);
  const toastConfig = {
    success: internalState => (
      <View
        style={{
          width: '90%',
          backgroundColor: '#FFFFFF',
          paddingHorizontal: scaleWidth(10),
          paddingVertical: scaleHeight(20),
          borderLeftColor: 'green',
          borderLeftWidth: 2,
        }}>
        <Text allowFontScaling={false} style={{color: '#000', fontWeight: '600'}}>
          {internalState.text1}
        </Text>
        <Text allowFontScaling={false} style={{color: '#000', fontWeight: '400'}}>
          {internalState.text2}
        </Text>
      </View>
    ),
    error: internalState => (
      <View
        style={{
          width: '90%',
          backgroundColor: '#FF3B3F',
          paddingHorizontal: scaleWidth(10),
          paddingVertical: scaleHeight(20),
        }}>
        <Text allowFontScaling={false} style={{color: '#FFFFFF', fontWeight: '600'}}>
          {internalState.text1}
        </Text>
        <Text allowFontScaling={false} style={{color: '#FFFFFF', fontWeight: '400'}}>
          {internalState.text2}
        </Text>
      </View>
    ),
    info: () => {},
    any_cuntom_type: () => {},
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
            <Text allowFontScaling={false} style={styles.watchListName} numberOfLines={2}>
              {item?.name}
            </Text>
            <View style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row'}}>
              <Text allowFontScaling={false} style={styles.count}>
                {item?.symbol.length}
              </Text>
              <View>
                <Image
                  source={IMAGES.detailArrow}
                  style={{height: scaleHeight(15), width: scaleWidth(10)}}
                />
              </View>
            </View>
          </View>
          {/* <View style={{flexDirection: 'row'}}>
            <Text
              allowFontScaling={false}
              style={[
                styles.alertType,
                {
                  color: item?.buy_alert === true ? 'black' : '#4E4E4E',
                  fontWeight: item?.buy_alert === true ? '800' : undefined,
                },
              ]}>
              Green signal{item?.buy_alert === true ? '🟢' : ''}
              {'  '}
            </Text>
            <Text
              allowFontScaling={false}
              style={[
                styles.alertType,
                {
                  color: item?.sell_alert === true ? 'black' : '#4E4E4E',
                  fontWeight: item?.sell_alert === true ? '800' : undefined,
                },
              ]}>
             {'    '} Red alert{item?.sell_alert === true ? '🟢' : '  '}
            </Text>
          </View> */}
          <Text allowFontScaling={false} style={styles.description}>
            {item?.description}
          </Text>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => {
                handleEdit(item?.id, item?.name, item?.description);
              }}>
              <Text allowFontScaling={false} style={styles.buttonText}>
                EDIT
              </Text>
            </TouchableOpacity>
            {/* <TouchableOpacity
              style={styles.alertButton}
              onPress={() => {
                handleAlert(item?.id, item?.name, item?.sell_alert, item?.buy_alert);
              }}
              // onPress={showToast}
            >
              <Text allowFontScaling={false} style={styles.buttonText}>
                Manage Alert
              </Text>
            </TouchableOpacity> */}
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => {
                handleDelete(item?.id);
              }}>
              <Text allowFontScaling={false} style={styles.buttonText}>
                {CONSTANT_TEXT.DELETE}
              </Text>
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
            <Image source={IMAGES.Back_Icon} style={styles.backbutton} />
          </TouchableOpacity>
        </View>
        <Text allowFontScaling={false} style={styles.txtWatchlist}>
          Watchlist
        </Text>
        {/* {isWatchlistSuccess?.response == 0 && (
          <Text allowFontScaling={false} style={{color: '#000'}}>No Watchlist Present</Text>
        )} */}
        <View style={{alignItems: 'flex-start', marginBottom: scaleHeight(27)}}>
          <TouchableOpacity style={styles.button} onPress={handleOpenModal}>
            <Text allowFontScaling={false} style={styles.buttonText}>
              Create New WatchList
            </Text>
          </TouchableOpacity>
        </View>
        {/* <Button title="Show Toast" onPress={handleToastButtonClick} /> */}
      </>
    );
  };
  const renderEmpty = () => {
    return (
      <View style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
        <Text allowFontScaling={false} style={{color: COLORS.Black}}>
          No Watchlist Present...
        </Text>
      </View>
    );
  };
  return (
    <MainComponent>
      <View style={styles.scrollView}>
        {/* <StatusBar backgroundColor="#DFFFE8" barStyle="dark-content" /> */}
        {isloader ? (
          <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
          </View>
        ) : (
          <View style={styles.keyboardAvoidingView}>
            <Header />
            {/* <Toast
            config={toastConfig}
            ref={ref => {
              Toast.setRef(ref);
            }}
          /> */}
            <FlatList
              showsHorizontalScrollIndicator={false}
              data={watchlistData}
              renderItem={({item}) => <WatchListUI item={item} />}
              keyExtractor={item => item.id}
              // ListHeaderComponent={<Header />}
              ListEmptyComponent={renderEmpty}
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
        <CreateNewWatchlist //creat new modal
          isVisible={modalVisible}
          onClose={handleCloseModal}
          onSave={handleSaveWatchList}
        />
        {!!watchlistdetail?.Name && (
          <CreateNewWatchlist //edit watchlist modal
            isVisible={editModalVisible}
            onClose={closeEditModal}
            onSave={handleEditWatchList}
            textHeader={'Edit watchlist name and description'}
            watchlistdetail={watchlistdetail}
          />
        )}
        <AlertModalPopup //add or remove alert
          isVisible={alertVisible}
          onClose={closeAlertModal}
          alertWatchlistId={alertWatchlistId}
          alertName={alertName}
          alerStatus={alerStatus}
        />
      </View>
      <UserGuideModal
        visible={userGuideModalVisible}
        onClose={userGuidCloseModal}
        text_content={tinymcedata[0]?.screen_content}
      />
    </MainComponent>
  );
};
export default CreateWatchListScreen;
