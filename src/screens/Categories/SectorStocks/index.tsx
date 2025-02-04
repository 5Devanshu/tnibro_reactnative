import React, { useEffect } from 'react';
import moment from 'moment';
import { COLORS } from '../../../Constants/enums';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MainContainer from '../../../Components/MainContainer';
import { useDispatch, useSelector } from 'react-redux';
import SectorStockHeader from '../../../Components/Headers/SectorStockHeaders';
import SectorStockList from '../../../Components/FlatList/SectorStockList';
import { getSectorStock } from '../../../apis/Onboarding/SectorStock/SectorStockSlice';
import { goBack, navigation } from '../../../Navigation/NavigationService';
import { Loader } from '../../../Components/Loader';


const SectorStocksScreen: React.FC = ({ route }) => {
  const { Sector } = route.params;
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [stockaName, setStockaName] = React.useState();
  const [ascendingOrder, setAscendingOrder] = React.useState<boolean>(true);
  const SectorStockData = useSelector((state: any) => state.SectorStockSlice);
  const { isSectorStockSuccess, isLoading } = SectorStockData;


  const getSectorStockData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getSectorStock({ userid: userid, sector: Sector?.value })); ///JSON.stringify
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
    goBack();
  };
  const onSelectStock = item => {
    navigation('SearchDetailScreen', {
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
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      {isLoading && <Loader />}
      <SectorStockHeader
        onPressBackArrow={onPressBack}
        Sector={Sector}
        onSortPress={handleSort}
        ascendingOrder={ascendingOrder}
      />
      <SectorStockList stockList={stockaName} onSelectStock={onSelectStock} />
    </MainContainer>
  );
};


export default SectorStocksScreen;
