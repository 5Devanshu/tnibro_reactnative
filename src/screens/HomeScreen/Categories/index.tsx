import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, ImageSourcePropType, Alert} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import styles from './styles';
import {navigation, push} from '../../../Navigation/NavigationService';
import {ROUTE_NAME, TAB_BAR_NAME} from '../../../Constants/enums';
import {useSelector} from 'react-redux';
import {boolean} from 'yup';

interface CategoryProps {
  category: string;
  imageSource: ImageSourcePropType;
  screen: string;
  requiresSubscription?: boolean;
}

const Category: React.FC<CategoryProps> = ({
  category,
  imageSource,
  screen,
  requiresSubscription,
}) => {
  const isSubscribed = useSelector(state => state.CreateSubscSlice.isSubscribed);

  const handlePress = () => {
    if (requiresSubscription && !isSubscribed) {
      Alert.alert('Subscription Required', 'Please subscribe for this feature', [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => {
            console.log('User chose to subscribe');
            navigation(TAB_BAR_NAME.SUBSCRIPTION);
          },
        },
      ]);
    } else {
      navigation(screen);
    }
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
          category={`Equity\nSignals`}
          imageSource={IMAGES.HOME_SCREEN_ICON.SCREENER_ICON}
          screen={TAB_BAR_NAME.STOCKS}
        />
        <Category
          category={`Watchlist\n`}
          imageSource={IMAGES.HOME_SCREEN_ICON.WATCHLIST_ICON}
          screen={ROUTE_NAME.WATCHLIST_SCREEN}
        />
        <Category
          category={`Alerts\n`}
          imageSource={IMAGES.HOME_SCREEN_ICON.ALERT_ICON}
          screen={ROUTE_NAME.ALERT_SCREEN}
        />
        <Category
          category={`Sectors\n`}
          imageSource={IMAGES.HOME_SCREEN_ICON.SECTOR_ICON}
          screen={ROUTE_NAME.SECTORS_SCREEN}
        />
      </View>
      <View style={styles.row2}>
        <Category
          category={`Nifty/Bank\nNifty/FinNifty`}
          imageSource={IMAGES.HOME_SCREEN_ICON.NIFTY_ICON}
          screen={ROUTE_NAME.NIFTYBANKNIFTYSCREEN}
        />
        <Category
          category={`IPO\n`}
          imageSource={IMAGES.HOME_SCREEN_ICON.PRICE_ACTION_ICON}
          screen={ROUTE_NAME.IPO_SCREEN}
        />
        <Category
          category={`New Listing\n`}
          imageSource={IMAGES.HOME_SCREEN_ICON.NEW_LISTING_ICON}
          screen={ROUTE_NAME.NEW_LISTING}
          requiresSubscription={true}
        />
        <Category
          category={`News\n`}
          imageSource={IMAGES.HOME_SCREEN_ICON.NEWS_ICON}
          screen={ROUTE_NAME.NEWS_SCREEN}
        />
      </View>
    </View>
  );
};

export default memo(Categories);
