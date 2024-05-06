import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';

// const SubscriptionTile: React.FC = ({item}) => (
//   <View style={styles.planContainer}>
//     <Image source={IMAGES.tickicon_Image} style={styles.tickIcon} />
//     <Text style={styles.PremiumPlan}>{item}</Text>
//   </View>
// );
const SubscriptionTile: React.FC = ({item}) => {
  return (
    <View style={styles.planContainer}>
      <Image source={IMAGES.tickicon_Image} style={styles.tickIcon} />
      <Text style={styles.PremiumPlan} allowFontScaling={false}>
        {item}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  planContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  tickIcon: {
    height: scaleHeight(12),
    width: scaleWidth(12),
  },
  PremiumPlan: {
    marginLeft: scaleWidth(13),
    fontSize: normalizeFont(14),
    fontWeight: '500',
    lineHeight: scaleHeight(24.734),
    color: '#2B2B2B',
  },
});
export default React.memo(SubscriptionTile);
