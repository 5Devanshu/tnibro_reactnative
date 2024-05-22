import React from 'react';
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

const HomeScreen: React.FC = () => {
  return (
    <MainContainer bgColor="#fff">
      <View style={styles.Container}>
        <LocationBar />
      </View>
      <Header />
      <View style={[styleBase.flex1, {}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <BannerCarousel />
          <IndicesList />
          <CategoryList />
          <TrendingStock />
          <GainerListCard />
          <NewsListCard />
        </ScrollView>
      </View>
    </MainContainer>
  );
};

export default HomeScreen;
