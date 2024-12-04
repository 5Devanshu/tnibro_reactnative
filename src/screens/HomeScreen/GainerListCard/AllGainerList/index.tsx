import React, {memo, useEffect, useState} from 'react';
import {
  View,
  TextInput,
  Image,
  TouchableOpacity,
  Text,
  FlatList,
  RefreshControl,
} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, normalizeFont, ROUTE_NAME, styleBase} from '../../../../Constants/enums';
import {Loader} from '../../../../Components/Loader';
import MainContainer from '../../../../Components/MainContainer';
import {
  market_trends,
  market_trends_Loser,
} from '../../../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';
import {useDispatch, useSelector} from 'react-redux';
import GainerLooserTile from '../../../../Components/Tiles/GainerLooserTile';
import IMAGES from '../../../../Constants/enums/ImagesEnum';
import styles from './styles';
import TitleWithBackBtnHeader from '../../../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack, navigation} from '../../../../Navigation/NavigationService';

interface MyComponentProps {
  route?: any;
}
const AllGainerList: React.FC<MyComponentProps> = ({route}) => {
  const {ishowGainer} = route.params;

  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isLoad, ismarket_trendsSuccess, ismarket_trendsLoserSuccess} = HomeScreeneData;

  const [originalData, setOriginalData] = useState([]);
  const [marketData, setMarketData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setRefreshing] = React.useState(false);

  // api call
  const getScreenData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(market_trends({userid: userid, type: ishowGainer})); //old clanges added 2nd time
    }
  };
  React.useEffect(() => {
    // if (isFocused) {
    getScreenData();
    // }
  }, []);

  useEffect(() => {
    if (ismarket_trendsSuccess?.response) {
      setMarketData(ismarket_trendsSuccess?.response?.[0]?.data);
      setOriginalData(ismarket_trendsSuccess?.response?.[0]?.data);
      setRefreshing(false);
    }
  }, [ismarket_trendsSuccess?.response]);

  const fetchAllData = React.useCallback(async () => {
    let userid = await AsyncStorage.getItem('userId');
    dispatch(market_trends({userid: userid, type: ishowGainer}));
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filteredData = originalData.filter(item =>
        item?.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setMarketData(filteredData);
    } else {
      setMarketData(originalData);
    }
  }, [searchQuery, originalData]);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchAllData();
  }, []);

  const ListHeader = () => {
    return (
      <Text style={styles.header} allowFontScaling={false}>
        {ishowGainer === 'gain' ? 'Gainers' : 'Losers'}
      </Text>
    );
  };
  const onPressBack = () => {
    goBack();
  };
  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader
        centerTitle={ishowGainer === 'gain' ? 'Gainers' : 'Losers'}
        onPressBackArrow={onPressBack}
      />
      <View style={styles.Container}>
        <View style={styles.searchBox}>
          <Image
            alt=""
            resizeMode="contain"
            style={styles.searchIcon}
            source={IMAGES.BOTTOM_TAB_ICON.HomeSearch}
          />
          <TextInput
            allowFontScaling={false}
            style={[
              styles.searchInput,
              {fontSize: searchQuery ? normalizeFont(12) : normalizeFont(12)},
            ]}
            onChangeText={text => setSearchQuery(text)}
            value={searchQuery}
            placeholder={'Search any stock'}
            placeholderTextColor="#4A4A4A"
            keyboardType="default"
          />
        </View>
        <View style={[styles.inRow, styles.iconView]}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              navigation(ROUTE_NAME.VIDEO_PLAYER_SCREEN);
            }}>
            <Image source={IMAGES.BOTTOM_TAB_ICON.YoutubeIcon} style={styles.YoutubeIcon} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => navigation(ROUTE_NAME.ALERT_SCREEN)}
            style={{marginLeft: 10}}>
            <Image source={IMAGES.BOTTOM_TAB_ICON.AlertIcon} style={styles.notificationIcon} />
          </TouchableOpacity>
        </View>
      </View>
      {isLoad ? (
        <Loader />
      ) : (
        <View style={[styleBase.flex1, {backgroundColor: COLORS.PrimaryWhite}]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={marketData}
            renderItem={({item, index}) => (
              <GainerLooserTile item={item} ishowGainer={ishowGainer} index={index} />
            )}
            keyExtractor={(item, index) => index.toString()}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                tintColor={COLORS.blue}
                progressViewOffset={50}
              />
            }
          />
        </View>
      )}
    </MainContainer>
  );
};

export default memo(AllGainerList);
