import {useDispatch, useSelector} from 'react-redux';
import {
  Alert,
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
import {normalizeFont, scaleHeight} from '../../Constants/enums/Dimensions';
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
import styles from './style';
import MainComponent from '../../Components/MainContainer';
import {ToastHandler} from '../../utils/utils';
import UserGuideModal from '../../Components/Modal/UserGuideModal';
import {getTinymce} from '../../apis/Onboarding/TinymceApi/TinymceSlice';
import FONTS from '../../Constants/enums/Fonts';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack, navigation} from '../../Navigation/NavigationService';
import {ROUTE_NAME} from '../../Constants/enums';

const AlertScreen = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const totalalertData = useSelector((state: any) => state.totalalert);
  const {isTotalAlertSuccess, totalPages, moreLoading, isLoading, isTotalAlertError} =
    totalalertData;
  const [alertData, setAlertData] = useState();
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [alertId, setAlertId] = useState<number>(); // use to store the edit alert id
  const [alertPrice, setAlertPrice] = useState<string>();
  const [alertType, setAlertType] = useState<string>();
  const [defaulTimeframe, setDefaulTimeframe] = useState<string>();
  const [offset, setOffset] = useState(1); //use for page
  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const {isTinymceSuccess} = TinymceData;
  const [userGuideModalVisible, setuserGuideModalVisible] = React.useState(false);

  const [tinymcedata, setTinymceData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);

  const getAlertList = () => {
    dispatch(getTotalAlert());
  };
  //use to show all the Alert listing
  useEffect(() => {
    if (isFocused) {
      getAlertList();
    }
  }, [isFocused]);

  React.useEffect(() => {
    if (isTotalAlertSuccess) {
      setAlertData(isTotalAlertSuccess);
    }
  }, [isTotalAlertSuccess]);

  const getTinymceData = async () => {
    dispatch(getTinymce({screen_name: 'alert'}));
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
    // setOffset(1);
    goBack();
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
      <View>
        <TouchableOpacity onPress={() => navigation(ROUTE_NAME.USER_TRIGGER_ALERT)}>
          <View style={styles.triggeredStocksButton}>
            <Text style={styles.triggeredStocksText}>{CONSTANT_TEXT.TRIGGERED_ALERTS}</Text>
          </View>
        </TouchableOpacity>
        <Text
          style={{
            color: '#2C362C',
            fontFamily: FONTS.RobotoRegular,
            marginBottom: 16,
            fontSize: normalizeFont(15),
          }}>
          {CONSTANT_TEXT.TOTAL_ALERTS} : {totalPages}
        </Text>
        {/* <TitleWithBackBtnHeader
          centerTitle={CONSTANT_TEXT.ALERTS}
          onPressBackArrow={() => goBack()}
        /> */}
        {/* <View
          style={{
            flexDirection: 'row',
            backgroundColor: 'red',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Pressable onPress={handleBack} style={{backgroundColor: 'yellow'}}>
            <Image source={IMAGES.Back_Icon} style={styles.back_button} />
          </Pressable>
          <Text allowFontScaling={false} style={styles.header_text}>
            {CONSTANT_TEXT.ALERTS}
          </Text>
        </View> */}
      </View>
    );
  };
  const AlertCart = React.memo((props: any) => {
    const {item} = props;
    return (
      <>
        <View
          style={[
            styles.item_Container,
            {
              backgroundColor: item?.alert_active === true ? '#F8FFEF' : '#fff6f8',
              borderLeftColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
            },
          ]}>
          <View style={styles.item_Content}>
            <View style={styles.Alertactive_container}>
              <Image
                source={item?.alert_active === true ? IMAGES.EllipseGreen : IMAGES.EllipseRed}
                style={styles.image_EllipseGreen}
              />
              <Text allowFontScaling={false} style={styles.text_alert_Active}>
                {item?.alert_active === true ? 'Alert Active' : 'Alert Trigerred'}
              </Text>
            </View>
            <View style={{flexDirection: 'row', marginRight: 10}}>
              {item?.alert_active && (
                <TouchableOpacity
                  onPress={() => {
                    handleEditAlert(item?.id, item?.price, item?.alert_type, item?.timeframe); ///working on this
                  }}>
                  <Text allowFontScaling={false} style={styles.Text_Edit}>
                    EDIT
                  </Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => {
                  Alert.alert(
                    'Delete this Alert',
                    'Are you sure you want to delete this alert? All your data will be removed.',
                    [
                      {
                        text: CONSTANT_TEXT.YES_DELETE,
                        onPress: () => handleDelete(item?.id),
                        style: 'destructive',
                      },
                      {
                        text: CONSTANT_TEXT.NOT_NOW,
                      },
                    ],
                  );
                }}>
                <Text allowFontScaling={false} style={styles.Text_Delete}>
                  DELETE
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text allowFontScaling={false} style={styles.symbol_name}>
            {item?.symbol_id?.name}
          </Text>
          <View style={styles.AlertPrice_container}>
            <View
              style={[
                styles.AlertPrice_Content,
                {
                  borderColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
                },
              ]}>
              <Text allowFontScaling={false} style={styles.alertPrice}>
                Alert Price
              </Text>
              <Text allowFontScaling={false} style={styles.txt_Price}>
                {/* {item?.price ? item?.price : '-'} */}
                {formatAlertPrice(item.alert_type, item.price, item.alert_active)}
              </Text>
            </View>

            <View
              style={[
                styles.AlertPrice_Content,
                {
                  borderColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
                },
              ]}>
              <Text allowFontScaling={false} style={styles.alertPrice}>
                Alert Type
              </Text>
              <Text allowFontScaling={false} style={styles.txt_Price}>
                {item?.alert_type && item?.alert_type === 'Sell Alert' ? 'Red alert' : ''}
                {item?.alert_type && item?.alert_type === 'Buy Alert' ? 'Green Signal' : ''}
                {item?.alert_type && item?.alert_type === 'Price Alert' ? 'Price Alert' : ''}
              </Text>
            </View>
            {/* <View
              style={[
                styles.AlertPrice_Content,
                {
                  borderColor: item?.alert_active === true ? COLORS.PrimaryGreen : '#f35a4d',
                },
              ]}>
              <Text allowFontScaling={false} style={styles.alertPrice}>
                Timeframe
              </Text>
              <Text allowFontScaling={false} style={styles.txt_Price}>
                {item?.timeframe ? item?.timeframe : '-'}
              </Text>
            </View> */}
          </View>
          <Text allowFontScaling={false} style={styles.text_AlertSet}>
            Alert Set On:{' '}
            <Text allowFontScaling={false} style={styles.text_alertTime}>
              {item?.set_alert_time || '-'}
            </Text>
          </Text>
          {!item?.alert_active && (
            <Text allowFontScaling={false} style={styles.text_AlertSet}>
              Alert Triggered On:
              <Text allowFontScaling={false} style={styles.text_alertTime}>
                {item?.triggered_alert_time}
              </Text>
            </Text>
          )}
        </View>
      </>
    );
  });
  // const fetchMoreData = () => {
  //   if (offset < totalPages) {
  //     setOffset(offset + 1);
  //   }
  // };
  // const requestApi = async () => {
  //   let userid = await AsyncStorage.getItem('userId');
  //   if (userid) {
  //     // dispatch(getTotalAlert({userid: userid, per_page: 10, page_no: offset}));
  //   }
  // };
  // useEffect(() => {
  //   requestApi();
  // }, [offset]);

  const renderEmpty = () => {
    return (
      <View style={styles.flex}>
        <View style={styles.emptyView}>
          <Text
            allowFontScaling={false}
            style={{
              color: COLORS.Black,
              marginTop: scaleHeight(20),
              fontFamily: FONTS.RobotoRegular,
              fontSize: normalizeFont(22),
            }}>
            {CONSTANT_TEXT.NO_ALERT}
          </Text>
        </View>
      </View>
    );
  };
  // const renderFooter = () => {
  //   return <View style={styles.flex}>{moreLoading && <ActivityIndicator />}</View>;
  // };
  return (
    <View style={styles.mainContainer}>
      {/* <SafeAreaView style={styles.container}> */}
      {/* <TitleWithBackBtnHeader
          centerTitle={CONSTANT_TEXT.ALERTS}
          onPressBackArrow={handleBack}
        /> */}
      {isLoading ? (
        <View style={styles.loader_Container}>
          <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
        </View>
      ) : (
        <View style={styles.list_Container}>
          <FlatList
            showsHorizontalScrollIndicator={false}
            data={alertData}
            keyExtractor={item => item.id}
            ListHeaderComponent={<Header />}
            renderItem={({item}) => <AlertCart item={item} />}
            // ListFooterComponent={renderFooter}
            ListEmptyComponent={renderEmpty}
            // onEndReachedThreshold={0.2}
            // onEndReached={fetchMoreData}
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
      {/* </SafeAreaView> */}
      <UserGuideModal
        visible={userGuideModalVisible}
        onClose={userGuidCloseModal}
        text_content={tinymcedata[0]?.screen_content}
      />
    </View>
  );
};
export default AlertScreen;
