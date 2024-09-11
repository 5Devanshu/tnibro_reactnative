import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList, Image, TouchableOpacity} from 'react-native';
import SortingDropdown from '../SortingDropdown'; // Import the Dropdown component
import {useSelector} from 'react-redux';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import OpenTradeTile from '../OpenTradeTile'; // Import the new OpenTradeTile component
import {sortAllData, sortingData} from '../sortUtils'; // Import the sorting utility function
import {Loader} from '../../../Components/Loader';

const GreenSignalTrade = () => {
  const [selectedSort, setSelectedSort] = useState('all');
  const [sortedData, setSortedData] = useState([]); // sorted data
  const [listOpnedata, setListOpenData] = useState(['']); //main data listing
  const [sortDirection, setSortDirection] = useState<any>('asc');

  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isOpenTradeSuccess, isLoads} = HomeScreeneData;

  useEffect(() => {
    setListOpenData(isOpenTradeSuccess[0]?.data);
    if (selectedSort === 'all') {
      setSortedData(isOpenTradeSuccess[0]?.data);
    }
  }, [isOpenTradeSuccess]);

  const handleDropdown = data => {
    setSortDirection('asc'); /// sorting direction
    setSelectedSort(data?.value); /// state dropdown value
    const sorted = sortAllData(data?.value, listOpnedata, 'asc'); // Default to 'asc' when a new column is selected
    setSortedData(sorted);
  };

  const handlesortDirection = () => {
    const newDirection = sortDirection === 'asc' ? 'desc' : 'asc';

    setSortDirection(newDirection);
    const sorted = sortAllData(selectedSort, listOpnedata, newDirection); // Sort based on new direction
    setSortedData(sorted);
  };

  return (
    <View style={styles.container}>
      {isLoads && <Loader />}
      <View style={styles.sortcontainer}>
        <SortingDropdown
          data={sortingData}
          setSelectedValue={setSelectedSort}
          Value={selectedSort}
          title="Sort By"
          onSelect={value => {
            handleDropdown(value);
          }}
        />
        <TouchableOpacity onPress={handlesortDirection}>
          <Image source={IMAGES.Arrow} style={{height: 30, width: 30, marginRight: 25}} />
        </TouchableOpacity>
      </View>
      <View style={styles.selectedValueContainer}>
        <FlatList
          // data={selectedSort === 'all' ? isOpenTradeSuccess?.[0]?.data : sortedData} // Show all or sorted data
          data={sortedData} // Show all or sorted data
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => <OpenTradeTile item={item} />}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 22,
  },
  sortcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedValueContainer: {
    marginTop: 19,
  },
});

export default React.memo(GreenSignalTrade);
