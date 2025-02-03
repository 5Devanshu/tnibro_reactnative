import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { COLORS, scaleHeight } from '../../Constants/enums';
import MainContainer from '../../Components/MainContainer';
import SearchInputWithBackBtn from './SearchInputWithBackBtn';
import SearchSectorList from '../../Components/FlatList/SearchSectorList';
import UserGuideModal from '../../Components/Modal/UserGuideModal';
import { getTinymce } from '../../apis/Onboarding/TinymceApi/TinymceSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import { getScreenerData } from '../../apis/Onboarding/dashboardTabDataSlice';
import { goBack } from '../..//Navigation/NavigationService';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';

type DataType = { index: string; label: string; value: string };

const CategoriesScreen: React.FC = ({ navigation, route }) => {
  const initialData: DataType[] = [
    { index: '1', label: 'Agro', value: 'agro' },
    { index: '2', label: 'Agrochemicals', value: 'agrochemicals' },
    { index: '3', label: 'Apparel', value: 'apparel' },
    { index: '4', label: 'Auto', value: 'auto' },
    { index: '5', label: 'Bank', value: 'bank' },
    { index: '6', label: 'Batteries', value: 'batteries' },
    { index: '7', label: 'Beverages', value: 'beverages' },
    { index: '8', label: 'Breweries', value: 'breweries' },
    { index: '9', label: 'Cement', value: 'cement' },
    { index: '10', label: 'Chemicals', value: 'chemicals' },
    { index: '11', label: 'Commodities', value: 'commodities' },
    { index: '12', label: 'Construction', value: 'construction' },
    { index: '13', label: 'Diversified', value: 'diversified' },
    { index: '14', label: 'Education', value: 'education' },
    { index: '15', label: 'Electricals', value: 'electricals' },
    { index: '16', label: 'Electronics', value: 'electronics' },
    { index: '17', label: 'Ethanol', value: 'ethanol' },
    { index: '18', label: 'Finance', value: 'finance' },
    { index: '19', label: 'FMCG', value: 'fmcg' },
    { index: '20', label: 'Glass', value: 'glass' },
    { index: '21', label: 'Healthcare', value: 'healthcare' },
    { index: '22', label: 'Hotels', value: 'hotels' },
    { index: '23', label: 'Industrials', value: 'industrials' },
    { index: '24', label: 'IT', value: 'IT' },
    { index: '25', label: 'Jewellery', value: 'jewellery' },
    { index: '26', label: 'Logistics', value: 'logistics' },
    { index: '27', label: 'Machinery', value: 'machinery' },
    { index: '28', label: 'Maharatna Company', value: 'maharatna' },
    { index: '29', label: 'Media', value: 'media' },
    { index: '30', label: 'Metal', value: 'metal' },
    { index: '31', label: 'Miniratna Company', value: 'miniratna' },
    { index: '32', label: 'Miscellaneous', value: 'miscellaneous' },
    { index: '33', label: 'Navratna Company', value: 'navratna' },
    { index: '34', label: 'Oil & Gas', value: 'oil&gas' },
    { index: '35', label: 'Packaging', value: 'packaging' },
    { index: '36', label: 'Paints', value: 'paints' },
    { index: '37', label: 'Petrochemicals', value: 'petrochemicals' },
    { index: '38', label: 'Pharmaceuticals', value: 'pharmaceuticals' },
    { index: '39', label: 'Power', value: 'power' },
    { index: '40', label: 'PSU', value: 'psu' },
    { index: '41', label: 'Publishing', value: 'publishing' },
    { index: '42', label: 'Ratings', value: 'ratings' },
    { index: '43', label: 'Real Estate', value: 'real&estate' },
    { index: '44', label: 'Renewable', value: 'renewable' },
    { index: '45', label: 'Retail', value: 'retail' },
    { index: '46', label: 'Rubber', value: 'rubber' },
    { index: '47', label: 'Shipbuilding', value: 'shipbuilding' },
    { index: '48', label: 'Sugar', value: 'sugar' },
    { index: '49', label: 'Telecom', value: 'telecom' },
    { index: '50', label: 'Textiles', value: 'textiles' },
    { index: '51', label: 'Trading', value: 'trading' },
    { index: '52', label: 'Tyres', value: 'tyres' },
    { index: '53', label: 'Utilities', value: 'utilities' },
  ];

  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const { isTinymceSuccess } = TinymceData;

  const dashboardTabData = useSelector((state: any) => state.dashboardTabData);
  const { isScreenerDataSuccess, isloading } = dashboardTabData;

  const [data, setData] = React.useState<DataType[]>([]); /// use for show all list
  const [searchText, setSearchText] = React.useState<string>('');
  const [ascendingOrder, setAscendingOrder] = React.useState<boolean>(true); // toggle for shorting icon
  const [userGuideModalVisible, setuserGuideModalVisible] = React.useState(false); // show tinymce Modal

  const [tinymcedata, setTinymceData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);

  const getSectoreData = async () => {
    dispatch(getScreenerData());
  };
  React.useEffect(() => {
    if (isFocused) getSectoreData();
  }, [isFocused]);

  useEffect(() => {
    setData(isScreenerDataSuccess?.response?.sector);
  }, [isScreenerDataSuccess]);

  const handleSort = () => {
    const sorted = [...data].sort((a, b) =>
      ascendingOrder ? a.label.localeCompare(b.label) : b.label.localeCompare(a.label),
    );
    setData(sorted);
    setAscendingOrder(!ascendingOrder); // Toggle the order for the next click
  };
  const handleSearch = (text: string) => {
    setSearchText(text);
    const filteredData = isScreenerDataSuccess?.response?.sector.filter(item =>
      item.label.toLowerCase().includes(text.toLowerCase()),
    );
    setData(filteredData);
  };

  const clearSearchText = () => {
    setSearchText('');
    setData(isScreenerDataSuccess?.response?.sector);
  };
  const onPressBack = () => {
    goBack();
  };
  const onSectorSelected = item => {
    navigation.navigate('SectorStocksScreen', { Sector: item });
  };

  const getTinymceData = async () => {
    dispatch(getTinymce({ screen_name: 'categories' }));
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

  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader centerTitle="Sector/Categories" onPressBackArrow={onPressBack} />
      <View style={styles.mainContainer}>
        {isloading ? (
          <View style={styles.ActivityIndicator}>
            <ActivityIndicator size="large" color={'blue'} />
          </View>
        ) : (
          <>
            <SearchInputWithBackBtn
              value={searchText}
              onChangeText={handleSearch}
              onPressCross={clearSearchText}
              onSortPress={handleSort}
              ascendingOrder={ascendingOrder} // Pass the sorting order to the component
            />
            <View style={{ flex: 1 }}>
              <SearchSectorList data={data} onSectorSelected={onSectorSelected} />
            </View>
          </>
        )}
      </View>
      {tinymcedata[0]?.screen_content && <UserGuideModal
        visible={userGuideModalVisible}
        onClose={userGuidCloseModal}
        text_content={tinymcedata[0]?.screen_content}
      />}
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  ActivityIndicator: {
    marginTop: scaleHeight(26),
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});

export default React.memo(CategoriesScreen);
