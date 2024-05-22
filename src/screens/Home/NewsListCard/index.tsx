import React from 'react';
import {View, Text, StyleSheet, Image, ScrollView, TouchableOpacity} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';

interface NewsItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: 'News Title 1',
    description: 'This is the description for news item 1.',
    imageUrl: IMAGES.HOME_SCREEN_ICON.NEWS_IMAGES,
  },
  {
    id: 2,
    title: 'News Title 2',
    description: 'This is the description for news item 2.',
    imageUrl: IMAGES.HOME_SCREEN_ICON.NEWS_IMAGES,
  },
  {
    id: 3,
    title: 'News Title 3',
    description: 'This is the description for news item 3.',
    imageUrl: IMAGES.HOME_SCREEN_ICON.NEWS_IMAGES,
  },
];
const NewsCard: React.FC = ({newsItem}) => {
  return (
    <View key={newsItem.id} style={styles.cardContainer}>
      <Image source={newsItem.imageUrl} style={styles.image} />
      <View style={{position: 'absolute'}}>
        <Image source={IMAGES.HOME_SCREEN_ICON.NEWS_SHADOW} style={styles.image} />
      </View>
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          marginHorizontal: 10,
          marginBottom: 10,
        }}>
        <Text
          style={{
            color: COLORS.PrimaryWhite,
            fontSize: normalizeFont(12),
            fontWeight: '700',
          }}
          numberOfLines={2}>
          lleging money laundering and manipulation of stock prices{' '}
        </Text>
        <Text
          style={{
            color: COLORS.PrimaryWhite,
            fontSize: normalizeFont(8),
            fontWeight: '600',
          }}>
          Sunday, 9 May 2021
        </Text>
      </View>
    </View>
  );
};
const NewsListCard: React.FC = () => {
  return (
    <View style={styles.Container}>
      <View style={styles.inrow}>
        <Text style={styles.headerText}>News</Text>
        <TouchableOpacity>
          <Text style={styles.txtSeeall}>See all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.docsScrollView}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
          {newsData.map(newsItem => (
            <NewsCard newsItem={newsItem} />
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  Container: {
    marginTop: scaleHeight(15),
  },
  inrow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
  },
  docsScrollView: {
    marginLeft: scaleWidth(5),
  },
  scrollView: {
    paddingVertical: scaleHeight(12),
    backgroundColor: COLORS.PrimaryWhite,
  },
  headerText: {
    color: '#1D1D21',
    fontSize: normalizeFont(16),
    fontWeight: '600',
  },
  txtSeeall: {
    color: '#C2C2C2',
    fontSize: normalizeFont(13),
    fontWeight: '600',
  },
  cardContainer: {
    backgroundColor: '#fff',
    marginHorizontal: scaleWidth(20),
    borderRadius: scaleWidth(16),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  image: {
    height: scaleWidth(180),
    width: scaleWidth(180),
    borderRadius: scaleWidth(16),
  },
});

export default React.memo(NewsListCard);
