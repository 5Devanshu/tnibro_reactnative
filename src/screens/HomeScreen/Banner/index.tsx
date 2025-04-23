import React, { useState, memo } from 'react';
import { Dimensions, StyleSheet, View, Image, TouchableOpacity, Linking } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { COLORS, scaleHeight, scaleWidth } from '../../../Constants/enums';

interface BannerItem {
  image: string;
  redirect_url: string;
}

interface MyComponentProps {
  bannerData: BannerItem[];
  height: number;
  carouselStyle?: object;
}

interface PaginationProps {
  data: BannerItem[];
  currentIndex: number;
}

const Pagination = memo(({ data, currentIndex }: PaginationProps) => (
  <View style={styles.pagination}>
    {data.map((_, index) => (
      <View
        key={index}
        style={[styles.dot, index === currentIndex ? styles.activeDot : styles.inactiveDot]}
      />
    ))}
  </View>
));

const BannerCarousel: React.FC<MyComponentProps> = ({ bannerData, height, carouselStyle }) => {
  const width = Dimensions.get('window').width;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePress = (url: string) => {
     Linking.openURL(url)
  };

  return (
    <View style={carouselStyle}>
      <Carousel
        width={width}
        height={height}
        data={bannerData}
        autoPlay
        pagingEnabled
        scrollAnimationDuration={10000}
        onSnapToItem={setCurrentIndex}
        renderItem={({ item }) => (
          <View style={styles.carouselItem}>
            <TouchableOpacity onPress={() => handlePress(item.redirect_url)}>
              <Image style={styles.img} source={{ uri: item.image }} />
            </TouchableOpacity>
          </View>
        )}
      />
      <Pagination data={bannerData} currentIndex={currentIndex} />
    </View>
  );
};

const styles = StyleSheet.create({
  carouselItem: {
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
    marginHorizontal: scaleWidth(20),
    backgroundColor: COLORS.gray,
    borderRadius: 12,
  },
  img: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.gray,
    resizeMode: 'cover',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: scaleHeight(10),
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
  },
  dot: {
    width: scaleWidth(8),
    height: scaleWidth(8),
    borderRadius: 4,
    marginHorizontal: scaleWidth(4),
  },
  activeDot: {
    backgroundColor: COLORS.Black,
  },
  inactiveDot: {
    backgroundColor: '#c4c4c4',
  },
});

export default memo(BannerCarousel);
