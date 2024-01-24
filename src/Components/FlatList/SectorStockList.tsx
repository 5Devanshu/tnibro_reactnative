import React from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { dynamicSize, normalizeFont, scaleHeight, scaleWidth } from '../../Constants/enums';
import IMAGES from '../../Constants/enums/ImagesEnum';
import SectorStockEmpty from '../EmptyListView/SectorStockEmpty';

interface SectorStockListProps {
  stockList: Array<{index: number}>;
  onSelectStock: (index: number) => void;
}

const SectorStockList: React.FC<SectorStockListProps> = ({stockList, onSelectStock}) => {
  const SectorStockTile: React.FC = (props: any) => {
    const {item, onSelectStock} = props;
    return (
      <TouchableOpacity
        onPress={() => onSelectStock(item)}
        style={[styles.ListBox, {backgroundColor: '#FFF'}]}>
        <View style={{}}>
          <Image
            source={IMAGES.EllipseBlack}
            style={{height: scaleHeight(4), width: scaleWidth(4)}}
          />
        </View>
        <View style={{marginLeft: dynamicSize(11), alignSelf: 'center', width: '80%'}}>
          <Text style={styles.label}>{item.name}</Text>
        </View>
        <Image
          source={IMAGES.arrowforward}
          style={{height: scaleHeight(32), width: scaleWidth(32)}}
        />
      </TouchableOpacity>
    );
  };
  return (
    <View style={{flex: 1}}>
      <FlatList
        data={stockList}
        style={{marginHorizontal: scaleWidth(20)}}
        // keyExtractor={item => item.index.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => <SectorStockEmpty />}
        renderItem={({item}) => <SectorStockTile item={item} onSelectStock={onSelectStock} />}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  // container: {
  //   height: '100%',
  //   backgroundColor: '#fff',
  // },
  // ListBox: {
  //   marginHorizontal: scaleWidth(20),
  //   borderColor: '#E8E8E8',
  //   borderWidth: 1,
  //   height: '70%',
  //   borderRadius: scaleWidth(20),
  //   backgroundColor: '#fff',
  //   marginTop: scaleHeight(16),
  // },
  // nameBox: {
  //   backgroundColor: '#fff',
  //   marginTop: scaleHeight(15),
  //   marginBottom: scaleHeight(15),
  // },
  ListBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(10),
    marginBottom: scaleHeight(24),
    borderRadius: 8,
  },
  label: {
    color: '#3D3D3D',
    fontSize: normalizeFont(17),
    fontWeight: '400',
  },
});
export default SectorStockList;
