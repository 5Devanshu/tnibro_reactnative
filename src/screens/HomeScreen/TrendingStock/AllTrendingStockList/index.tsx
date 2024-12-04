import React, {memo, useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Platform,
  TextInput,
  Image,
  RefreshControl,
} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  COLORS,
  CONSTANT_TEXT,
  normalizeFont,
  scaleWidth,
  styleBase,
} from '../../../../Constants/enums';
import {Loader} from '../../../../Components/Loader';
import MainContainer from '../../../../Components/MainContainer';
import LocationBar from '../../../../Components/BackButton/LocationBar';
import {market_trends} from '../../../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';
import {useDispatch, useSelector} from 'react-redux';
import GainerLooserTile from '../../../../Components/Tiles/GainerLooserTile';
import IMAGES from '../../../../Constants/enums/ImagesEnum';
import styles from './styles';
import TrendingStockTile from '../../../../Components/Tiles/TrendingStockTile';
import HeaderBar from '../../../../Components/BackButton/HeaderBar';
import TitleWithBackBtnHeader from '../../../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../../../Navigation/NavigationService';

interface MyComponentProps {
  route?: any;
}
const AllTrendingStockList: React.FC<MyComponentProps> = ({route}) => {
  const {ishowGainer} = route.params;
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isLoad, ismarket_trendsSuccess} = HomeScreeneData;

  const [originalData, setOriginalData] = useState([]);
  const [marketData, setMarketData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setRefreshing] = React.useState(false);

  const getScreenData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(market_trends({userid: userid, type: ishowGainer}));
    }
  };
  React.useEffect(() => {
    if (isFocused) {
      getScreenData();
    }
  }, [isFocused]);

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
        Trending Stock
      </Text>
    );
  };
  const onPressBack = () => {
    goBack();
  };
  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <View style={styles.Container}>
        {/* <LocationBar showBackIcon /> */}
        <TitleWithBackBtnHeader centerTitle="Top Trending Stocks" onPressBackArrow={onPressBack} />
      </View>
      {isLoad ? (
        <Loader />
      ) : (
        <View
          style={[
            styleBase.flex1,
            {
              backgroundColor: COLORS.PrimaryWhite,
              borderTopRightRadius: scaleWidth(30),
              borderTopLeftRadius: scaleWidth(30),
            },
          ]}>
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
              placeholder={'Search any stocks'}
              placeholderTextColor="#4A4A4A"
              keyboardType="default"
            />
          </View>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={marketData}
            renderItem={({item, index}) => <TrendingStockTile item={item} index={index} />}
            keyExtractor={(item, index) => index.toString()}
            // ListHeaderComponent={ListHeader}
            contentContainerStyle={styles.cardContainer}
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

export default memo(AllTrendingStockList);
