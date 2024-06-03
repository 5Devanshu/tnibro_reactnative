import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, ImageSourcePropType} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import styles from './styles';
import {navigation} from '../../../Navigation/NavigationService';
import {ROUTE_NAME, TAB_BAR_NAME} from '../../../Constants/enums';

interface CategoryProps {
  category: string;
  imageSource: ImageSourcePropType;
  screen: string;
}

const Category: React.FC<CategoryProps> = ({category, imageSource, screen}) => {
  const handlePress = () => {
    navigation(screen);
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={styles.categoryContainer}>
        <Image source={imageSource} style={styles.image} />
        <Text style={styles.categoryText} allowFontScaling={false}>
          {category}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const Categories: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.headerText} allowFontScaling={false}>
        Categories
      </Text>
      <View style={styles.rows}>
        <Category
          category="Screener"
          imageSource={IMAGES.HOME_SCREEN_ICON.SCREENER_ICON}
          screen={TAB_BAR_NAME.STOCKS}
        />
        <Category
          category="Watchlist"
          imageSource={IMAGES.HOME_SCREEN_ICON.WATCHLIST_ICON}
          screen={ROUTE_NAME.WATCHLIST_SCREEN}
        />
        <Category
          category="Alert"
          imageSource={IMAGES.HOME_SCREEN_ICON.ALERT_ICON}
          screen={ROUTE_NAME.ALERT_SCREEN}
        />
        <Category
          category="Sector"
          imageSource={IMAGES.HOME_SCREEN_ICON.SECTOR_ICON}
          screen={ROUTE_NAME.SECTORS_SCREEN}
        />
      </View>
      <View style={styles.row2}>
        <Category
          category="Nifty"
          imageSource={IMAGES.HOME_SCREEN_ICON.NIFTY_ICON}
          screen={ROUTE_NAME.NIFTYBANKNIFTYSCREEN}
        />
        <Category
          category="Price Action"
          imageSource={IMAGES.HOME_SCREEN_ICON.PRICE_ACTION_ICON}
          screen={ROUTE_NAME.PRICE_ACTION}
        />
        <Category
          category="New Listing"
          imageSource={IMAGES.HOME_SCREEN_ICON.NEW_LISTING_ICON}
          screen={ROUTE_NAME.NEW_LISTING}
        />
        <Category
          category="News"
          imageSource={IMAGES.HOME_SCREEN_ICON.NEWS_ICON}
          screen={ROUTE_NAME.NEWS_SCREEN}
        />
      </View>
    </View>
  );
};

export default memo(Categories);
