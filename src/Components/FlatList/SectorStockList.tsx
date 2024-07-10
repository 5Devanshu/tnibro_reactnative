import React from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  styleBase,
} from '../../Constants/enums';
import IMAGES from '../../Constants/enums/ImagesEnum';
import SectorStockEmpty from '../EmptyListView/SectorStockEmpty';
import FONTS from '../../Constants/enums/Fonts';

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
        style={[styles.ListBox]}
        activeOpacity={1}>
        <View style={styles.inRow}>
          <View style={styleBase.inRow}>
            <Text style={styles.label} allowFontScaling={false}>
              {item?.name}
            </Text>
            {item?.isStar === true && <Image source={IMAGES.STAR_ICON} style={styles.starStyle} />}
          </View>
          <Text style={styles.currentPrice} allowFontScaling={false}>
            ₹{item?.close}
          </Text>
        </View>
        <View style={[styleBase.inRow, styleBase.spaceBetween]}>
          <Text style={styles.Companyname} allowFontScaling={false}>
            {item?.company_name}
          </Text>
          <Text
            allowFontScaling={false}
            style={[
              styles.valuePct,
              {color: parseFloat(item?.pChange) >= 0 ? '#339502' : '#FD3730'},
            ]}>
            {item?.pChange}%
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={{flex: 1}}>
      <FlatList
        data={stockList}
        style={{
          marginHorizontal: scaleWidth(20),
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => <SectorStockEmpty />}
        renderItem={({item}) => <SectorStockTile item={item} onSelectStock={onSelectStock} />}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  inRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ListBox: {
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(10),
    marginBottom: scaleHeight(23),
    borderRadius: scaleWidth(8),
    borderWidth: 0.5,
    borderColor: '#9C9C9C',
    backgroundColor: '#fff',
  },
  valuePct: {
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoRegular,
  },
  label: {
    color: '#3D3D3D',
    fontSize: normalizeFont(17),
    marginLeft: dynamicSize(11),
    fontFamily: FONTS.RobotoRegular,
  },
  starStyle: {
    height: scaleHeight(18),
    width: scaleWidth(18),
    marginLeft: scaleWidth(5),
  },
  currentPrice: {
    color: '#2C362C',
    fontSize: normalizeFont(22),
    fontFamily: FONTS.RobotoMedium,
  },
  Companyname: {
    color: '#818181',
    fontSize: normalizeFont(11),
    fontWeight: '400',
    marginLeft: dynamicSize(11),
    fontFamily: FONTS.RobotoRegular,
  },
});
export default React.memo(SectorStockList);
