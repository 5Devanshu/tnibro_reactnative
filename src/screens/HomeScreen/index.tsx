import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  BackHandler,
  Alert,
  Linking,
  Platform,
  Image,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import Header from './Header';
import LocationBar from '../../Components/BackButton/LocationBar';
import { COLORS, CONSTANT_TEXT, scaleHeight, styleBase, TAB_BAR_NAME } from '../../Constants/enums';
import CategoryList from './Categories';
import IndicesList from './IndicesList';
import BannerCarousel from './Banner';
import GainerListCard from './GainerListCard';
import NewsListCard from './NewsListCard';
import TrendingStock from './TrendingStock';
import VideoPlayerHomeCpmp from './VideoPlayerScreen/VideoPlayerHomeCpmp';
import styles from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  advertisement_Banner,
  getHomeScreen,
  home_stock_screen,
} from '../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';
import { Loader } from '../../Components/Loader';
import TinymceDataComp from './TinymceDataComp';
import VersionCheck from 'react-native-version-check';
import VideoModal from '../../Components/VideoModal';
import AdvertismentComponent from './AdvertismentComponent/index';
import UserGuideModal from '../../Components/Modal/UserGuideModal';
import { getTinymce } from '../../apis/Onboarding/TinymceApi/TinymceSlice';
import DeviceInfo from 'react-native-device-info';
import { uploadFcmToken } from '../../apis/Onboarding/authenticationSlice';
import AdsContainer from './AdsContainer';
import IMAGES from '../../Constants/enums/ImagesEnum';
// import {navigation} from '../../Navigation/NavigationService';

const HomeScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {
    isLoading,
    ishomeScreemSuccess,
    ishomeScreenError,
    ishome_stockSuccess,
    isAdvertisementBannerSuccess,
  } = HomeScreeneData;
  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const { isSubscribed, isPremiumUser } = paymentData;
  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const { isTinymceSuccess } = TinymceData;

  const [newsData, setNewsData] = useState([]);
  const [topGainers, setTopGainers] = useState([]);
  const [topLooser, setTopLooser] = useState([]);
  const [IndicesData, setIndicesData] = useState([]); //no use
  const [bannerData, setBannerData] = useState([]);
  const [tinymcedata, setTinymceData] = React.useState([]);
  const [topTrending, setTopTrending] = React.useState([]);
  const [videoData, setVideoData] = React.useState([]);
  const [showVideomodal, setShowVideoModal] = React.useState(false);
  const [VideoLink, setVideoLink] = React.useState();
  const [bannerUrl, setBannerUrl] = useState(null);
  const [topBanner, setTopBannerUrl] = useState(null);

  const [userGuideModaVisible, setUserGuideModalVisible] = React.useState(false);
  const [tinymcePopUpdata, setTinymcePopUpData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);
  const currentScreen = 'home_advertisment';
  const HomeScreenBanner = 'homescreen';

  const authenticationData = useSelector((store: any) => store?.authentication);
  const { userData } = authenticationData;

  const [deviceDetail, setDeviceDetail] = useState({
    getUniqueId: '',
    getDeviceName: '',
    getDeviceType: '',
  });
  
  const getHomeScreenData = async () => {
    try {
      const userid = await AsyncStorage.getItem('userId');
      const oneSignal_userId = await AsyncStorage.getItem('oneSignal_userId');
  
      if (!userid) return; // Exit early if no userid
  
      dispatch(getHomeScreen({ userid }));
      dispatch(home_stock_screen({ userid }));
      dispatch(advertisement_Banner());
  
      if (oneSignal_userId) {
        dispatch(
          uploadFcmToken({
            userid,
            notify_token: oneSignal_userId,
            device_name: deviceDetail.getDeviceName,
            device_type: deviceDetail.getDeviceType,
            device_id: deviceDetail.getUniqueId,
          })
        );
      }
    } catch (error) {
      console.error('Error fetching home screen data:', error);
    }
  };
  ``
  
  React.useEffect(() => {
    if (isFocused) {
      getHomeScreenData();
    }
  }, [isFocused]);

  const getDeviceInfo = async () => {
    const UniqueId = await DeviceInfo.getUniqueId();
    const deviceName = await DeviceInfo.getDeviceName();
    const DeviceType = await DeviceInfo.getDeviceType();
    setDeviceDetail({
      getUniqueId: UniqueId,
      getDeviceName: deviceName,
      getDeviceType: DeviceType,
    });
  };
  useEffect(() => {
    getDeviceInfo();
  }, []);
  
  useEffect(() => {
    if (ishomeScreemSuccess?.response) {
      setNewsData(ishomeScreemSuccess?.response?.[0]?.news);
      // setIndicesData(ishomeScreemSuccess?.response?.[0]?.nift_bank_fin);
      setBannerData(ishomeScreemSuccess?.response?.[0]?.banner_data);
      setTinymceData(ishomeScreemSuccess?.response?.[0]?.tinymce_stocks);
      setVideoData(ishomeScreemSuccess?.response?.[0]?.youtube_videos);
      setShowVideoModal(ishomeScreemSuccess?.response?.[0]?.lock_data); ///for videos
      setVideoLink(ishomeScreemSuccess?.response?.[0]?.video_link?.[0]);
    }
  }, [ishomeScreemSuccess?.response]);

  useEffect(() => {
    if (ishome_stockSuccess?.response) {
      setTopGainers(ishome_stockSuccess?.response?.[0]?.gainers);
      setTopLooser(ishome_stockSuccess?.response?.[0]?.lossers);
      setTopTrending(ishome_stockSuccess?.response?.[0]?.top_trending);
    }
  }, [ishome_stockSuccess?.response]);

  useEffect(() => {
    const banner = isAdvertisementBannerSuccess?.response?.data.find(
      b => b.screen_name === currentScreen,
    );
    const banner2 = isAdvertisementBannerSuccess?.response?.data.find(
      b => b.screen_name === HomeScreenBanner,
    );
    if (banner) {
      setBannerUrl(banner);
    }
    if (banner2) {
      setTopBannerUrl(banner2);
    }
  }, [isAdvertisementBannerSuccess]);

  useEffect(() => {
    const checkAppVersion = async () => {
      try {
        let versionConfig = {};
        const currentVersion = VersionCheck.getCurrentVersion();
        const bundleId = 'org.reactjs.native.example.tnibro';
        if (Platform.OS === 'ios') {
          const packageName = await VersionCheck.getPackageName();
          const countryName = await VersionCheck.getCountry();
          versionConfig['provider'] = () =>
            fetch(
              `https://itunes.apple.com/${countryName.toLowerCase()}/lookup?bundleId=${packageName}`,
            )
              .then(r => r.json())
              .then(res => res?.results[0]?.version || currentVersion);
        }

        const latestVersion =
          Platform.OS === 'ios'
            ? await VersionCheck.getLatestVersion(versionConfig)
            : await VersionCheck.getLatestVersion({
              provider: 'playStore',
              packageName: 'com.tnibro',
              ignoreErrors: true,
            });

        if (latestVersion > currentVersion) {
          Alert.alert(
            'Update Required',
            'A new version of the app is available. Please update to continue using the app.',
            [
              {
                text: 'Update now',
                style: 'default',
                onPress: () => {
                  Linking.openURL(
                    Platform.OS === 'ios'
                      ? // ? VersionCheck.getAppStoreUrl({appID: '1664406057'})
                      'https://apps.apple.com/in/app/stockyaari/id1664406057'
                      : VersionCheck.getPlayStoreUrl({ packageName: 'com.tnibro' })['_j'],
                  );
                },
              },
            ],
            { cancelable: false, onDismiss: () => { } },
          );
        } else {
          // App is up-to-date; proceed with the app
        }
      } catch (error) {
        // Handle error while checking app version
        console.error('Error checking app version:', error);
      }
    };
    checkAppVersion();
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (navigation.isFocused()) {
        Alert.alert('', CONSTANT_TEXT.ARE_YOUSURE_GO_BACK, [
          {
            text: CONSTANT_TEXT.CANCEL,
            onPress: () => null,
            style: 'cancel',
          },
          {
            text: 'YES',
            onPress: () => BackHandler.exitApp(),
          },
        ]);
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [navigation]);
  /// user guide popup
  const getTinymceData = async () => {
    dispatch(getTinymce({ screen_name: 'homescreen' }));
  };
  useEffect(() => {
    getTinymceData(); //Pop up message in modal
  }, []);
  useEffect(() => {
    if (isTinymceSuccess) {
      setTinymcePopUpData(isTinymceSuccess?.response);
    }
  }, [isTinymceSuccess]);
  useEffect(() => {
    if (isTinymceSuccess && isclick) {
      const timer = setTimeout(() => {
        setUserGuideModalVisible(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isTinymceSuccess]);

  const userGuidCloseModal = () => {
    setUserGuideModalVisible(false);
    setIsClick(false);
  };
  ///|

  const onPressPayment = () => {
    setShowVideoModal(false);
    navigation.navigate(TAB_BAR_NAME.SUBSCRIPTION);
  };

  return (
    <SafeAreaView style={{ backgroundColor: '#fff', flex: 1 }}>
      <View style={styles.Container}>
        <LocationBar showDrawer />
      </View>
      <View style={[styleBase.flex1]}>
        {isLoading && <Loader />}
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* <Image
          resizeMode="contain"
          source={IMAGES.HOME_SCREEN_ICON.MARKER_BANNER}
          style={{height: scaleHeight(75), width: '85%', alignSelf: 'center', marginTop: 30}}
        /> */}
          {topBanner && <AdvertismentComponent bannerUrl={topBanner} />}
          <CategoryList />
          {/* {isPremiumUser ? null : bannerUrl && <AdvertismentComponent />} */}
          {bannerData?.[0] && <BannerCarousel bannerData={bannerData} />}
          {/* <IndicesList indicesData={IndicesData} /> */}
          {tinymcedata?.[0]?.symbol && (
            <TinymceDataComp text_content={tinymcedata && tinymcedata?.[0]?.symbol} />
          )}
          {bannerUrl && <AdvertismentComponent bannerUrl={bannerUrl} />}
          {/* <AdsContainer /> */}
          {topTrending?.[0] && <TrendingStock topTrending={topTrending} />}
          {topGainers?.[0] && (
            <GainerListCard ishowGainer={'gain'} topperData={topGainers} topLooser={topLooser} />
          )}
          {topLooser?.[0] && <GainerListCard ishowGainer={'loss'} topperData={topLooser} />}
          {newsData?.[0] && <NewsListCard newsData={newsData} />}
          {videoData?.[0] && <VideoPlayerHomeCpmp VideoData={videoData} />}
          {!isLoading && (
            <Text style={styles.sebitxt} allowFontScaling={false}>
              Stockyaari Technologies Private Limited{'\n'}SEBI REGISTRATION NUMBER: INH000018188
            </Text>
          )}
        </ScrollView>
      </View>
      <VideoModal
        onClose={onPressPayment}
        seeAllModal={showVideomodal}
        video={VideoLink && VideoLink}
      />
      {tinymcePopUpdata && tinymcePopUpdata[0]?.screen_content && <UserGuideModal
        visible={userGuideModaVisible}
        onClose={userGuidCloseModal}
        text_content={tinymcePopUpdata && tinymcePopUpdata[0]?.screen_content}
      />}
    </SafeAreaView>
  );
};

export default React.memo(HomeScreen);
