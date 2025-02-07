import React from 'react';
import { View, Image } from 'react-native';
import styles from './styles';

interface MyComponentProps {
  bannerUrl?: any;
}
const AdvertismentComponent: React.FC<MyComponentProps> = props => {
  const { bannerUrl } = props;
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: bannerUrl?.screen_url }}
        style={[styles.imagestyle, { height: Number(bannerUrl?.height) || 220 }]}
        resizeMode="contain"
      />
    </View>
  );
};

export default React.memo(AdvertismentComponent);
