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
  styleBase,
} from '../../../Constants/enums';
import {navigation} from '../../../Navigation/NavigationService';
import FONTS from '../../../Constants/enums/Fonts';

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
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => {
        navigation(ROUTE_NAME.NEWS_SCREEN, {selectedIndex: index});
      }}>
      <View key={newsItem?.id} style={styles.cardContainer}>
        <Image source={{uri: newsItem?.image_url}} style={styles.image} resizeMode="cover" />
        <View style={{position: 'absolute', padding: 8}}>
          <Image source={IMAGES.HOME_SCREEN_ICON.NEWS_SHADOW} style={styles.image} />
        </View>
        <View style={styles.txtcontainer}>
          <Text allowFontScaling={false} style={styles.newsTxt} numberOfLines={2}>
            {newsItem?.title}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
const NewsListCard: React.FC<NewsCardProps> = ({newsData}) => {
  return (
    <View style={styles.Container}>
      <View style={styles.inrows}>
        <View style={styleBase.inRow}>
          <Image
            source={IMAGES.HOME_SCREEN_ICON.LATESE_NEWS_ICON}
            style={{height: scaleWidth(25), width: scaleWidth(25)}}
          />
          <Text style={styles.headerText} allowFontScaling={false}>
            Latest News
          </Text>
        </View>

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
        <ScrollView
          horizontal={false}
          showsHorizontalScrollIndicator={false}
          style={styles.scrollView}>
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
    marginTop: scaleHeight(11),
  },
  inrows: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(24),
  },
  inrow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
  },
  docsScrollView: {
    // marginLeft: scaleWidth(5),
    // flex:1
    // backgroundColor: COLORS.blue,
  },
  scrollView: {
    // paddingTop: scaleHeight(12),
  },
  headerText: {
    color: '#010F07',
    fontSize: normalizeFont(20),
    fontWeight: '600',
    fontFamily: FONTS.RobotoBold,
    marginLeft: scaleWidth(5),
  },
  txtSeeall: {
    color: '#22A45D',
    fontSize: normalizeFont(14),
    fontWeight: '600',
    fontFamily: FONTS.RobotoRegular,
  },
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginHorizontal: scaleWidth(20),
    borderRadius: scaleWidth(8),
    marginBottom: scaleHeight(17),
    padding: 8,
    flexDirection: 'row',
  },
  image: {
    height: scaleWidth(96),
    width: scaleWidth(96),
    borderRadius: scaleWidth(8),
  },
  txtcontainer: {
    flex: 1,
    marginLeft: scaleWidth(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  newsTxt: {
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(12),
    fontWeight: '700',
  },
});

export default React.memo(NewsListCard);
