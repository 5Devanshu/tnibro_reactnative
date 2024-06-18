import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, BackHandler, Alert} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import Header from './Header';
import LocationBar from '../../Components/BackButton/LocationBar';
import {CONSTANT_TEXT, styleBase} from '../../Constants/enums';
import CategoryList from './Categories';
import IndicesList from './IndicesList';
import BannerCarousel from './Banner';
import GainerListCard from './GainerListCard';
import NewsListCard from './NewsListCard';
import TrendingStock from './TrendingStock';
import VideoPlayerHomeCpmp from './VideoPlayerScreen/VideoPlayerHomeCpmp';
import styles from './styles';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getHomeScreen,
  home_stock_screen,
} from '../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';
import {Loader} from '../../Components/Loader';
import {navigation} from '../../Navigation/NavigationService';
import TinymceDataComp from './TinymceDataComp';

const HomeScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isLoading, ishomeScreemSuccess, ishomeScreenError, ishome_stockSuccess} = HomeScreeneData;
  const [newsData, setNewsData] = useState([]);
  const [topGainers, setTopGainers] = useState([]);
  const [topLooser, setTopLooser] = useState([]);
  const [IndicesData, setIndicesData] = useState([]);
  const [bannerData, setBannerData] = useState([]);
  const [tinymcedata, setTinymceData] = React.useState([]);
  const [topTrending, setTopTrending] = React.useState([]);
  const [videoData, setVideoData] = React.useState([]);

  const getHomeScreenData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getHomeScreen({userid: userid}));
      dispatch(home_stock_screen({userid: userid}));
    }
  };
  React.useEffect(() => {
    if (isFocused) {
      getHomeScreenData();
    }
  }, [isFocused]);

  useEffect(() => {
    if (ishomeScreemSuccess?.response) {
      setNewsData(ishomeScreemSuccess?.response?.[0]?.news);
      setIndicesData(ishomeScreemSuccess?.response?.[0]?.nift_bank_fin);
      setBannerData(ishomeScreemSuccess?.response?.[0]?.banner_data);
      setTinymceData(ishomeScreemSuccess?.response?.[0]?.tinymce_stocks);
      setVideoData(ishomeScreemSuccess?.response?.[0]?.youtube_videos);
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
  return (
    <MainContainer bgColor="#fff">
      <View style={styles.Container}>
        <LocationBar showDrawer />
      </View>
      <Header />
      <View style={[styleBase.flex1, {}]}>
        {isLoading && <Loader />}
        <ScrollView showsVerticalScrollIndicator={false}>
          {bannerData?.[0] && <BannerCarousel bannerData={bannerData} />}
          {/* <IndicesList indicesData={IndicesData} /> */}
          {tinymcedata?.[0]?.symbol && (
            <TinymceDataComp text_content={tinymcedata && tinymcedata?.[0]?.symbol} />
          )}
          <CategoryList />
          {topTrending?.[0] && <TrendingStock topTrending={topTrending} />}
          {topGainers?.[0] && <GainerListCard ishowGainer={'gain'} topperData={topGainers} />}
          {topLooser?.[0] && <GainerListCard ishowGainer={'loss'} topperData={topLooser} />}
          {newsData?.[0] && <NewsListCard newsData={newsData} />}
          {videoData?.[0] && <VideoPlayerHomeCpmp VideoData={videoData} />}
        </ScrollView>
      </View>
    </MainContainer>
  );
};

export default React.memo(HomeScreen);
