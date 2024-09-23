import React, {useEffect, useState} from 'react';
import {View, StyleSheet, FlatList, Image, TouchableOpacity, Text} from 'react-native';
import SortingDropdown from '../SortingDropdown'; // Import the Dropdown component
import {useSelector} from 'react-redux';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import OpenTradeTile from '../OpenTradeTile'; // Import the new OpenTradeTile component
import {sortAllData, sortingData} from '../sortUtils'; // Import the sorting utility function
import {Loader} from '../../../Components/Loader';
import {COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../../Constants/enums';
import FONTS from '../../../Constants/enums/Fonts';

const RedAlertTrade = () => {
  const [selectedSort, setSelectedSort] = useState('all');
  const [sortedData, setSortedData] = useState([]); // sorted data
  const [listOpnedata, setListOpenData] = useState(['']); //main data listing
  const [sortDirection, setSortDirection] = useState<any>('asc');

  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isOpenTradeRedAlertSuccess, isLoads} = HomeScreeneData;

  useEffect(() => {
    setListOpenData(isOpenTradeRedAlertSuccess[0]?.data);
    if (selectedSort === 'all') {
      setSortedData(isOpenTradeRedAlertSuccess[0]?.data);
    }
  }, [isOpenTradeRedAlertSuccess]);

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
  const renderEmpty = () => {
    return (
      <View style={styleBase.emptyContainer}>
        <Text allowFontScaling={false} style={styles.emptytexthead}>
          No Data Available Yet
        </Text>
        <Text style={styles.emptytexttitle} allowFontScaling={false}>
          "No records found at this moment. Stay tuned for updates!"
        </Text>
      </View>
    );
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
          <Image
            source={IMAGES.sortingicon}
            style={{
              height: scaleHeight(20),
              width: scaleWidth(28),
              marginRight: scaleWidth(25),
            }}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.selectedValueContainer}>
        <FlatList
          data={sortedData} // Show all or sorted data
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => <OpenTradeTile item={item} />}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={renderEmpty}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: scaleHeight(22),
  },
  sortcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedValueContainer: {
    marginTop: scaleHeight(19),
    flex: 1,
  },
  emptytexthead: {
    color: COLORS.Black,
    fontSize: normalizeFont(25),
    marginTop: scaleHeight(200),
    fontFamily: FONTS.RobotoBlack,
  },
  emptytexttitle: {
    color: COLORS.Black,
    fontSize: normalizeFont(15),
    marginTop: scaleHeight(10),
    alignSelf: 'center',
    textAlign: 'center',
    fontFamily: FONTS.RobotoRegular,
  },
});

export default React.memo(RedAlertTrade);
