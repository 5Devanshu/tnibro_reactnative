import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {scaleHeight} from '../../Constants/enums/Dimensions';
import MainContainer from '../../Components/MainComponent';
import SearchInputWithBackBtn from './SearchInputWithBackBtn';
import SearchSectorList from '../../Components/FlatList/SearchSectorList';

type DataType = {index: string; label: string; value: string};

const CategoriesScreen: React.FC = ({navigation, route}) => {
  const initialData: DataType[] = [
    {index: '2', label: 'Healthcare', value: 'healthcare'},
    {index: '3', label: 'Commodities', value: 'commodities'},
    {index: '4', label: 'Metal', value: 'metal'},
    {index: '5', label: 'Auto', value: 'auto'},
    {index: '6', label: 'FMCG', value: 'fmcg'},
    {index: '7', label: 'Oil & Gas', value: 'oils%26gas'},
    {index: '8', label: 'Finance', value: 'finance'},
    {index: '9', label: 'Bank', value: 'bank'},
    {index: '10', label: 'IT', value: 'IT'},
    {index: '11', label: 'Industrials', value: 'industrials'},
    {index: '12', label: 'Pharmaceuticals', value: 'pharmaceuticals'},
    {index: '13', label: 'Textiles', value: 'textiles'},
    {index: '14', label: 'Real Estate', value: 'real%26estate'},
    {index: '15', label: 'Media', value: 'media'},
    {index: '16', label: 'Hotels', value: 'hotels'},
    {index: '17', label: 'Miscellaneous', value: 'miscellaneous'},
    {index: '18', label: 'Telecom', value: 'telecom'},
    {index: '19', label: 'Metals', value: 'metals'},
    {index: '20', label: 'Ethanol', value: 'ethanol'},
    {index: '21', label: 'Sugar', value: 'sugar'},
  ];
  const [data, setData] = React.useState<DataType[]>(initialData);
  const [searchText, setSearchText] = React.useState<string>('');
  const [ascendingOrder, setAscendingOrder] = React.useState<boolean>(true);

  const handleSort = () => {
    const sorted = [...data].sort((a, b) =>
      ascendingOrder ? a.label.localeCompare(b.label) : b.label.localeCompare(a.label),
    );
    setData(sorted);
    setAscendingOrder(!ascendingOrder); // Toggle the order for the next click
  };
  const handleSearch = (text: string) => {
    setSearchText(text);
    const filteredData = initialData.filter(item =>
      item.label.toLowerCase().includes(text.toLowerCase()),
    );
    setData(filteredData);
  };

  const clearSearchText = () => {
    setSearchText('');
    setData(initialData);
  };
  const onPressBack = () => {
    navigation.goBack();
  };
  const onSectorSelected = item => {
    navigation.navigate('SectorStocksScreen', {Sector: item});
  };

  return (
    <MainContainer bgColor="#DFFFE8">
      <View style={styles.mainContainer}>
        <SearchInputWithBackBtn
          value={searchText}
          onChangeText={handleSearch}
          onPressCross={clearSearchText}
          onPressBackArrow={onPressBack}
          onSortPress={handleSort}
          ascendingOrder={ascendingOrder} // Pass the sorting order to the component
        />
        {/* {loading ? (
          <View style={styles.ActivityIndicator}>
            <ActivityIndicator size="large" />
          </View>
        ) : ( */}
        <SearchSectorList data={data} onSectorSelected={onSectorSelected} />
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
  },
});

export default CategoriesScreen;
