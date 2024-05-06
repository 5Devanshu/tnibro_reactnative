import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {COLORS} from '../../Constants/enums/colorsEnum';
import {
  dynamicSize,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../../Constants/enums/Dimensions';

interface SectorStockHeaderProps {
  onPressBackArrow: () => void;
  Sector: any;
  onSortPress: () => void;
  ascendingOrder: boolean;
}

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: scaleWidth(20),
  },
  DataTitle: {
    marginTop: dynamicSize(28),
    fontSize: normalizeFont(25),
    color: COLORS.Black,
    fontWeight: '700',
  },
  hitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIconstyle: {
    alignSelf: 'flex-start',
  },
  backIcon: {
    height: scaleHeight(30),
    width: scaleWidth(30),
  },
  sorting_container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: scaleWidth(8),
    borderColor: '#E5E6ED',
    borderWidth: 1,
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(8),
    backgroundColor: '#fff',
    marginTop: scaleHeight(11),
    marginBottom: scaleHeight(17),
    flexWrap: 'wrap',
  },
  sortIcon: {
    width: scaleWidth(30),
    height: scaleHeight(30),
  },
});

const SectorStockHeader: React.FC<SectorStockHeaderProps> = ({
  onPressBackArrow,
  Sector,
  onSortPress,
  ascendingOrder,
}) => {
  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPressBackArrow}
        hitSlop={styles.hitSlop}
        style={styles.backIconstyle}>
        <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
      </TouchableOpacity>
      <Text style={styles.DataTitle} allowFontScaling={false}>
        {Sector.label}
      </Text>
      <View style={{alignItems: 'flex-start'}}>
        <TouchableOpacity activeOpacity={1} onPress={onSortPress} style={styles.sorting_container}>
          <Image
            source={ascendingOrder ? IMAGES.Sorting_Down : IMAGES.Sorting_Up}
            style={styles.sortIcon}
            resizeMode="contain"
          />
          <Text style={{color: '#000', fontSize: normalizeFont(10)}} allowFontScaling={false}>
            Sorting
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default  React.memo(SectorStockHeader);
