import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  TouchableWithoutFeedback,
  Linking,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import PriceAlertPopup from '../../../Components/PriceAlertModal';
import {deleteAlert, getAlert} from '../../../apis/Onboarding/authenticationSlice';
import {postSearchDetail} from '../../../apis/Onboarding/SearchSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
interface SearchDetailProps {
  navigation: any;
  route: any;
}
const SearchDetailScreen: React.FC<SearchDetailProps> = ({navigation, route}) => {
  const {segment, symbol} = route.params;
  const dispatch = useDispatch();
  const searchDetailData = useSelector(state => state.searchfield);
  const {isSearchDetailSuccess, isloader} = searchDetailData;
  const SearchData = isSearchDetailSuccess?.response?.data;
  const SearchData1 = SearchData?.week_volume_compare;
  const SearchData2 = SearchData?.year_low;
  const SearchData3 = SearchData?.year_high;
  const parsedObject1 = SearchData && JSON.parse(SearchData1);
  const parsedObject = SearchData && JSON.parse(SearchData2);
  const parsedObject3 = SearchData && JSON.parse(SearchData3);
  const authenticationData = useSelector((state: any) => state.authentication);
  const {isGetAlertSuccess, isdeleteAlertSuccess} = authenticationData;

  const [refreshing, setRefreshing] = useState(false);

  const [activeSymbol, setActiveSymbol] = useState<string>('');
  const [activePrice, setActivePrice] = useState<any>('');
  const [symbolId, setSymbolId] = useState<number>();
  const [showPriceDialog, setShowPriceDialog] = useState<boolean>(false);
  const [defaultData, setDefaultData] = useState<any>(null);
  const handleWebView = (symbol: any) => {
    Linking.openURL(`https://in.tradingview.com/chart/dCBY5vIm/?symbol=${symbol}`);
  };
  const updateAlerts = async () => {
    const userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getAlert({userid: userid}));
    }
  };
  useEffect(() => {
    //use this for showing alerts when the page is load
    AsyncStorage.getItem('userId').then(userid => {
      dispatch(getAlert({userid}));
    });
  }, [getAlert]);

  useEffect(() => {
    if (isdeleteAlertSuccess === 'alert successfully deleted') {
      updateAlerts();
      setDefaultData(null);
    }
  }, [isdeleteAlertSuccess]);
  const handleAlertSubscribe = (data: any, symbol_id: number) => {
    setActivePrice(SearchData?.CMP);
    setActiveSymbol(data);
    setSymbolId(symbol_id);
    setShowPriceDialog(true);
  };
  const onCancelAlert = () => {
    setShowPriceDialog(false);
  };
  const showAlertIcon = isGetAlertSuccess
    .map((item: any) => item.symbol_id)
    .includes(SearchData?.symbol_id);

  const handleDeleteAlert = () => {
    const handledelete = isGetAlertSuccess.find(
      (item: any) => item.symbol_id == SearchData?.symbol_id,
    );
    setActiveSymbol(SearchData?.symbol_id);
    dispatch(deleteAlert({id: handledelete?.id}));
  };

  const handleAlertEdit = () => {
    const handleEdit = isGetAlertSuccess.find(
      (item: any) => item.symbol_id == SearchData?.symbol_id,
    );
    setActiveSymbol(SearchData?.symbol);
    setDefaultData(handleEdit);
    setShowPriceDialog(true);
  };
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    dispatch(postSearchDetail({symbol: symbol, segment: segment}));
    AsyncStorage.getItem('userId').then(userid => {
      dispatch(getAlert({userid}));
    });
    setTimeout(() => {
      setRefreshing(false);
    }, 1000); // Simulating a 1-second delay for demonstration purposes
  }, []);
  return (
    <ScrollView
      style={{flex: 1}}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#000"
          colors={['#000']}
          //progressBackgroundColor="#000"
          // size={{RefreshControl.SIZE.DEFAULT}}
        />
      }>
      <View style={{marginTop: 40, marginHorizontal: 30}}>
        <Pressable onPress={() => navigation.goBack()}>
          <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
        </Pressable>
      </View>
      {isloader ? (
        <View style={{alignItems: 'center', justifyContent: 'center', height: '100%'}}>
          <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
        </View>
      ) : isSearchDetailSuccess?.response &&
        Object.keys(isSearchDetailSuccess?.response).length !== 0 ? (
        <View style={{marginHorizontal: 30, flex: 1}}>
          {showPriceDialog ? ( // open modal when we click on bell icon
            <PriceAlertPopup
              isVisible={showPriceDialog} //// show modal
              onCancel={onCancelAlert}
              symbol={activeSymbol} //send symbol
              defaultPrice={activePrice} //send cmp current market price
              defaultData={defaultData}
              symbolId={symbolId} // send symbol id
            />
          ) : null}

          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Text ///showing symbol
              style={{
                color: 'black',
                fontSize: 30,
                fontWeight: '900',
                letterSpacing: 2,
                lineHeight: 40,
                // backgroundColor: 'red',
              }}>
              {SearchData?.symbol}
            </Text>
            <Text //showing date
              style={{
                color: COLORS.Black,
                fontWeight: '500',
              }}>
              {SearchData?.recommended?.date}
            </Text>
            <View style={{flexDirection: 'row'}}>
              <Text //showing recomdation
                style={{
                  color: SearchData?.recommended?.buyprice
                    ? COLORS.Binance_green
                    : COLORS.Binance_red,
                  fontWeight: '600',
                }}>
                {SearchData?.recommended?.recommendation_signal}
              </Text>
              <Text>{'  '}</Text>
              <Text //showing price
                style={{
                  color: SearchData?.recommended?.buyprice
                    ? COLORS.Binance_green
                    : COLORS.Binance_red,
                  fontWeight: '600',
                }}>
                {SearchData?.recommended?.buyprice || SearchData?.recommended?.sellprice}
              </Text>
            </View>

            <View //showing gain/save
              style={{
                flexDirection: 'row',
              }}>
              <Text
                style={{color: COLORS.Black, fontSize: 15, textAlign: 'center', fontWeight: '600'}}>
                GAIN / SAVE
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15, fontSize: 15}}>
                {SearchData?.recommended?.low || SearchData?.recommended?.high}
                {'  '}
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image //down arrow
                  source={
                    SearchData?.recommended?.color === 'red' ? IMAGES.Down_Arrow : IMAGES.Up_Arrow
                  }
                  style={{
                    width: 10,
                    height: 10,
                    //marginHorizontal: 5,
                    tintColor: SearchData?.recommended?.color,
                  }}
                />
                <Text style={{color: COLORS.Binance_green, fontSize: 15, fontWeight: '700'}}>
                  {SearchData?.recommended?.pct}
                </Text>
              </View>
            </View>
            <TouchableWithoutFeedback style={{}} onPress={() => handleWebView(SearchData?.symbol)}>
              <Image ///chart Icon
                alt=""
                resizeMode="contain"
                style={[{width: 45, height: 45, marginTop: 15}]}
                source={IMAGES.Chart_icon}
              />
            </TouchableWithoutFeedback>
            <View //bell icon
              style={{
                flexDirection: 'row',
                marginTop: 15,
              }}>
              <TouchableOpacity //add alert text
                onPress={() => handleAlertSubscribe(SearchData?.symbol, SearchData?.symbol_id)}
                style={{
                  backgroundColor: 'black',
                  alignSelf: 'center',
                  borderRadius: 20,
                  //marginTop: 10,
                }}>
                <Text style={{padding: 10, alignItems: 'center', color: 'white'}}>
                  {' '}
                  + Add alert
                </Text>
              </TouchableOpacity>
              {showAlertIcon && (
                <>
                  <TouchableOpacity // bell icon of alert
                    onPress={() => handleAlertEdit()}>
                    <Image
                      alt=""
                      resizeMode="contain"
                      style={[{margin: 5, width: 25, height: 25}]}
                      source={IMAGES.Edit_Notification}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDeleteAlert()}>
                    <Image
                      alt=""
                      resizeMode="contain"
                      style={[{margin: 5, width: 23, height: 23, tintColor: 'red'}]}
                      source={IMAGES.Kill_Notification}
                    />
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
          <View style={{borderWidth: 1, borderColor: COLORS.Black, marginTop: 15}} />
          <View style={{marginTop: 15}}>
            <View //current price
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                CURRENT PRICE
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{SearchData?.CMP}</Text>
            </View>
            <View //current price
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>% CHANGE</Text>
              <Text
                style={{
                  color: SearchData?.pChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {SearchData?.pChange}%
              </Text>
            </View>
            <View //volume %
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>VOL %</Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{SearchData?.volume}</Text>
              <Text
                style={{
                  color: SearchData?.pvolumeChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {SearchData?.pvolumeChange}%
              </Text>
            </View>

            <View //7 DAYS AVG VOL %
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                7 DAYS AVG VOL %
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {parsedObject1?.volume}
              </Text>
              <Text
                style={{
                  color:
                  parsedObject1?.volume_pcnt >= 0
                      ? COLORS.Binance_green
                      : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {parsedObject1?.volume_pcnt}
              </Text>
            </View>
            <View //10 DAYS AVG VOL %
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                10 DAYS AVG VOL %
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {' '}
                {SearchData?.ten_days_avgVolume}
              </Text>
              <Text
                style={{
                  color:
                    SearchData?.ten_days_avg_pChange >= 0
                      ? COLORS.Binance_green
                      : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {SearchData?.ten_days_avg_pChange}%
              </Text>
            </View>
            <View //VOL GREATEST OPEN DAYS
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                VOL GREATEST OPEN DAYS
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {SearchData?.volume_greatest}{' '}
                {SearchData?.volume_greatest > 0 ? CONSTANT_TEXT.DAYS_AGO : CONSTANT_TEXT.DAY_AGO}
              </Text>
            </View>
            <View //PREVIOUS DAY CANDLESTICK PATTERN
              style={{
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
                alignContent: 'center',
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                PREVIOUS DAY CANDLESTICK
              </Text>
              <View style={{alignSelf: 'flex-start', backgroundColor: 'purple', borderRadius: 10}}>
                <Text
                  style={{
                    color: COLORS.White,
                    padding: 7,
                    fontWeight: '600',
                  }}>
                  {SearchData?.previous_pattern}
                </Text>
              </View>
            </View>
            <View // CURRENT CANDLESTICK PATTERN
              style={{
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
                alignContent: 'center',
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                CURRENT CANDLESTICK PATTERN
              </Text>
              <View style={{alignSelf: 'flex-start', backgroundColor: 'purple', borderRadius: 10}}>
                <Text
                  style={{
                    color: COLORS.White,
                    padding: 7,
                    fontWeight: '600',
                  }}>
                  {SearchData?.pattern}
                </Text>
              </View>
            </View>
            <View //PRE-MARKET OPEN / %
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                PRE-MARKET OPEN / %
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{SearchData?.open}</Text>
              {/* <Text
                style={{
                  color: SearchData?.open_gap_pcnt >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {SearchData?.open_gap_pcnt}%
              </Text> */}
            </View>
            <View // HIGH
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>HIGH</Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{SearchData?.high}</Text>
            </View>
            <View // LOW
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>LOW</Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{SearchData?.low}</Text>
            </View>
            <View //PREV CLOSE
              style={{
                flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>PREV CLOSE</Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {SearchData?.previous_close}
              </Text>
            </View>
            <View //52 WEEKS HIGH
              style={{
                // flexDirection: 'row',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                52 WEEKS HIGH
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{parsedObject3?.year_high}</Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
              {parsedObject3?.year_high_gap_pcnt}
            </Text>
            <Text style={{color: COLORS.Black, marginLeft: 15}}>
             {parsedObject3?.year_high_day_ago}
            </Text>
            </View>
            <View //52 WEEKS LOW
              style={{
                backgroundColor: 'white',
                borderBottomWidth: 1,
                padding: 5,
                marginBottom: 10,
              }}>
              <Text style={{color: COLORS.Black, fontSize: 15, fontWeight: '500'}}>
                52 WEEKS LOW
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{parsedObject?.year_low}</Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {parsedObject?.year_low_gap_pcnt}
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {parsedObject?.year_low_day_ago}
              </Text>
            </View>
          </View>
        </View>
      ) : (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            //flex: 1,
            //  backgroundColor: 'red',
            height: '100%',
          }}>
          <Text style={{color: 'black', fontSize: 25, fontWeight: '500'}}>No results found.</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default SearchDetailScreen;
