import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import styles from './styles';
import {useDispatch, useSelector} from 'react-redux';
import {getIndicesTrade} from '../../../apis/Onboarding/TradeApi/TradeSlice';
import {useIsFocused} from '@react-navigation/native';
import {Loader} from '../../../Components/Loader';
import {COLORS, ROUTE_NAME, scaleHeight} from '../../../Constants/enums';
import {goBack, navigation} from '../../../Navigation/NavigationService';
import UserGuideModal from '../../../Components/Modal/UserGuideModal';
import {getTinymce} from '../../../apis/Onboarding/TinymceApi/TinymceSlice';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import IMAGES from '../../../Constants/enums/ImagesEnum';

interface Trace {
  id: number;
  timestamp: string;
}
interface DataItem {
  symbol: string;
  CMP: number;
  // Add more fields as needed
}

const NiftyBankniftyScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const TradeSliceData = useSelector((state: any) => state.TradeSlice);
  const {isloading, isindicesTradeSuccess, isindicesTradeFail} = TradeSliceData;

  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const {isTinymceSuccess} = TinymceData;
  const [userGuideModalVisible, setuserGuideModalVisible] = React.useState(false);

  const [tinymcedata, setTinymceData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);

  const [indicesTradeData, setIndicesTradeData] = React.useState([]);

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
    dispatch(getTinymce({screen_name: 'NiftyBanknifty'}));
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
      }, 5000); // 5000 milliseconds = 5 seconds
      return () => clearTimeout(timer); // Cleanup function to clear the timer
    }
  }, [isTinymceSuccess]);
  const userGuidCloseModal = () => {
    setuserGuideModalVisible(false);
    setIsClick(false);
  };

  const Header = () => {
    return (
      <View style={{backgroundColor: COLORS.PrimaryWhite, paddingBottom: 20, marginTop: 10}}>
        <Image
          resizeMode="contain"
          source={IMAGES.HOME_SCREEN_ICON.MARKER_BANNER}
          style={{
            height: scaleHeight(75),
            width: '85%',
            alignSelf: 'center',
          }}
        />
      </View>
    );
  };
  const handleSwing = (symbol: string | number) => {
    navigation(ROUTE_NAME.RECENT_TRADE, {symbol: symbol, trade_timeframe: 'swing'});
  };
  const handleIntraday = (symbol: string | number) => {
    navigation(ROUTE_NAME.RECENT_TRADE, {symbol: symbol, trade_timeframe: 'intraday'});
  };

  const RenderItem = (item: {item: DataItem}) => {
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
        centerTitle="NIfty / Bank Nifty / Fin Nifty"
        onPressBackArrow={() => goBack()}
      />
      {isloading ? (
        <Loader />
      ) : (
        <View style={styles.container}>
          <FlatList
            ListHeaderComponent={<Header />}
            data={indicesTradeData}
            showsVerticalScrollIndicator={false}
            renderItem={({item, index}) => <RenderItem item={item} />}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      )}
      <UserGuideModal
        visible={userGuideModalVisible}
        onClose={userGuidCloseModal}
        text_content={tinymcedata[0]?.screen_content}
      />
    </MainContainer>
  );
};

export default React.memo(NiftyBankniftyScreen);
