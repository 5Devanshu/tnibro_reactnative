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
  Modal,
  StyleSheet,
} from 'react-native';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import PriceAlertPopup from '../../../Components/PriceAlertModal';
import {deleteAlert, getAlert} from '../../../apis/Onboarding/authenticationSlice';
import {postSearchDetail} from '../../../apis/Onboarding/SearchSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DatePicker from 'react-native-modern-datepicker';
import {getFormatedDate} from 'react-native-modern-datepicker';
import moment from 'moment';
import {scaleHeight, scaleWidth} from '../../../Constants/enums/Dimensions';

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

  const parsedObject1 = SearchData && JSON.parse(SearchData?.week_volume_compare);
  const parsedObject = SearchData && JSON.parse(SearchData?.year_low);
  const parsedObject3 = SearchData && JSON.parse(SearchData?.year_high);
  const authenticationData = useSelector((state: any) => state.authentication);
  const {isGetAlertSuccess, isdeleteAlertSuccess} = authenticationData;
  const [stockDetail, setStockDetail] = useState({});

  const [refreshing, setRefreshing] = useState(false);

  const [activeSymbol, setActiveSymbol] = useState<string>('');
  const [activePrice, setActivePrice] = useState<any>('');
  const [symbolId, setSymbolId] = useState<number>();
  const [showPriceDialog, setShowPriceDialog] = useState<boolean>(false);
  const [defaultData, setDefaultData] = useState<any>(null);

  const [openStartDatePicker, setOpenStartDatePicker] = useState(false); /// use for modal
  const today = new Date();
  const startDate = getFormatedDate(today.setDate(today.getDate()), 'YYYY/MM/DD');
  const [selectedStartDate, setSelectedStartDate] = useState(today); /// use for selected date

  const [startedDate, setStartedDate] = useState(startDate); // use to show current date and

  React.useEffect(() => {
    if (isSearchDetailSuccess) {
      setStockDetail(isSearchDetailSuccess?.response?.data);
    }
  }, [isSearchDetailSuccess]);
  const newFORMATTED_DATE = moment(selectedStartDate, 'YYYY/MM/DD').format('YYYY-MM-DDTHH:mm:ss');

  function handleChangeStartDate(propDate) {
    setStartedDate(propDate);
  }

  const handleOnPressStartDate = () => {
    setOpenStartDatePicker(true);
  };
  const handleCloseModal = () => {
    setOpenStartDatePicker(false);
    dispatch(postSearchDetail({symbol: symbol, segment: segment, timeframe: newFORMATTED_DATE}));
  };
  const handleWebView = (symbol: any) => {
    Linking.openURL(`https://in.tradingview.com/chart/dCBY5vIm/?symbol=${symbol}`);
  };
  const updateAlerts = async () => {
    const userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getAlert({userid: userid}));
    }
  };
  function formatdDate(date: string): string {
    return moment(date).format('MMM D,YYYY');
  }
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
    dispatch(postSearchDetail({symbol: symbol, segment: segment, timeframe: newFORMATTED_DATE}));
    AsyncStorage.getItem('userId').then(userid => {
      dispatch(getAlert({userid}));
    });
    setTimeout(() => {
      setRefreshing(false);
    }, 1000); // Simulating a 1-second delay for demonstration purposes
  }, []);

  function formatDate(date: string): string {
    return moment(date, 'YYYY/MM/DD').format('dddd, MMM D, YYYY');
  }
  const HeaderCard = ({item}) => {
    return (
      <View>
        <Text allowFontScaling={false} style={{color: '#438883', fontSize: 26, fontWeight: '700', letterSpacing: -0.508}}>
          {item?.symbol}
        </Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 12}}>
          <View style={{width: '60%'}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <View>
                <Text allowFontScaling={false}
                  style={{
                    color:
                      item?.recommended?.recommendation_signal === 'Buy'
                        ? COLORS.Binance_green
                        : COLORS.Binance_red,
                    fontSize: 15,
                    fontWeight: '600',
                    letterSpacing: -0.191,
                  }}>
                  {item?.recommended?.recommendation_signal}{' '}
                  <Text allowFontScaling={false} style={{color: '#414141'}}>signal given on</Text>
                </Text>
                <Text allowFontScaling={false}
                  style={{
                    color: '#414141',
                    fontSize: 15,
                    fontWeight: '600',
                    letterSpacing: -0.191,
                  }}>
                  {formatdDate(item?.recommended?.date)} at
                </Text>
              </View>
              <Text allowFontScaling={false}
                style={{
                  color:
                    item?.recommended?.recommendation_signal === 'Buy'
                      ? COLORS.Binance_green
                      : COLORS.Binance_red,
                  fontSize: 16,
                  fontWeight: '700',
                  letterSpacing: -0.269,
                }}>
                {item?.recommended?.buyprice || item?.recommended?.sellprice}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 4,
              }}>
              <Text allowFontScaling={false} style={{color: '#414141', fontSize: 13, fontWeight: '300'}}>
                High/Low made after{'\n'}our recommendation
              </Text>
              <Text allowFontScaling={false}
                style={{
                  color: '#3BAF88',
                  fontSize: 16,
                  fontWeight: '700',
                  letterSpacing: -0.269,
                  textAlign: 'right',
                }}>
                {item?.recommended?.low || item?.recommended?.high}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 4,
              }}>
              <Text allowFontScaling={false}
                style={{color: '#414141', fontSize: 15, fontWeight: '600', letterSpacing: -0.191}}>
                GAIN / SAVE
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image //UP down arrow
                  source={item?.recommended?.color === 'red' ? IMAGES.Down_Arrow : IMAGES.Up_Arrow}
                  style={{
                    width: 10,
                    height: 10,
                    tintColor: item?.recommended?.color,
                  }}
                />
                <Text allowFontScaling={false}
                  style={{
                    color: '#339502',
                    fontSize: 16,
                    fontWeight: '700',
                    letterSpacing: -0.269,
                  }}>
                  {item?.recommended?.pct}
                </Text>
              </View>
            </View>
          </View>
          {/* this is for Alert box */}
          <View style={{width: '30%', alignItems: 'flex-end'}}>
            <View style={{flexDirection: 'row'}}>
              <TouchableWithoutFeedback
                style={{}}
                onPress={() => handleWebView(stockDetail?.symbol)}>
                <Image ///chart Icon
                  alt=""
                  resizeMode="contain"
                  style={[{width: 34, height: 34}]}
                  source={IMAGES.Chart_icon}
                />
              </TouchableWithoutFeedback>
              <TouchableOpacity //add alert text
                onPress={() => handleAlertSubscribe(stockDetail?.symbol, stockDetail?.symbol_id)}
                style={{}}>
                <Image
                  alt=""
                  resizeMode="contain"
                  style={[{width: 34, height: 34, marginLeft: 10}]}
                  source={IMAGES.Addalert}
                />
              </TouchableOpacity>
            </View>
            {showAlertIcon && (
              <View style={{flexDirection: 'row', marginTop: 5}}>
                <TouchableOpacity // bell icon of alert no use
                  onPress={() => handleAlertEdit()}>
                  <Image
                    alt=""
                    resizeMode="contain"
                    style={[{width: 34, height: 34}]}
                    source={IMAGES.Edit_Notification}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDeleteAlert()}>
                  <Image
                    alt=""
                    resizeMode="contain"
                    style={[{width: 34, height: 34, marginLeft: 10}]}
                    source={IMAGES.Kill_Notification}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
        {/* backend testing */}
        <Text allowFontScaling={false}
          style={{
            color: '#438883',
            fontSize: 18,
            fontWeight: '700',
            letterSpacing: -0.254,
            marginTop: 16,
          }}>
          Back Testing
        </Text>
        <View
          style={{
            flexDirection: 'row',
            width: '90%',
            alignItems: 'center',
            marginTop: 6,
          }}>
          <TouchableWithoutFeedback onPress={handleOnPressStartDate}>
            <Image
              alt=""
              resizeMode="contain"
              style={[{width: 60, height: 60}]}
              source={IMAGES.calendar}
            />
          </TouchableWithoutFeedback>
          <Text allowFontScaling={false}
            style={{
              color: '#454545',
              fontSize: 15,
              fontWeight: '400',
              letterSpacing: -0.2,
              alignSelf: 'center',
              marginLeft: 14,
              width:'85%'
            }}>
            You can do backtesting of this stock by selecting date. It will show you the previous
            recommendation of this app. It will help you to build trust on recommendations.
          </Text>
        </View>
        {/* Our Recommendation On or Before */}
        <View
          style={{
            // alignItems: 'center',
            marginTop: 20,
          }}>
          <Text allowFontScaling={false} style={{color: '#666', fontSize: 15, fontStyle: 'italic'}}>
            Our Recommendation On or Before
          </Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text allowFontScaling={false}
              style={{
                color: '#000',
                fontSize: 15,
                fontStyle: 'normal',
                fontWeight: '500',
                letterSpacing: -0.16,
                borderColor: '#339502',
                borderWidth: 1,
                padding: 1,
              }}>
              {'  '}
              {formatDate(selectedStartDate)}
              {'  '}
            </Text>
            <Text allowFontScaling={false}
              style={{
                color:
                  isSearchDetailSuccess?.response?.recommendation?.recommendation_signal === 'Buy'
                    ? '#339502'
                    : COLORS.Binance_red,
                fontStyle: 'italic',
                fontSize: 20,
                fontWeight: '800',
              }}>
              {'  '} {isSearchDetailSuccess?.response?.recommendation?.recommendation_signal}
            </Text>
          </View>
        </View>
        {/* We're recommending */}
        <View style={{marginTop: 8, marginBottom: 10}}>
          <Text allowFontScaling={false} style={{color: '#666', fontSize: 15, fontStyle: 'italic'}}>
            We're recommending{' '}
          </Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text allowFontScaling={false}
              style={{
                color:
                  isSearchDetailSuccess?.response?.recommendation?.recommendation_signal === 'Buy'
                    ? '#339502'
                    : COLORS.Binance_red,
                fontSize: 20,
                fontWeight: '800',
                fontStyle: 'italic',
              }}>
              {isSearchDetailSuccess?.response?.recommendation?.recommendation_signal}{' '}
            </Text>
            <Text allowFontScaling={false} style={{color: '#666', fontSize: 15, fontStyle: 'italic'}}>Signal since:</Text>
            <Text allowFontScaling={false}
              style={{
                color: '#000',
                fontSize: 15,
                fontStyle: 'normal',
                fontWeight: '500',
                letterSpacing: -0.16,

                borderColor: '#339502',
                borderWidth: 1,
                padding: 1,
              }}>
              {'  '}
              {formatDate(isSearchDetailSuccess?.response?.recommendation?.date)}
              {'  '}
            </Text>
          </View>
        </View>
      </View>
    );
  };
  const ContentDetail = ({item, Detail, Value, check, percent, colors = ''}) => {
    return (
      <>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 32,
            backgroundColor: '#FFF',
            marginBottom: 12,
            borderColor: '#ADADAD',
            borderWidth: 0.2,
          }}>
          <Text allowFontScaling={false} style={{paddingVertical: 6, color: '#666', fontSize: 14}}>{Detail}</Text>
          <View>
            <View style={{flexDirection: 'row'}}>
              <Text allowFontScaling={false} style={{paddingVertical: 6, color: '#000', fontSize: 14, textAlign: 'right'}}>
                {Value}
              </Text>
              {check && (
                <Text allowFontScaling={false} style={{paddingVertical: 6, color: colors, fontSize: 14}}>
                  {'  '}
                  {percent}%
                </Text>
              )}
            </View>
            {check === 'high' && (
              <>
                <Text allowFontScaling={false} style={{fontSize: 11, fontStyle: 'italic', color: '#000'}}>
                  {parsedObject3?.year_high_gap_pcnt}
                  {parsedObject3?.year_high_gap_pcnt > 0 && '%'} Away from 52 Weeks High
                </Text>
                <Text allowFontScaling={false}
                  style={{
                    textAlign: 'right',
                    fontSize: 14,
                    color: '#000',
                    letterSpacing: -0.28,
                    fontWeight: '500',
                  }}>
                  {' '}
                  0-{parsedObject3?.year_high_day_ago}
                  {parsedObject3?.year_high_day_ago >= 0
                    ? CONSTANT_TEXT.DAYS_AGO
                    : CONSTANT_TEXT.BLANK_FIELD}
                </Text>
              </>
            )}
            {check === 'low' && (
              <>
                <Text allowFontScaling={false} style={{fontSize: 11, fontStyle: 'italic', color: '#000'}}>
                  {parsedObject?.year_low_gap_pcnt}
                  {parsedObject?.year_low_gap_pcnt && '%'} Away from 52 Weeks Low
                </Text>
                <Text allowFontScaling={false}
                  style={{
                    textAlign: 'right',
                    fontSize: 14,
                    color: '#000',
                    letterSpacing: -0.28,
                    fontWeight: '500',
                  }}>
                  {' '}
                  0-{parsedObject?.year_low_day_ago}
                  {parsedObject?.year_low_day_ago >= 0
                    ? CONSTANT_TEXT.DAYS_AGO
                    : CONSTANT_TEXT.BLANK_FIELD}
                </Text>
              </>
            )}
          </View>
        </View>
      </>
    );
  };
  return (
    <ScrollView
      style={{flex: 1, backgroundColor: '#D0FFDD'}}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#000"
          colors={['#000']}
        />
      }>
      <View
        style={{
          marginTop: 64,
          marginHorizontal: 32,
          flexDirection: 'row',
          alignItems: 'center',
          flex: 1,
        }}>
        <Pressable onPress={() => navigation.goBack()}>
          <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
        </Pressable>
        <Text allowFontScaling={false}
          style={{flex: 1, textAlign: 'center', color: '#051933', fontSize: 21, fontWeight: '600'}}>
          Details
        </Text>
      </View>
      {isloader ? (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            flex: 1,
          }}>
          <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
        </View>
      ) : isSearchDetailSuccess?.response &&
        Object.keys(isSearchDetailSuccess?.response).length !== 0 ? (
        <View
          style={{
            flex: 1,
            backgroundColor: '#F4F9F5', //
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            marginTop: 30,
          }}>
          <View style={{marginHorizontal: 32, marginTop: 28}}>
            <HeaderCard item={stockDetail} />
            {/* FAFFFB */}
          </View>
          <View style={{backgroundColor: '#FAFFFB'}}>
            <Text allowFontScaling={false}
              style={{
                color: '#000',
                paddingVertical: 21,
                marginLeft: 32,
                fontSize: 17,
              }}>
              stocks details
            </Text>
          </View>
          <View style={{backgroundColor: '#FAFFFB', paddingBottom: 50}}>
            <ContentDetail item={stockDetail} Detail={'CURRENT PRICE'} Value={stockDetail?.CMP} />
            <ContentDetail
              item={stockDetail}
              Detail={'% CHANGE'}
              // Value={[stockDetail?.pChange, '%']}
              check={true}
              percent={stockDetail?.pChange}
              colors={stockDetail?.pChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red}
            />
            <ContentDetail
              item={stockDetail}
              Detail={'VOL %'}
              Value={[stockDetail?.volume]}
              check={true}
              percent={stockDetail?.pvolumeChange}
              colors={stockDetail?.pvolumeChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red}
            />
            <ContentDetail
              item={stockDetail}
              Detail={' 7 DAYS AVG VOL %'}
              Value={[parsedObject1?.volume]}
              check={true}
              percent={parsedObject1?.volume_pcnt}
              colors={parsedObject1?.volume_pcnt >= 0 ? COLORS.Binance_green : COLORS.Binance_red}
            />
            <ContentDetail
              item={stockDetail}
              Detail={'10 DAYS AVG VOL %'}
              Value={[stockDetail?.ten_days_avgVolume]}
              check={true}
              percent={stockDetail?.ten_days_avg_pChange}
              colors={
                stockDetail?.ten_days_avg_pChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red
              }
            />
            <ContentDetail
              item={stockDetail}
              Detail={'VOL GREATEST OPEN DAYS'}
              Value={[
                stockDetail?.volume_greatest,
                ' ',
                stockDetail?.volume_greatest > 0 ? CONSTANT_TEXT.DAYS_AGO : CONSTANT_TEXT.DAY_AGO,
              ]}
            />
            <ContentDetail
              item={stockDetail}
              Detail={'PREVIOUS DAY CANDLESTICK'}
              Value={[stockDetail?.previous_pattern]}
            />
            <ContentDetail
              item={stockDetail}
              Detail={'CURRENT CANDLESTICK PATTERN'}
              Value={[stockDetail?.pattern]}
            />
            <ContentDetail
              item={stockDetail}
              Detail={'PRE-MARKET OPEN / %'}
              Value={[stockDetail?.open]}
            />
            <ContentDetail item={stockDetail} Detail={'HIGH'} Value={[stockDetail?.high]} />
            <ContentDetail item={stockDetail} Detail={'LOW'} Value={[stockDetail?.low]} />
            <ContentDetail
              item={stockDetail}
              Detail={'PREV CLOSE'}
              Value={[stockDetail?.previous_close]}
            />
            <ContentDetail
              item={stockDetail}
              Detail={`52 Weeks High\nmade ${parsedObject3?.year_high_day_ago} days ago.`}
              Value={[parsedObject3?.year_high || CONSTANT_TEXT.BLANK_FIELD]}
              check="high"
            />
            <ContentDetail
              item={stockDetail}
              Detail={`52 Weeks Low\nmade ${parsedObject?.year_low_day_ago} days ago.`}
              Value={[parsedObject?.year_low || '---']}
              check="low"
            />
          </View>

          {/* <View style={{marginTop: 15}}>
        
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
                  color: stockDetail?.pChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {stockDetail?.pChange}%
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
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{stockDetail?.volume}</Text>
              <Text
                style={{
                  color:
                    stockDetail?.pvolumeChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {stockDetail?.pvolumeChange}%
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
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{parsedObject1?.volume}</Text>
              <Text
                style={{
                  color:
                    parsedObject1?.volume_pcnt >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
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
                {stockDetail?.ten_days_avgVolume}
              </Text>
              <Text
                style={{
                  color:
                    stockDetail?.ten_days_avg_pChange >= 0
                      ? COLORS.Binance_green
                      : COLORS.Binance_red,
                  marginLeft: 15,
                }}>
                {stockDetail?.ten_days_avg_pChange}%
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
                {stockDetail?.volume_greatest}{' '}
                {stockDetail?.volume_greatest > 0 ? CONSTANT_TEXT.DAYS_AGO : CONSTANT_TEXT.DAY_AGO}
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
                  {stockDetail?.previous_pattern}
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
                  {stockDetail?.pattern}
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
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{stockDetail?.open}</Text>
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
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{stockDetail?.high}</Text>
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
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{stockDetail?.low}</Text>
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
                {stockDetail?.previous_close}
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
                52 WEEKS HIGH made {parsedObject3?.year_high_day_ago} days ago
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {parsedObject3?.year_high || CONSTANT_TEXT.BLANK_FIELD}
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {parsedObject3?.year_high_gap_pcnt}
                {parsedObject3?.year_high_gap_pcnt > 0 && '%'} Way from 52 Weeks High
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                0-{parsedObject3?.year_high_day_ago}
                {parsedObject3?.year_high_day_ago >= 0
                  ? CONSTANT_TEXT.DAYS_AGO
                  : CONSTANT_TEXT.BLANK_FIELD}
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
                52 WEEKS LOW made {parsedObject?.year_low_day_ago} days ago
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {parsedObject?.year_low || '---'}
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                {parsedObject?.year_low_gap_pcnt}
                {parsedObject?.year_low_gap_pcnt && '%'} Way From 52 Weeks Low
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15}}>
                0-{parsedObject?.year_low_day_ago}
                {parsedObject?.year_low_day_ago >= 0
                  ? CONSTANT_TEXT.DAYS_AGO
                  : CONSTANT_TEXT.BLANK_FIELD}
              </Text>
            </View>
          </View> */}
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
          <Modal animationType="slide" transparent={true} visible={openStartDatePicker}>
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <DatePicker
                  mode="calendar"
                  selected={startedDate}
                  onDateChanged={handleChangeStartDate}
                  onSelectedChange={date => setSelectedStartDate(date)}
                  options={{
                    backgroundColor: '#080516',
                    textHeaderColor: '#469ab6',
                    textDefaultColor: '#FFFFFF',
                    selectedTextColor: '#FFF',
                    mainColor: '#469ab6',
                    textSecondaryColor: '#FFFFFF',
                    borderColor: 'rgba(122, 146, 165, 0.1)',
                  }}
                />

                <TouchableOpacity onPress={handleCloseModal}>
                  <Text allowFontScaling={false} style={{color: 'white', fontWeight: '800', fontSize: 20}}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      ) : (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            //flex: 1,
            height: '100%',
          }}>
          <Text allowFontScaling={false} style={{color: 'black', fontSize: 25, fontWeight: '500'}}>No results found.</Text>
        </View>
      )}
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: '#080516',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    padding: 35,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
export default SearchDetailScreen;
