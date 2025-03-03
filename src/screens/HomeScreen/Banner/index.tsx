import React, {useState} from 'react';
import {Dimensions, StyleSheet, View, Image, TouchableOpacity} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import {COLORS, scaleHeight, scaleWidth} from '../../../Constants/enums';

interface MyComponentProps {
  bannerData: any;
}
interface PaginationProps {
  data: any[];
  currentIndex: number;
}
const BannerCarousel: React.FC<MyComponentProps> = props => {
  const {bannerData ,height ,carouselStyle} = props;
  const [pagingEnabled] = useState(true);
  const width = Dimensions.get('window').width;

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePress = (content: string) => {
  };

  const Pagination: React.FC<PaginationProps> = ({data, currentIndex}) => {
    return (
      <View style={styles.pagination}>
        {data.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, index === currentIndex ? styles.activeDot : styles.inactiveDot]}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={carouselStyle}>
      <Carousel
        width={width}
        height={height}
        data={bannerData}
        autoPlay={true}
        pagingEnabled={pagingEnabled}
        scrollAnimationDuration={10000}
        onSnapToItem={index => setCurrentIndex(index)}
        renderItem={({item}) => (
          <View style={styles.CarouselItem}>
            <TouchableOpacity onPress={() => handlePress(item?.redirect_url)}>
              <Image style={styles.img} source={{uri: item?.image}} resizeMode="cover" />
            </TouchableOpacity>
          </View>
        )}
      />
      <Pagination data={bannerData} currentIndex={currentIndex} />
    </View>
  );
};

const styles = StyleSheet.create({
  CarouselItem: {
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

export default React.memo(BannerCarousel);
