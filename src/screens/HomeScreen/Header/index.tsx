import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {
  COLORS,
  ROUTE_NAME,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  CONSTANT_TEXT,
} from '../../../Constants/enums';
import {navigation} from '../../../Navigation/NavigationService';

const SearchHeader = () => {
  const onPress = () => {
    navigation(ROUTE_NAME.SEARCH_SCREEN);
  };
  return (
    <TouchableOpacity activeOpacity={1} onPress={onPress} style={{flex: 1,height:30,marginTop:-10}}>
      <View style={styles.searchBar}>
        <Image style={styles.imageStyle} source={IMAGES.BOTTOM_TAB_ICON.HomeSearch} />
        <Text style={styles.searchText} allowFontScaling={false}>
          {CONSTANT_TEXT.SEARCH_ANY_STOCKS}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    padding: scaleHeight(10),
    backgroundColor:'#F4F5F7',
    borderColor: '#D6D6D6',
    borderRadius: scaleWidth(14),
    borderWidth: 1,
    marginHorizontal: scaleWidth(8),
    alignItems: 'center',
    height:40
  },
  imageStyle: {
    height: scaleHeight(24),
    width: scaleWidth(24),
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
});
export default memo(SearchHeader);
