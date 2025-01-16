import React from 'react';
import {View, Image, Dimensions, Text} from 'react-native';
import {TAB_BAR_NAME} from '../../../Constants/enums';
import styles from './styles';
import {navigation} from '../../../Navigation/NavigationService';

interface MyComponentProps {
  bannerUrl?: any;
}
const AdvertismentComponent: React.FC<MyComponentProps> = props => {
  const {width, height} = Dimensions.get('window');
  const {bannerUrl} = props;

  // const onPressButton = () => {
  //   navigation(TAB_BAR_NAME.SUBSCRIPTION);
  // };
  return (
    <View style={styles.container}>
      <Image
        source={{uri: bannerUrl?.screen_url}}
        style={[styles.imagestyle, {height: Number(bannerUrl?.height) || 220}]}
        resizeMode="contain"
      />
    </View>
  );
};

export default React.memo(AdvertismentComponent);
