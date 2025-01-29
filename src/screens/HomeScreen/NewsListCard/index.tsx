import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

import IMAGES from '../../../Constants/enums/ImagesEnum';
import {
  COLORS,
  CONSTANT_TEXT,
  ROUTE_NAME,
  normalizeFont,
  scaleHeight,
  scaleWidth,
} from '../../../Constants/enums';
import {navigation} from '../../../Navigation/NavigationService';
import FONTS from '../../../Constants/enums/Fonts';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface NewsItem {
  id: number;
  title: string;
  image_url: string;
}

interface NewsListCardProps {
  newsData: NewsItem[];
}

const NewsCard: React.FC<{newsItem: NewsItem; index: number; cardWidth: number}> = ({
  newsItem,
  index,
  cardWidth,
}) => (
  <TouchableOpacity
    activeOpacity={0.9}
    onPress={() => navigation(ROUTE_NAME.NEWS_SCREEN, {selectedIndex: index})}
    style={[styles.cardContainer, {width: cardWidth - 100,backgroundColor:'#F4F5F6'}]} // Apply dynamic width here
  >
    <Image source={{uri: newsItem.image_url}} style={styles.image} resizeMode="cover" />
    <View style={styles.textOverlay}>
      <Image source={IMAGES.HOME_SCREEN_ICON.NEWS_SHADOW} style={styles.imageShadow} />
    </View>
    <View style={styles.textContainer}>
      <Text allowFontScaling={false} style={styles.newsText}>
        {newsItem.title}
      </Text>
    </View>
  </TouchableOpacity>
);

const NewsListCard: React.FC<NewsListCardProps> = ({newsData}) => (
  <View style={styles.container}>
    {/* Header */}
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {/* <Image source={IMAGES.HOME_SCREEN_ICON.LATESE_NEWS_ICON} style={styles.headerIcon} /> */}
        <Text style={styles.headerText} allowFontScaling={false}>
          News
        </Text>
      </View>
      <TouchableOpacity onPress={() => navigation(ROUTE_NAME.NEWS_SCREEN)}>
        <Text style={styles.seeAllText} allowFontScaling={false}>
          {CONSTANT_TEXT.SEE_ALL}
        </Text>
      </TouchableOpacity>
    </View>

    {/* News Cards */}
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollViewContent}>
      {newsData.map((newsItem, index) => (
        <NewsCard key={newsItem.id} newsItem={newsItem} index={index} cardWidth={SCREEN_WIDTH} />
      ))}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginTop: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(24),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    height: scaleWidth(25),
    width: scaleWidth(25),
  },
  headerText: {
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(20),
    fontWeight: '600',
    fontFamily: FONTS.RobotoBold,
    marginLeft: scaleWidth(5),
  },
  seeAllText: {
    color: '#22A45D',
    fontSize: normalizeFont(14),
    fontWeight: '600',
    fontFamily: FONTS.RobotoRegular,
  },
  scrollViewContent: {
    paddingHorizontal: scaleWidth(10),
  },
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    borderRadius: scaleWidth(8),
    marginHorizontal: scaleWidth(10),
    marginBottom: scaleHeight(17),
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.Black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    height: scaleWidth(96),
    width: scaleWidth(96),
    borderRadius: scaleWidth(8),
  },
  textOverlay: {
    position: 'absolute',
    padding: 8,
  },
  imageShadow: {
    height: scaleWidth(96),
    width: scaleWidth(96),
    borderRadius: scaleWidth(8),
  },
  textContainer: {
    flex: 1,
    marginLeft: scaleWidth(15),
    justifyContent: 'center',
  },
  newsText: {
    color: '#151716',
    fontStyle:'roboto',
    fontSize: normalizeFont(12),
    fontWeight: '400',
    flexWrap: 'wrap',
    textAlign: 'left',
    lineHeight: normalizeFont(16),
    fontFamily: FONTS.RobotoRegular,
  },
});

export default React.memo(NewsListCard);
