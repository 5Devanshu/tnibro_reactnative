import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import Header from './Header';
import LocationBar from '../../Components/BackButton/LocationBar';
import {styleBase} from '../../Constants/enums';
import CategoryList from './Categories';
import IndicesList from './IndicesList';
import BannerCarousel from './Banner';
import GainerListCard from './GainerListCard';
import NewsListCard from './NewsListCard';
import TrendingStock from './TrendingStock';
import styles from './styles';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getHomeScreen} from '../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';
import {Loader} from '../../Components/Loader';

const HomeScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isLoading, ishomeScreemSuccess, ishomeScreenError} = HomeScreeneData;

  const [newsData, setNewsData] = useState([]);
  const [topGainers, setTopGainers] = useState([]);
  const [topLooser, setTopLooser] = useState([]);
  const [IndicesData, setIndicesData] = useState([]);
  const [bannerData, setBannerData] = useState([]);

  const getHomeScreenData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getHomeScreen({userid: userid}));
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
      setTopGainers(ishomeScreemSuccess?.response?.[0]?.gainers);
      setTopLooser(ishomeScreemSuccess?.response?.[0]?.lossers);
      setIndicesData(ishomeScreemSuccess?.response?.[0]?.nift_bank_fin);
      setBannerData(ishomeScreemSuccess?.response?.[0]?.banner_data);
    }
  }, [ishomeScreemSuccess?.response]);

  return (
    <MainContainer bgColor="#fff">
      <View style={styles.Container}>
        <LocationBar />
      </View>
      <Header />
      {isLoading && <Loader />}
      <View style={[styleBase.flex1, {}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {bannerData?.[0] && <BannerCarousel bannerData={bannerData} />}
          {/* <IndicesList indicesData={IndicesData} /> */}
          <CategoryList />
          <TrendingStock />
          <GainerListCard ishowGainer={true} topperData={topGainers} />
          <GainerListCard ishowGainer={false} topperData={topLooser} />
          {newsData?.[0] && <NewsListCard newsData={newsData} />}
        </ScrollView>
      </View>
    </MainContainer>
  );
};

export default HomeScreen;
