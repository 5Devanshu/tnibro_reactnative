import React from 'react';
import {FlatList, View, Text, TouchableOpacity, Platform} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';

const UpgradePlanList = ({data}) => {
  // console.log('data', data);

  const RenderData: React.FC = ({item}) => {
    console.log('item', item);
    return (
      <TouchableOpacity
        style={{
          marginBottom: 24,
          backgroundColor: '#FFF',
          paddingVertical: scaleHeight(12),
          borderRadius: scaleWidth(12),
          ...Platform.select({
            ios: {
              shadowColor: '#000',
              shadowOpacity: 0.3,
              shadowRadius: 2,
              shadowOffset: {
                height: 4,
                width: -2,
              },
            },
            android: {
              elevation: 20,
              shadowColor: 'red',
            },
          }),
        }}>
        <View style={{marginHorizontal: 42}}>
          <Text
            style={{
              color: COLORS.Black,
              fontSize: normalizeFont(22),
              fontWeight: '500',
            }}>
            ₹{item?.price}/{item?.quantity} alerts
          </Text>
          <Text
            style={{
              color: '#4E4E4E',
              fontSize: normalizeFont(10),
              fontWeight: '300',
              marginTop: scaleHeight(8),
            }}>
            {item?.description}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{flex: 1}}>
      <FlatList data={data} renderItem={({item}) => <RenderData item={item} />} />
      {/* renderItem={({item}) => <SubscriptionTile item={item} />} */}
    </View>
  );
};
export default UpgradePlanList;
