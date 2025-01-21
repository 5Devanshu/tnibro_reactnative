import React, {useEffect, useId, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  Text,
  TextInput,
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
import MainContainer from '../../../Components/MainContainer';
import {scaleHeight, scaleWidth} from '../../../Constants/enums';

interface WatchListProps {
  navigation: any;
  route: any;
}
const WatchListTable: React.FC<WatchListProps> = ({navigation, route}) => {
  const {watchlist_id, name, description} = route.params;
  const dispatch = useDispatch();
  const {height} = Dimensions.get('window');
  const [searchQuery, setSearchQuery] = useState('');
  const [WatchListData, setWatchListData] = useState();
  const [originalData, setOriginalData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const watchListData = useSelector((state: any) => state.totalWatchlist);
  const {
    isWatchlistTableSuccess,
    isWatchlistTable,
    tableloading,
    isDataFailure,
    noTabClickData,
    isWatchlistTableError,
  } = watchListData;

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
      dispatch(getSymbolList({userid: userid}));
    }
  };
  useEffect(() => {
    if (isWatchlistTableSuccess) {
      setWatchListData(isWatchlistTableSuccess);
      setOriginalData(isWatchlistTableSuccess);
    }
  }, [isWatchlistTableSuccess]);
  useEffect(() => {
    if (searchQuery) {
      const filteredData = originalData.filter(item =>
        item?.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setWatchListData(filteredData);
    } else {
      setWatchListData(originalData);
    }
  }, [searchQuery, originalData]);

  const onAddWatchlistPress = () => {
    setModalVisible(true);
  };

  const onCloseModal = () => {
    setModalVisible(false);
  };
  return (
    <MainContainer bgColor="#E5FFED">
      <View style={styles.backgroundcolor}>
        <View style={styles.container}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: Platform.OS === 'android' ? scaleHeight(20) : 0,
            }}>
            <View>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                hitSlop={{top: 20, bottom: 20, left: 50}}>
                <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.searchBox}>
              <Image
                alt=""
                resizeMode="contain"
                style={styles.searchIcon}
                source={IMAGES.BOTTOM_TAB_ICON.HomeSearch}
              />
              <TextInput
                allowFontScaling={false}
                style={[styles.searchInput]}
                onChangeText={text => setSearchQuery(text)}
                value={searchQuery}
                placeholder={CONSTANT_TEXT.SEARCH_WATCHLIST_STOCKS}
                placeholderTextColor="gray"
                keyboardType="default"
              />
            </View>
          </View>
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
        <View
          style={[
            styles.tableContainer,
            {
              marginTop: scaleHeight(10),
              paddingLeft: scaleWidth(10),
            },
          ]}>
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
              isdashboardScreenerSuccess={WatchListData && WatchListData}
              isScreenerSaveData={isWatchlistTable}
            />
          )}
        </View>
      </View>
    </MainContainer>
  );
};
export default WatchListTable;
