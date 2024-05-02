import React from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import {styles} from './styles';
import {scaleHeight, scaleWidth} from '../../../Constants/enums/Dimensions';
import IMAGES from '../../../Constants/enums/ImagesEnum';

export default function SearchSectorTile(props: any) {
  
  const {item, index, onSectorSelected} = props;
  return (
    <TouchableOpacity
      onPress={() => onSectorSelected(item)}
      style={[styles.ListBox, {backgroundColor: index % 2 === 0 ? '#FFF' : '#F4F4F4'}]}>
      <View style={{}}>
        <Image
          source={IMAGES.EllipseBlack}
          style={{height: scaleHeight(4), width: scaleWidth(4)}}
        />
      </View>
      <View style={styles.nameBox}>
        <Text style={styles.label} numberOfLines={1} allowFontScaling={false}>
          {item?.label}
        </Text>
      </View>
      <Image
        source={IMAGES.arrowforward}
        style={{height: scaleHeight(32), width: scaleWidth(32)}}
      />
    </TouchableOpacity>
  );
}
