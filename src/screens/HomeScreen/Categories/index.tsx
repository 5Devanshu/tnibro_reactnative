import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, ImageSourcePropType, Alert} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import styles from './styles';
import {navigation, push} from '../../../Navigation/NavigationService';
import {ROUTE_NAME, TAB_BAR_NAME} from '../../../Constants/enums';
import {useSelector} from 'react-redux';

interface CategoryProps {
  category: string;
  imageSource: ImageSourcePropType;
  screen: string;
  requiresSubscription?: boolean;
  categorytitle?: string;
}

const Category: React.FC<CategoryProps> = ({
  category,
  imageSource,
  screen,
  requiresSubscription,
  categorytitle = '',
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
        <Text style={styles.categoryText2} allowFontScaling={false}>
          {categorytitle}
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
          category={`Equity`}
          categorytitle={`Signals`}
          imageSource={IMAGES.HOME_SCREEN_ICON.SCREENER_ICON}
          screen={TAB_BAR_NAME.STOCKS}
        />
        <Category
          category={`Watchlist`}
          imageSource={IMAGES.HOME_SCREEN_ICON.WATCHLIST_ICON}
          screen={ROUTE_NAME.WATCHLIST_SCREEN}
        />
        <Category
          category={`Open Trades`}
          imageSource={IMAGES.HOME_SCREEN_ICON.ALERT_ICON}
          screen={ROUTE_NAME.OPEN_TRADE}
        />
        <Category
          category={`Sectors`}
          imageSource={IMAGES.HOME_SCREEN_ICON.SECTOR_ICON}
          screen={ROUTE_NAME.SECTORS_SCREEN}
        />
      </View>
      <View style={styles.row2}>
        <Category
          category={`Nifty/Bank`}
          categorytitle={`Nifty/FinNifty`}
          imageSource={IMAGES.HOME_SCREEN_ICON.NIFTY_ICON}
          screen={ROUTE_NAME.NIFTYBANKNIFTYSCREEN}
        />
        <Category
          // category={`IPO\n`}
          category={`Trades`}
          categorytitle={`By SEBI Reg.RA`}
          imageSource={IMAGES.HOME_SCREEN_ICON.PRICE_ACTION_ICON}
          // screen={ROUTE_NAME.IPO_SCREEN}
          screen={ROUTE_NAME.ADVISORY_SCREEN}
        />
        <Category
          category={`New Listing`}
          imageSource={IMAGES.HOME_SCREEN_ICON.NEW_LISTING_ICON}
          screen={ROUTE_NAME.NEW_LISTING}
          requiresSubscription={true}
        />
        <Category
          category={`News`}
          imageSource={IMAGES.HOME_SCREEN_ICON.NEWS_ICON}
          screen={ROUTE_NAME.NEWS_SCREEN}
        />
      </View>
    </View>
  );
};

export default memo(Categories);
