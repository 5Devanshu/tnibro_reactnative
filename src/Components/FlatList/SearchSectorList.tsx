import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import SearchSectorEmpty from '../../Components/EmptyListView/SearchSectorEmpty';
import SearchSectorTile from '../Tiles/SearchSectorTile';

interface SearchSectorListProps {
  data: Array<{index: number /* Add any other properties based on your actual data structure */}>;
  onSectorSelected: (index: number) => void;
}

const SearchSectorList: React.FC<SearchSectorListProps> = ({data, onSectorSelected}) => {
 
  return (
    <View style={styles.container}>
      <View style={styles.ListBox}>
        <FlatList
          data={data}
          style={styles.nameBox}
          keyExtractor={item => item.index.toString()}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => <SearchSectorEmpty />}
          renderItem={({item, index}) => (
            <SearchSectorTile item={item} index={index} onSectorSelected={onSectorSelected} />
          )}
        />
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: '#fff',
  },
  ListBox: {
    marginHorizontal: scaleWidth(20),
    borderColor: '#E8E8E8',
    borderWidth: 1,
    height: '70%',
    borderRadius: scaleWidth(20),
    backgroundColor: '#fff',
    marginTop: scaleHeight(16),
  },
  nameBox: {
    backgroundColor: '#fff',
    marginTop: scaleHeight(15),
    marginBottom: scaleHeight(15),
  },
});

export default SearchSectorList;
