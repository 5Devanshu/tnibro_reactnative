import React, {useState} from 'react';
import {Dimensions, StyleSheet, View, Image, Alert, TouchableOpacity} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {scaleWidth} from '../../../Constants/enums';

interface BannerItem {
  id: number;
  title: string;
  image: any;
  content: string;
}

const BannerCarousel: React.FC = () => {
  const [pagingEnabled] = useState(true);
  const width = Dimensions.get('window').width;

  const list: BannerItem[] = [
    {
      id: 1,
      title: 'First Item',
      image: IMAGES.HOME_SCREEN_ICON.BANNER_1,
      content: 'This is the content for the first item.',
    },
    {
      id: 2,
      title: 'Second Item',
      image: IMAGES.HOME_SCREEN_ICON.BANNER_1,
      content: 'This is the content for the second item.',
    },
    {
      id: 3,
      title: 'Third Item',
      image: IMAGES.HOME_SCREEN_ICON.BANNER_1,
      content: 'This is the content for the third item.',
    },
  ];

  const handlePress = (content: string) => {
    Alert.alert('Content', content);
  };

  return (
    <View style={{flex: 1}}>
      <Carousel
        width={width}
        height={150}
        data={list}
        autoPlay={true}
        pagingEnabled={pagingEnabled}
        scrollAnimationDuration={1000}
        renderItem={({item}) => (
          <View style={styles.CarouselItem}>
            <TouchableOpacity onPress={() => handlePress(item.content)}>
              <Image style={styles.img} source={item.image} resizeMode="cover" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  CarouselItem: {
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
    marginHorizontal: scaleWidth(25),
  },
  img: {
    width: '100%',
    height: '100%',
  },
});

export default React.memo(BannerCarousel);
