import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ActivityIndicator} from 'react-native';
import moment from 'moment';
import {scaleHeight, scaleWidth} from '../../../Constants/enums';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MainContainer from '../../../Components/MainContainer';
import {useDispatch, useSelector} from 'react-redux';
import SectorStockHeader from '../../../Components/Headers/SectorStockHeaders';
import SectorStockList from '../../../Components/FlatList/SectorStockList';
import {getSectorStock} from '../../../apis/Onboarding/SectorStock/SectorStockSlice';
import {postSearchDetail} from '../../../apis/Onboarding/SearchSlice';

const SectorStocksScreen: React.FC = ({navigation, route}) => {
  const {Sector} = route.params;
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [stockaName, setStockaName] = React.useState();
  const [ascendingOrder, setAscendingOrder] = React.useState<boolean>(true);
  const SectorStockData = useSelector((state: any) => state.SectorStockSlice);
  const {isSectorStockSuccess, isSectorStockError, isLoading} = SectorStockData;

  const searchDate = new Date();
  const formattedDate = moment(searchDate).format('YYYY-MM-DDTHH:mm:ss');

  const getSectorStockData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getSectorStock({userid: userid, sector: Sector?.value})); ///JSON.stringify
    }
  };
  React.useEffect(() => {
    if (isFocused) getSectorStockData();
  }, [isFocused]);

  useEffect(() => {
    if (isSectorStockSuccess) {
      setStockaName(isSectorStockSuccess);
    }
  }, [isSectorStockSuccess]);

  const onPressBack = () => {
    navigation.goBack();
  };
  const onSelectStock = item => {
    dispatch(
      postSearchDetail({symbol: item?.name, segment: item?.segment, timeframe: formattedDate}),
    );
    navigation.navigate('SearchDetailScreen', {
      symbol: item?.name,
      segment: item?.segment,
    });
  };
  const handleSort = () => {
    const sorted = [...stockaName].sort((a, b) =>
      ascendingOrder ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
    );
    setStockaName(sorted);
    setAscendingOrder(!ascendingOrder); // Toggle the order for the next click
  };
  return (
    <MainContainer bgColor="#fff">
      <View style={styles.mainContainer}>
        {isLoading ? (
          <View style={styles.ActivityIndicator}>
            <ActivityIndicator size="large" color={'blue'} />
          </View>
        ) : (
          <>
            <SectorStockHeader
              onPressBackArrow={onPressBack}
              Sector={Sector}
              onSortPress={handleSort}
              ascendingOrder={ascendingOrder}
            />
            <SectorStockList stockList={stockaName} onSelectStock={onSelectStock} />
          </>
        )}
      </View>
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingTop: scaleHeight(17),
  },
  ActivityIndicator: {
    marginTop: scaleHeight(26),
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});

export default SectorStocksScreen;
