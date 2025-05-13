import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { TrackierSDK, TrackierEvent } from 'react-native-trackier';

import MainContainer from '../../../Components/MainContainer';
import styles from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { getIndicesTrade } from '../../../apis/Onboarding/TradeApi/TradeSlice';
import { useIsFocused } from '@react-navigation/native';
import { Loader } from '../../../Components/Loader';
import { COLORS, ROUTE_NAME } from '../../../Constants/enums';
import { goBack, navigation } from '../../../Navigation/NavigationService';
import UserGuideModal from '../../../Components/Modal/UserGuideModal';
import { getTinymce } from '../../../apis/Onboarding/TinymceApi/TinymceSlice';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import AdvertismentComponent from '../../../screens/HomeScreen/AdvertismentComponent';
import analytics from '../../../Services/PushNotification/analytics';
import AnnouncementBanner from '../../../screens/Dashboard/AnnouncementBanner';

interface DataItem {
  symbol: string;
  CMP: number;
}

const NiftyBankniftyScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const TradeSliceData = useSelector((state: any) => state.TradeSlice);
  const { isloading, isindicesTradeSuccess } = TradeSliceData;
  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const { isPremiumUser } = paymentData;
  const tickData = useSelector((state: any) => state.tickerSlice);
  const { istickerSuccess } = tickData;
  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const { isTinymceSuccess } = TinymceData;
  const [userGuideModalVisible, setuserGuideModalVisible] = React.useState(false);

  const [tinymcedata, setTinymceData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);

  const [indicesTradeData, setIndicesTradeData] = React.useState([]);

  const HomeScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const { isAdvertisementBannerSuccess } = HomeScreeneData;
  const [topBannerUrl, setTopBannerUrl] = React.useState(null);
  const BannerScreenName = 'niftyfiftyscreen';

  const gettotaltradeData = () => {
    dispatch(getIndicesTrade());
  };
  useEffect(() => {
    if (isFocused) {
      gettotaltradeData();
    }
  }, [isFocused]);

  useEffect(() => {
    if (isindicesTradeSuccess) {
      setIndicesTradeData(isindicesTradeSuccess);
    }
  }, [isindicesTradeSuccess]);

  const getTinymceData = async () => {
    await analytics.logEvent('Niftyfifty_Screen')
    var trackierEvent = new TrackierEvent("388Dl6vUWa");
    trackierEvent.param1 = isPremiumUser === true ? 'paid_user' : 'trial_user';
    TrackierSDK.trackEvent(trackierEvent);
    dispatch(getTinymce({ screen_name: 'niftyfiftyscreen' }));
  };

  React.useEffect(() => {
    if (isFocused) getTinymceData();
  }, [isFocused]);

  useEffect(() => {
    if (isTinymceSuccess) {
      setTinymceData(isTinymceSuccess?.response);
    }
  }, [isTinymceSuccess]);

  useEffect(() => {
    if (isTinymceSuccess && isclick) {
      const timer = setTimeout(() => {
        setuserGuideModalVisible(true);
      }, 500); // 5000 milliseconds = 5 seconds
      return () => clearTimeout(timer); // Cleanup function to clear the timer
    }
  }, [isTinymceSuccess]);
  const userGuidCloseModal = () => {
    setuserGuideModalVisible(false);
    setIsClick(false);
  };
  React.useEffect(() => {
    // Filter the banner based on the current screen name
    const banner = isAdvertisementBannerSuccess?.response?.data.find(
      b => b.screen_name === BannerScreenName,
    );
    if (banner) {
      setTopBannerUrl(banner);
    }
  }, [isAdvertisementBannerSuccess]);

  const Header = () => {
    return <>{topBannerUrl && <AdvertismentComponent bannerUrl={topBannerUrl} />}</>;
  };
  const handleSwing = (symbol: string | number) => {
    navigation(ROUTE_NAME.RECENT_TRADE, { symbol: symbol, trade_timeframe: 'swing' });
  };
  const handleIntraday = (symbol: string | number) => {
    navigation(ROUTE_NAME.RECENT_TRADE, { symbol: symbol, trade_timeframe: 'intraday' });
  };

  const RenderItem = (item: { item: DataItem }) => {
    return (
      <View style={styles.shadowContainer}>
        <View style={styles.mainContainer}>
          <Text style={styles.SymbolName} allowFontScaling={false}>
            {item?.item?.symbol}
          </Text>
        </View>
        <View style={styles.intraView}>
          <TouchableOpacity
            style={styles.Intradaycontainer}
            onPress={() => {
              handleIntraday(item?.item);
            }}>
            <Text style={styles.TextIntraday} allowFontScaling={false}>
              15 Mins Candle Carry Forward
            </Text>
            <Text style={styles.timeframeText} allowFontScaling={false}>
              15-min
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.swingContainer}
            onPress={() => {
              handleSwing(item?.item);
            }}>
            <Text style={styles.TextIntraday} allowFontScaling={false}>
              Day Candle carry Forward
            </Text>
            <Text style={styles.timeframeText} allowFontScaling={false}>
              Daily
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader
        centerTitle="Nifty/BankNifty/FinNifty"
        onPressBackArrow={() => goBack()}
      />
      {isloading ? (
        <Loader />
      ) : (
        <View style={styles.container}>
          {istickerSuccess[0] && <AnnouncementBanner istickerSuccess={istickerSuccess} />}
          <FlatList
            ListHeaderComponent={<Header />}
            data={indicesTradeData}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => <RenderItem item={item} />}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      )}
      {tinymcedata[0]?.screen_content && <UserGuideModal
        visible={userGuideModalVisible}
        onClose={userGuidCloseModal}
        text_content={tinymcedata[0]?.screen_content}
      />}
    </MainContainer>
  );
};

export default React.memo(NiftyBankniftyScreen);
