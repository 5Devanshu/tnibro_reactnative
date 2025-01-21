import React from 'react';
import {View, Text, StyleSheet, Image, ScrollView, TouchableOpacity} from 'react-native';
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

interface NewsItem {
  id: number;
  title: string;
  image_url: string;
}

interface NewsCardProps {
  newsData: NewsItem[];
}
interface IndexData {
  newsItem: any;
  index: number;
}

const NewsCard: React.FC<IndexData> = ({newsItem, index}) => {
  return (
    <View key={newsItem?.id} style={styles.cardContainer}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          navigation(ROUTE_NAME.NEWS_SCREEN, {selectedIndex: index});
        }}>
        <Image source={{uri: newsItem?.image_url}} style={styles.image} resizeMode="cover" />
        <View style={{position: 'absolute'}}>
          <Image source={IMAGES.HOME_SCREEN_ICON.NEWS_SHADOW} style={styles.image} />
        </View>
        <View style={styles.txtcontainer}>
          <Text allowFontScaling={false} style={styles.newsTxt} numberOfLines={2}>
            {newsItem?.title}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};
const NewsListCard: React.FC<NewsCardProps> = ({newsData}) => {
  return (
    <View style={styles.Container}>
      <View style={styles.inrow}>
        <Text style={styles.headerText} allowFontScaling={false}>
          News
        </Text>
        <TouchableOpacity
          onPress={() => {
            navigation(ROUTE_NAME.NEWS_SCREEN);
          }}>
          <Text style={styles.txtSeeall} allowFontScaling={false}>
            {CONSTANT_TEXT.SEE_ALL}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.docsScrollView}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
          {newsData &&
            newsData.map((newsItem: any, index: number) => (
              <NewsCard key={index.toString()} newsItem={newsItem} index={index} />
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
    paddingTop: scaleHeight(12),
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
    marginHorizontal: scaleWidth(8),
    borderRadius: scaleWidth(16),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
    marginLeft: scaleWidth(15),
  },
  image: {
    height: scaleWidth(180),
    width: scaleWidth(180),
    borderRadius: scaleWidth(16),
  },
  txtcontainer: {
    position: 'absolute',
    bottom: 0,
    marginHorizontal: scaleWidth(10),
    marginBottom: scaleHeight(10),
  },
  newsTxt: {
    color: COLORS.PrimaryWhite,
    fontSize: normalizeFont(12),
    fontWeight: '700',
  },
});

export default React.memo(NewsListCard);
