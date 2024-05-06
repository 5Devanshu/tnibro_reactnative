import React from 'react';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import SubscriptionTile from '../Tiles/SubscriptionPlanTile';

interface SubscriptionPlanListProps {
  data: Array<{index: number}>;
}

const SubscriptionPlanList: React.FC<SubscriptionPlanListProps> = ({data}) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={({item}) => <SubscriptionTile item={item} />}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
export default React.memo(SubscriptionPlanList);
