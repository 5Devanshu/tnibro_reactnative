import {useDispatch, useSelector} from 'react-redux';
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {COLORS} from '../../Constants/enums/colorsEnum';
import {normalizeFont} from '../../Constants/enums/Dimensions';
import IMAGES from '../../Constants/enums/ImagesEnum';
import React, {useCallback, useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused} from '@react-navigation/native';
import {
  getTotalAlert,
  deleteAlertList,
  deleteAlert,
  resetList,
} from '../../apis/Onboarding/totalAlertSlice';
import AlertModalPopup from './EditModal';
import {ActivityIndicator} from 'react-native';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';

const AlertScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const totalalertData = useSelector((state: any) => state.totalalert);
  const {isTotalAlertSuccess, totalPages, moreLoading, isLoading} = totalalertData;
  const [alertData, setAlertData] = useState();
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [alertId, setAlertId] = useState<number>(); // use to store the edit alert id
  const [alertPrice, setAlertPrice] = useState<string>();
  const [alertType, setAlertType] = useState<string>();
  const [defaulTimeframe, setDefaulTimeframe] = useState<string>();
  const [offset, setOffset] = useState(1); //use for page

  const getAlertList = async () => {
    //use to show all the Alert listing
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getTotalAlert({userid: userid, per_page: 10, page_no: offset}));
    }
  };
  useEffect(() => {
    if (isFocused) getAlertList();
  }, [isFocused]);

  React.useEffect(() => {
    if (isTotalAlertSuccess) {
      setAlertData(isTotalAlertSuccess);
    }
  }, [isTotalAlertSuccess]);

  // const onRefresh = useCallback(() => {
  //   ///onrefresh show the updated aler
  //   setRefreshing(true);
  //   AsyncStorage.getItem('userId').then(userid => {
  //     dispatch(getTotalAlert({userid: userid, per_page: 10, page_no: 1}));
  //   });
  //   setTimeout(() => {
  //     setRefreshing(false);
  //   }, 1000);
  // }, []);
  const handleDelete = (id: number) => {
    dispatch(deleteAlertList({alert_id: id}));
    dispatch(deleteAlert({response: id}));
  };
  const handleEditAlert = (id: number, price: string, alert_type: string, timeframe: string) => {
    ////working on this function
    console.log('id', id);
    setModalVisible(true);
    setAlertId(id);
    setAlertPrice(price);
    setAlertType(alert_type);
    setDefaulTimeframe(timeframe);
  };

  const closeEditModal = () => {
    setModalVisible(false);
  };

  const handleBack = () => {
    dispatch(resetList());
    setOffset(1);
    navigation.goBack();
  };
  function formatAlertPrice(alert_type, alert_price, alert_active) {
    if (!alert_price) {
      return '-';
    }

    if (alert_type === 'Price Alert') {
      return alert_price;
    }

    if ((alert_type === 'Sell Alert' || alert_type === 'Buy Alert') && alert_active) {
      return '-';
    } else {
      return alert_price;
    }
  }
  const Header = () => {
    return (
      <>
        <View>
          <Pressable onPress={handleBack}>
            <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
          </Pressable>
        </View>
        <Text style={{color: COLORS.Black, fontWeight: '600', fontSize: normalizeFont(35)}}>
          Alerts
        </Text>
      </>
    );
  };
  const AlertCart = (props: any) => {
    const {item} = props;
    return (
      <>
        <View
          style={{
            backgroundColor: item?.alert_active === true ? '#fffeff' : '#fff6f8',
            padding: 5,
            marginBottom: 15,
            borderLeftWidth: 4,
            borderLeftColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
          }}>
          <View
            style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                source={item?.alert_active === true ? IMAGES.EllipseGreen : IMAGES.EllipseRed}
                style={{height: 8, width: 8, marginHorizontal: 5}}
              />
              <Text style={{color: COLORS.Black, fontWeight: 'bold'}}>
                {item?.alert_active === true ? 'Alert Active' : 'Alert Trigerred'}
              </Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  handleEditAlert(item?.id, item?.price, item?.alert_type, item?.timeframe); ///working on this
                }}>
                <Text
                  style={{
                    backgroundColor: '#36B0F4',
                    padding: 5,
                    color: COLORS.PrimaryWhite,
                    fontSize: 12,
                  }}>
                  EDIT
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleDelete(item?.id);
                }}>
                <Text
                  style={{
                    backgroundColor: '#F44336',
                    padding: 5,
                    color: COLORS.PrimaryWhite,
                    fontSize: 12,
                    marginLeft: 5,
                  }}>
                  DELETE
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text
            style={{
              fontSize: normalizeFont(14),
              color: COLORS.Black,
              lineHeight: 20,
              marginHorizontal: 19,
            }}>
            {item?.symbol_id?.name}
          </Text>
          <View style={{flexDirection: 'row', justifyContent: 'space-around', marginTop: 5}}>
            {
              <View
                style={{
                  borderWidth: 1,
                  padding: 5,
                  borderRadius: 5,
                  borderColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
                }}>
                <Text
                  style={{color: COLORS.Black, fontSize: normalizeFont(12), fontWeight: 'bold'}}>
                  Alert Price
                </Text>
                <Text
                  style={{
                    color: COLORS.Black,
                    fontSize: normalizeFont(10),
                    textAlign: 'center',
                    marginTop: 3,
                  }}>
                  {/* {item?.price ? item?.price : '-'} */}
                  {formatAlertPrice(item.alert_type, item.price, item.alert_active)}
                </Text>
              </View>
            }
            <View
              style={{
                borderWidth: 1,
                padding: 5,
                borderRadius: 5,
                borderColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
              }}>
              <Text style={{color: COLORS.Black, fontSize: normalizeFont(12), fontWeight: 'bold'}}>
                Alert Type
              </Text>
              <Text
                style={{
                  color: COLORS.Black,
                  fontSize: normalizeFont(10),
                  textAlign: 'center',
                  marginTop: 3,
                }}>
                {item?.alert_type ? item?.alert_type : '-'}
              </Text>
            </View>
            <View
              style={{
                borderWidth: 1,
                padding: 5,
                borderRadius: 5,
                borderColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
              }}>
              <Text style={{color: COLORS.Black, fontSize: normalizeFont(12), fontWeight: 'bold'}}>
                Timeframe
              </Text>
              <Text
                style={{
                  color: COLORS.Black,
                  fontSize: normalizeFont(10),
                  textAlign: 'center',
                  marginTop: 3,
                }}>
                {item?.timeframe ? item?.timeframe : '-'}
              </Text>
            </View>
          </View>
          <Text style={{color: COLORS.Black, fontSize: normalizeFont(12), fontWeight: 'bold'}}>
            Alert Set On: {item?.set_alert_time}
          </Text>
          <Text style={{color: COLORS.Black, fontSize: normalizeFont(12), fontWeight: 'bold'}}>
            Alert Triggered On: {item?.triggered_alert_time}
          </Text>
        </View>
      </>
    );
  };
  const fetchMoreData = () => {
    if (offset < totalPages) {
      setOffset(offset + 1);
    }
  };
  const requestApi = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getTotalAlert({userid: userid, per_page: 10, page_no: offset}));
    }
  };
  useEffect(() => {
    requestApi();
  }, [offset]);

  const renderEmpty = () => {
    return (
      <View style={{flex: 1}}>
        <View style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
          <Text style={{color: COLORS.Black}}>No Alerts...</Text>
        </View>
      </View>
    );
  };
  const renderFooter = () => {
    return <View style={{flex: 1}}>{moreLoading && <ActivityIndicator />}</View>;
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.SecondaryGreen}}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      {isLoading ? (
        <View
          style={{
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
        </View>
      ) : (
        <View style={{marginHorizontal: 30, backgroundColor: COLORS.SecondaryGreen, flex: 1}}>
          <FlatList
            showsHorizontalScrollIndicator={false}
            data={alertData}
            keyExtractor={item => item.id}
            ListHeaderComponent={<Header />}
            renderItem={({item}) => <AlertCart item={item} />}
            ListFooterComponent={renderFooter}
            ListEmptyComponent={renderEmpty}
            onEndReachedThreshold={0.2}
            onEndReached={fetchMoreData}
            // refreshControl={
            //   <RefreshControl
            //     refreshing={refreshing}
            //     onRefresh={onRefresh}
            //     tintColor="#000"
            //     colors={['#000']}
            //   />
            // }
          />
        </View>
      )}
      <AlertModalPopup
        isVisible={modalVisible}
        onClose={closeEditModal}
        alertId={alertId}
        alertPrice={alertPrice}
        defaultalertType={alertType}
        defaulTimeframe={defaulTimeframe}
        setAlertData={setAlertData}
      />
    </SafeAreaView>
  );
};
export default AlertScreen;
