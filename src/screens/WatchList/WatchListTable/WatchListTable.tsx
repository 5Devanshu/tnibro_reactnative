import React, {useEffect, useId, useState} from 'react';
import {ActivityIndicator, Image, Text, TouchableOpacity, View} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import TableComponent from '../../Dashboard/TableComponent/TableComponent';
import {useDispatch, useSelector} from 'react-redux';
import {Dimensions} from 'react-native';
import {getSymbolList, getWatchlistTable} from '../../../apis/Onboarding/watchlistSlice';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import SymbolPopup from './ModalComponent';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WatchTableComponent from '../../Dashboard/TableComponent/WatchlistTable';

interface WatchListProps {
  navigation: any;
  route: any;
}
const WatchListTable: React.FC<WatchListProps> = ({navigation, route}) => {
  const {watchlist_id, name, description} = route.params;
  const dispatch = useDispatch();
  const {height} = Dimensions.get('window');
  const watchListData = useSelector((state: any) => state.totalWatchlist);
  const {isWatchlistTableSuccess, isWatchlistTable, tableloading, isDataFailure, noTabClickData} =
    watchListData;
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    getWatchListTable();
  }, []);
  const getWatchListTable = async () => {
    // user to show the total stocks table insinde the
    const userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(
        getWatchlistTable({
          watchlist_id: watchlist_id,
          userid: userid,
        }),
      );
    }
  };

  const getSymbol = async () => {
    //disptch the symbol list in modal
    const userid = await AsyncStorage.getItem('userId');
    dispatch(getSymbolList({userid: userid}));
  };
  useEffect(() => {
    getSymbol();
  }, []);

  const onAddWatchlistPress = () => {
    setModalVisible(true);
  };

  const onCloseModal = () => {
    setModalVisible(false);
  };
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <View style={{marginTop: 40, backgroundColor: '#fff',  flex: 1}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',paddingHorizontal: 30,}}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onAddWatchlistPress}>
            <Text style={{padding: 5, fontWeight: 'bold', color: '#000', fontSize: 15}}>
              Add Symbol
            </Text>
          </TouchableOpacity>
          <SymbolPopup
            visible={modalVisible}
            onClose={onCloseModal}
            navigation={navigation}
            watchlistid={watchlist_id}
          />
        </View>
        <View style={{paddingHorizontal: 30,}}>
          <Text style={{color: '#000', fontWeight: 'bold', fontSize: 35}}>{name}</Text>
          <Text style={{color: '#000', fontWeight: '400', fontSize: 25}}>{description}</Text>
        </View>
        <View
          style={{
            borderWidth: 1,
            borderColor: '#f5f5f5',
            backgroundColor: '#fff',
            elevation: 5,
            marginTop: 10,
            borderRadius: 10,
            height: (height * 80.5) / 100,
          }}>
          {tableloading ? (
            <View style={{height: '100%', justifyContent: 'center', alignItems: 'center'}}>
              {isDataFailure ? (
                <Text style={{color: 'red', textAlign: 'center', textTransform: 'capitalize'}}>
                  {isDataFailure}
                </Text>
              ) : (
                <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
              )}
            </View>
          ) : noTabClickData ? (
            <View style={{width: '100%', alignItems: 'center'}}>
              <Image
                source={IMAGES.Alert}
                style={{width: 50, height: 50, tintColor: '#CCCCCC'}}
                resizeMode="contain"
              />
              <Text style={{color: '#CCCCCC', fontFamily: 'Montreal-Light', fontSize: 16}}>
                {CONSTANT_TEXT.NO_DATA_FOUNG}
              </Text>
            </View>
          ) : (
            <WatchTableComponent
              isdashboardScreenerSuccess={isWatchlistTableSuccess}
              isScreenerSaveData={isWatchlistTable}
            />
          )}
        </View>
      </View>
    </View>
  );
};
export default WatchListTable;
