// NewsScreen.js
import {useIsFocused} from '@react-navigation/native';
import {getNews} from '../../apis/Onboarding/News_ipo/News_ipoSlice';
import React, {useEffect, useState} from 'react';
import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
// import Carousel from 'react-native-reanimated-carousel';
import {useDispatch, useSelector} from 'react-redux';
import {TouchableOpacity} from 'react-native-gesture-handler';
import MainContainer from '../../Components/MainContainer';
// import Carousel from 'react-native-snap-carousel';
import BackWithCenterIcons from '../../Components/BackButton/BackWithCenterIcons';

const NewsScreen = () => {
  // const width = Dimensions.get('window').width;
  // const windowHeight = Dimensions.get('window').height;
  const {width, height} = Dimensions.get('window');

  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const paymentData = useSelector(state => state.news_ipoSlice);
  const {isLoading, isnewsSuccess, isnewsError} = paymentData;
  const [newsData, setNewsData] = useState([]);
  const [activeIndex, setActiveIndex] = useState();
  console.log('newsData', newsData);

  const getNewseData = async () => {
    dispatch(getNews());
  };
  React.useEffect(() => {
    if (isFocused) getNewseData();
  }, [isFocused]);
  useEffect(() => {
    if (isnewsSuccess) {
      setNewsData(isnewsSuccess);
    }
  }, [isnewsSuccess]);

  const NewsItem = ({item}) => {
    // console.log('item', item);
    return (
      <View
        style={{
          backgroundColor: 'white',
          height: '100%',
          borderRadius: 8,
          borderWidth: 1,
          borderColor: '#ddd',
          // marginHorizontal: 20,
        }}>
        {/* <TouchableOpacity style={styles.newsItem}> */}
        <Image source={{uri: item?.image_url}} style={styles.newsImage} />
        <View style={styles.newsContent}>
          <Text style={styles.newsTitle}>{item?.title}</Text>
          <Text style={styles.newsDescription}>{item?.description}</Text>
        </View>
        {/* </TouchableOpacity> */}
      </View>
    );
  };
  return (
    <MainContainer>
      <BackWithCenterIcons />

      <View style={{flex: 1}}>
        {/* <Carousel
          // loop
          // advanced-parallax
          width={width}
          height={height}
          vertical={true}
          data={newsData}
          scrollAnimationDuration={1000}
          onSnapToItem={index => console.log('current index:', index)}
          renderItem={({item}) => <NewsItem item={item} />}
          style={{flex: 1,}}
        /> */}
      </View>
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  carouselContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  newsContent: {
    marginHorizontal: 20
    // flex: 1, // This allows the view to grow and fill the available space
  },
  newsItem: {
    // width: 200 - 40,
    // height: 200 - 100,
    // borderRadius: 8,
    // borderWidth: 1,
    // borderColor: '#ddd',
    // backgroundColor: '#fff',
    // marginHorizontal: 20,
    // marginTop: 40,
  },
  newsImage: {
    width: '100%',
    height: 400,
    // marginBottom: 12,
    resizeMode: 'stretch',
    backgroundColor: 'gray',
    justifyContent: 'flex-start',
    // alignSelf:'stretch',
    alignItems: 'center',
  },
  newsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    // marginBottom: 8,
    color: '#000',
  },
  newsDescription: {
    fontSize: 16,
    color: '#000',
  },
});
export default NewsScreen;
