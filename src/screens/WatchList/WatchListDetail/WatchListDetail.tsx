import IMAGES from '../../../Constants/enums/ImagesEnum';
import React, {useCallback, useEffect, useState} from 'react';
import {Image, TouchableOpacity, Text, View, FlatList, RefreshControl} from 'react-native';
import WatchListModal from './WatchlistModal';
import styles from './style';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {
  addWatchList,
  deleteWatchlist,
  getWatchlist,
  editWatchList,
} from '../../../apis/Onboarding/watchlistSlice';
import {StatusBar} from 'react-native';

interface WatchListProps {
  navigation: any;
}
const CreateWatchListScreen: React.FC<WatchListProps> = ({navigation}) => {
  const dispatch = useDispatch();

  const watchListData = useSelector(state => state.totalWatchlist);
  const {
    isWatchlistSuccess,
    isWatchlistError,
    isloader,
    isdeleteWatchlistSuccess,
    isaddWatchlistSuccess,
    iseditWatchListSuccess,
  } = watchListData;
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [watchlistId, setWatchListId] = useState<number>();
  const [watchlistname, setWatchlistName] = useState<string>('');
  const [watchlistDecs, setWatchlistDecs] = useState<string>('');
  const [refreshing, setRefreshing] = useState(false);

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
    dispatch(addWatchList({description: Description, name: title, userid: userid}));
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
    getWatchList();
  }, []);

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
  const WatchListUI = (props: any) => {
    const {item} = props;
    return (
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
        <Text style={styles.description}>{item?.description}</Text>
        <Text style={styles.alertType}>Alert Type:</Text>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => {
              handleEdit(item?.id);
            }}>
            <Text style={styles.buttonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.alertButton}>
            <Text style={styles.buttonText}>Add/Remove{'\n'}Alert</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => {
              handleDelete(item?.id);
            }}>
            <Text style={styles.buttonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };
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
      </>
    );
  };
  return (
    <View style={styles.scrollView}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      <View style={styles.keyboardAvoidingView}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={isWatchlistSuccess?.response}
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
    </View>
  );
};
export default CreateWatchListScreen;
