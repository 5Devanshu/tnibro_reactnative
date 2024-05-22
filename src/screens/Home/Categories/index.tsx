import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, ImageSourcePropType} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import styles from './styles';

interface CategoryProps {
  category: string;
  imageSource: ImageSourcePropType;
}

const Category: React.FC<CategoryProps> = ({category, imageSource}) => {
  const handlePress = () => {
    // Implement navigation or other action here
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.categoryContainer}>
        <Image source={imageSource} style={styles.image} />
        <Text style={styles.categoryText}>{category}</Text>
      </View>
    </TouchableOpacity>
  );
};

const Categories: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Categories</Text>
      <View style={styles.rows}>
        <Category category="Screener" imageSource={IMAGES.HOME_SCREEN_ICON.SCREENER_ICON} />
        <Category category="Watchlist" imageSource={IMAGES.HOME_SCREEN_ICON.WATCHLIST_ICON} />
        <Category category="Alert" imageSource={IMAGES.HOME_SCREEN_ICON.ALERT_ICON} />
        <Category category="Sector" imageSource={IMAGES.HOME_SCREEN_ICON.SECTOR_ICON} />
      </View>
      <View style={styles.row2}>
        <Category category="Nifty" imageSource={IMAGES.HOME_SCREEN_ICON.NIFTY_ICON} />
        <Category category="Price Action" imageSource={IMAGES.HOME_SCREEN_ICON.PRICE_ACTION_ICON} />
        <Category category="New Listing" imageSource={IMAGES.HOME_SCREEN_ICON.NEW_LISTING_ICON} />
        <Category category="News" imageSource={IMAGES.HOME_SCREEN_ICON.NEWS_ICON} />
      </View>
    </View>
  );
};

export default memo(Categories);
