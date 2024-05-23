import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {COLORS, ROUTE_NAME, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import {navigation} from '../../../Navigation/NavigationService';

const SearchHeader = () => {
  const onPress = () => {
    navigation(ROUTE_NAME.SEARCH_SCREEN);
  };
  return (
    <View style={styles.coverContainer}>
      <View style={styles.searchBar}>
        <TouchableOpacity
          style={styles.inRow}
          // hitSlop={styles.hitSlopStyle}
          activeOpacity={1}
          onPress={onPress}>
          <Image style={styles.imageStyle} source={IMAGES.BOTTOM_TAB_ICON.HomeSearch} />
          <Text style={styles.searchText}>{'Search any stock, (E.g: AXIS BANK)...'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  coverContainer: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
    marginTop: scaleHeight(20),
    marginBottom: scaleHeight(20),
  },
  searchBar: {
    padding: scaleHeight(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D6D6D6',
    borderRadius: 41,
  },
  imageStyle: {
    height: scaleHeight(15),
    width: scaleWidth(15),
    tintColor: '#878787',
  },
  searchText: {
    fontSize: normalizeFont(12),
    color: '#878787',
    fontWeight: '400',
    left: scaleWidth(10),
  },
  inRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  hitSlopStyle: {
    top: 50,
    bottom: 30,
    left: 50,
    right: 90,
  },
});
export default memo(SearchHeader);
