import React, {memo, useEffect, useState} from 'react';
import {View, Text, Image} from 'react-native';
import {scaleHeight, TAB_BAR_NAME} from '../../../Constants/enums';
import styles from './styles';
import {useSelector} from 'react-redux';
import GradientButton from '../../../Components/Button/GradientButton';
import {navigation} from '../../../Navigation/NavigationService';
import LinearGradient from 'react-native-linear-gradient';

interface MyComponentProps {}
const AdvertismentComponent: React.FC<MyComponentProps> = () => {
  const [bannerUrl, setBannerUrl] = useState(null);
  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isAdvertisementBannerSuccess} = HomeScreeneData;
  const currentScreen = 'home_advertisment';

  useEffect(() => {
    const banner =
      isAdvertisementBannerSuccess &&
      isAdvertisementBannerSuccess?.response?.data.find(b => b.screen_name === currentScreen);
    if (banner) {
      setBannerUrl(banner?.screen_url);
    }
  }, [isAdvertisementBannerSuccess]);

  const onPressButton = () => {
    navigation(TAB_BAR_NAME.SUBSCRIPTION);
  };
  return (
    <View style={styles.container}>
      <Image source={{uri: bannerUrl}} style={styles.imagestyle} resizeMode="cover" />
    </View>
  );
};

export default React.memo(AdvertismentComponent);
