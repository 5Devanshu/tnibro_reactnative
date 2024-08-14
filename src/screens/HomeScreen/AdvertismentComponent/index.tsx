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
      <Text style={styles.txtheader} allowFontScaling={false}>
        RECENT PERFORMANCE OF GREEN SIGNAL
      </Text>
      <Image source={{uri: bannerUrl}} style={styles.imagestyle} resizeMode="cover" />
      <Text style={styles.txt30Days} allowFontScaling={false}>
        Instant Guaranteed <Text style={{fontWeight: '500'}}>Refund Anytime</Text> {'\n'}within 30
        days
      </Text>

      <Text style={styles.txtNoQue} allowFontScaling={false}>
        "No questions will be asked !"
      </Text>
      <View style={styles.mainContainer}>
        <Text style={styles.totalamount} allowFontScaling={false}>
          ₹5499/Year
        </Text>
        <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.linearGradient}>
          <View style={styles.viewContainer}>
            <Text style={styles.txt3499} allowFontScaling={false}>
              ₹3499/Year
            </Text>
          </View>
        </LinearGradient>
      </View>
      <GradientButton
        text="Subscribe Now"
        onPress={onPressButton}
        mainstyle={{marginTop: scaleHeight(10)}}
      />
    </View>
  );
};

export default React.memo(AdvertismentComponent);
