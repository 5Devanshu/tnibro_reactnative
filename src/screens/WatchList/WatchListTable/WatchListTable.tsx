import React, {useEffect, useId, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import TableComponent from '../../Dashboard/TableComponent/TableComponent';
import {useDispatch, useSelector} from 'react-redux';
import {Dimensions} from 'react-native';
import {getSymbolList, getWatchlistTable} from '../../../apis/Onboarding/watchlistSlice';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import SymbolPopup from './ModalComponent';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WatchTableComponent from '../../Dashboard/TableComponent/WatchlistTable';
import styles from './style';

interface WatchListProps {
  navigation: any;
  route: any;
}
const WatchListTable: React.FC<WatchListProps> = ({navigation, route}) => {
  const {watchlist_id, name, description} = route.params;
  const dispatch = useDispatch();
  const {height} = Dimensions.get('window');
  const watchListData = useSelector((state: any) => state.totalWatchlist);
  const {
    isWatchlistTableSuccess,
    isWatchlistTable,
    tableloading,
    isDataFailure,
    noTabClickData,
    isWatchlistTableError,
  } = watchListData;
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
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundcolor}>
        <View style={styles.container}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            hitSlop={{top: 20, bottom: 20, left: 50, right: 50}}
            style={{marginTop: Platform.OS === 'ios' ? 0 : 30}}>
            <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
          </TouchableOpacity>
          <Text allowFontScaling={false} style={styles.header}>
            {name}
          </Text>
          <Text allowFontScaling={false} style={styles.description}>
            {description}
          </Text>
          <View style={styles.symContainer}>
            <TouchableOpacity onPress={onAddWatchlistPress} style={styles.symButton}>
              <Text allowFontScaling={false} style={styles.symbolText}>
                Add Symbol
              </Text>
              <Image source={IMAGES.PlusSymbol} style={styles.plusIcon} />
            </TouchableOpacity>
          </View>
          <SymbolPopup //modal open of add symbol
            visible={modalVisible}
            onClose={onCloseModal}
            // navigation={navigation}
            watchlistid={watchlist_id}
          />
        </View>
        <View style={styles.tableContainer}>
          {tableloading ? (
            isWatchlistTableError ? (
              <View style={styles.loaderContainer}>
                <Text>Somthing went wrong </Text>
              </View>
            ) : (
              <View style={styles.loaderContainer}>
                <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
              </View>
            )
          ) : noTabClickData ? (
            <View style={styles.nodataContainer}>
              <Image source={IMAGES.Alert} style={styles.imageNodata} resizeMode="contain" />
              <Text allowFontScaling={false} style={styles.textNoData}>
                {CONSTANT_TEXT.NO_DATA_FOUNG}
              </Text>
            </View>
          ) : isDataFailure ? (
            <View style={styles.loaderContainer}>
              <Text allowFontScaling={false} style={styles.textError}>
                {isDataFailure}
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
    </SafeAreaView>
  );
};
export default WatchListTable;
