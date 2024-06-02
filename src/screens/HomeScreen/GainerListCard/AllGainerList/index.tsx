import React, {memo, useEffect, useState} from 'react';
import {View, Text, FlatList, StyleSheet, Platform, TextInput, Image} from 'react-native';
import {Loader} from '../../../../Components/Loader';
import MainContainer from '../../../../Components/MainContainer';
import LocationBar from '../../../../Components/BackButton/LocationBar';
import {
  COLORS,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  styleBase,
} from '../../../../Constants/enums';
import {market_trends} from '../../../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FONTS from '../../../../Constants/enums/Fonts';
import GainerLooserTile from '../../../../Components/Tiles/GainerLooserTile';
import IMAGES from '../../../../Constants/enums/ImagesEnum';

interface MyComponentProps {
  route?: any;
}
const AllGainerList: React.FC<MyComponentProps> = ({route}) => {
  const {ishowGainer} = route.params;

  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);

  const {isLoad, ismarket_trendsSuccess} = HomeScreeneData;
  const [originalData, setOriginalData] = useState([]);
  const [marketData, setMarketData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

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
    }
  }, [ismarket_trendsSuccess?.response]);
  const ListHeader = () => {
    return (
      // <View style={styles.header}>
      <Text style={styles.header} allowFontScaling={false}>
        {ishowGainer === 'gain' ? 'Gainers' : 'Loser'}
      </Text>
      // </View>
    );
  };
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
  return (
    <MainContainer bgColor={COLORS.PrimaryWhite}>
      <View style={styles.Container}>
        <LocationBar showBackIcon />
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
            placeholder="Search any stock(E.g:AXIS BANK)..."
            placeholderTextColor="gray"
            keyboardType="default"
          />
        </View>
      </View>
      {isLoad ? (
        <Loader />
      ) : (
        <View style={[styleBase.flex1, {backgroundColor: COLORS.PrimaryWhite}]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={marketData}
            renderItem={({item}) => <GainerLooserTile item={item} ishowGainer={ishowGainer} />}
            keyExtractor={(item, index) => index.toString()}
            ListHeaderComponent={ListHeader}
          />
        </View>
      )}
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  Container: {
    marginTop: Platform.OS === 'android' ? scaleHeight(10) : 0,
  },
  header: {
    marginTop: scaleHeight(2),
    marginBottom: scaleHeight(20),
    marginLeft: scaleWidth(25),
    color: '#2C362C',
    fontSize: normalizeFont(17),
    fontFamily: FONTS.RobotoBold,
  },
  searchBox: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scaleWidth(25),
    paddingHorizontal: scaleWidth(8),
    marginTop: scaleHeight(20),
    marginBottom: scaleHeight(20),
    padding: Platform.OS === 'ios' ? scaleHeight(12) : scaleHeight(0),
    borderWidth: 1,
    borderColor: '#D6D6D6',
    borderRadius: 30,
    ...Platform.select({
      ios: {},
      android: {
        height: scaleHeight(44),
      },
    }),
  },
  searchIcon: {
    height: scaleHeight(15),
    width: scaleWidth(15),
    marginRight: 10,
    tintColor: '#878787',
  },
  searchInput: {
    flex: 1,
    fontSize: normalizeFont(12),
    color: '#878787',
    fontWeight: '400',
  },
});
export default memo(AllGainerList);
