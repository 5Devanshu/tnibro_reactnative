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
  return (
    <ScrollView
      style={{flex: 1}}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#000"
          colors={['#000']}
        />
      }>
      <View style={{marginTop: 40, marginHorizontal: 30}}>
        <Pressable onPress={() => navigation.goBack()}>
          <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
        </Pressable>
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

          <View style={{justifyContent: 'center'}}>
            <Text ///showing symbol
              style={{
                color: 'black',
                fontSize: 30,
                fontWeight: '900',
                letterSpacing: 2,
                lineHeight: 40,
                // backgroundColor: 'red',
              }}>
              {stockDetail?.symbol}
            </Text>
            <Text style={{color: COLORS.Black, fontSize: 12}}>
              {stockDetail?.recommended?.recommendation_signal} signal given on{' '}
              {stockDetail?.recommended?.date} at{' '}
              {stockDetail?.recommended?.buyprice || stockDetail?.recommended?.sellprice}
            </Text>
            {/* <Text //showing date
              style={{
                color: COLORS.Black,
                fontWeight: '500',
              }}>
              {stockDetail?.recommended?.date}
            </Text> */}
            {/* <View style={{flexDirection: 'row'}}>
              <Text //showing recomdation
                style={{
                  color: stockDetail?.recommended?.buyprice
                    ? COLORS.Binance_green
                    : COLORS.Binance_red,
                  fontWeight: '600',
                }}>
                {stockDetail?.recommended?.recommendation_signal}
              </Text>
              <Text //showing price
                style={{
                  color: stockDetail?.recommended?.buyprice
                    ? COLORS.Binance_green
                    : COLORS.Binance_red,
                  fontWeight: '600',
                }}>
                {stockDetail?.recommended?.buyprice || stockDetail?.recommended?.sellprice}
              </Text>
            </View> */}
            <Text style={{color: COLORS.Black, fontSize: 12, marginTop: 5}}>
              High/Low made after our recommendation{' '}
              {stockDetail?.recommended?.low || stockDetail?.recommended?.high}
            </Text>
            <View style={{flexDirection: 'row', marginTop: 5}}>
              <Text style={{color: COLORS.Black, fontSize: 12, alignItems: 'center'}}>
                GAIN/SAVE{'    '}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                }}>
                <Image //down arrow
                  source={
                    stockDetail?.recommended?.color === 'red' ? IMAGES.Down_Arrow : IMAGES.Up_Arrow
                  }
                  style={{
                    width: 10,
                    height: 10,
                    //marginHorizontal: 5,
                    tintColor: stockDetail?.recommended?.color,
                    marginTop: 3,
                  }}
                />
                <Text style={{color: COLORS.Binance_green, fontSize: 15, fontWeight: '700'}}>
                  {stockDetail?.recommended?.pct}
                </Text>
              </View>
            </View>
            {/* <View //showing gain/save
              style={{
                flexDirection: 'row',
              }}>
              <Text
                style={{color: COLORS.Black, fontSize: 15, textAlign: 'center', fontWeight: '600'}}>
                GAIN / SAVE
              </Text>
              <Text style={{color: COLORS.Black, marginLeft: 15, fontSize: 15}}>
                {stockDetail?.recommended?.low || stockDetail?.recommended?.high}
                {'  '}
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image //down arrow
                  source={
                    stockDetail?.recommended?.color === 'red' ? IMAGES.Down_Arrow : IMAGES.Up_Arrow
                  }
                  style={{
                    width: 10,
                    height: 10,
                    //marginHorizontal: 5,
                    tintColor: stockDetail?.recommended?.color,
                  }}
                />
                <Text style={{color: COLORS.Binance_green, fontSize: 15, fontWeight: '700'}}>
                  {stockDetail?.recommended?.pct}
                </Text>
              </View>
            </View> */}
            <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
              <TouchableWithoutFeedback
                style={{}}
                onPress={() => handleWebView(stockDetail?.symbol)}>
                <Image ///chart Icon
                  alt=""
                  resizeMode="contain"
                  style={[{width: 45, height: 45}]}
                  source={IMAGES.Chart_icon}
                />
              </TouchableWithoutFeedback>
              <TouchableWithoutFeedback onPress={handleOnPressStartDate}>
                <Image
                  alt=""
                  resizeMode="contain"
                  style={[{width: 35, height: 35}]}
                  source={IMAGES.calendar}
                />
              </TouchableWithoutFeedback>
            </View>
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
                    <Text style={{color: 'white', fontWeight: '800', fontSize: 20}}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
            <Text style={{color: 'black', fontSize: 12}}>
              Our Recommendation On or Before{' '}
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 15,
                  borderColor: 'black',
                  borderWidth: 1,
                  color: 'black',
                }}>
                {formatDate(selectedStartDate)}
              </Text>
              : {isSearchDetailSuccess?.response?.recommendation?.recommendation_signal} We're
              recommending {isSearchDetailSuccess?.response?.recommendation?.recommendation_signal}{' '}
              Signal since:{' '}
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 15,
                  borderColor: 'black',
                  borderWidth: 1,
                  color: 'black',
                }}>
                {formatDate(isSearchDetailSuccess?.response?.recommendation?.date)}
              </Text>
            </Text>

            <View //bell icon
              style={{
                flexDirection: 'row',
                marginTop: 15,
              }}>
              <TouchableOpacity //add alert text
                onPress={() => handleAlertSubscribe(stockDetail?.symbol, stockDetail?.symbol_id)}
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
                  <TouchableWithoutFeedback
                    onPress={
                      () => {}
                      // handleAlertSubscribe(stockDetail?.symbol, stockDetail?.symbol_id)
                    }>
                    <Image
                      alt=""
                      resizeMode="contain"
                      style={{width: scaleWidth(30), height: scaleHeight(30), marginLeft: 5}}
                      source={IMAGES.Bell_Ring}
                    />
                  </TouchableWithoutFeedback>
                  {/* <TouchableOpacity // bell icon of alert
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
                      style={[{margin: 5, width: 23, height: 23}]}
                      source={IMAGES.Kill_Notification}
                    />
                  </TouchableOpacity> */}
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
              <Text style={{color: COLORS.Black, marginLeft: 15}}>{stockDetail?.CMP}</Text>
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
          </View>
        </View>
      ) : (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            //flex: 1,
            height: '100%',
          }}>
          <Text style={{color: 'black', fontSize: 25, fontWeight: '500'}}>No results found.</Text>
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
