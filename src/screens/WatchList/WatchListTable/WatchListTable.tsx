import React from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';

const WatchListTable = ({navigation}) => {
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <View style={{marginHorizontal: 30, marginTop: 40, backgroundColor: '#fff'}}>
        <View>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
          </TouchableOpacity>
        </View>
        <Text></Text>
      </View>
    </View>
  );
};
export default WatchListTable;
