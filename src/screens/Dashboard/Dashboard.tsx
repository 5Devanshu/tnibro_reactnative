import AppLayout from '../../Components/AppLayout';
import React, {useState, useEffect} from 'react';
import {
  View,
  ScrollView,
  Image,
  Dimensions,
  Text,
  TouchableWithoutFeedback,
  ActivityIndicator,
  Alert,
  BackHandler,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import TableComponent from './TableComponent/TableComponent';
import {useSelector, useDispatch} from 'react-redux';
import {uploadFcmToken, getAlert} from '../../apis/Onboarding/authenticationSlice';
import {dashboardScreener, setCurrentPage} from '../../apis/Onboarding/dashboardScreenerSlice';
import {getDashboardTabData} from '../../apis/Onboarding/dashboardTabDataSlice';
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import {FixedValue} from '../../Constants/enums/numberEnum';
import {GlobalStyleValues} from '../../Constants/enums/globalStyleEnum';
import {COLORS} from '../../Constants/enums/colorsEnum';
import DropdownComnComponent from '../../Components/DropdownComponent/DropdownComponent';
import IMAGES from '../../Constants/enums/ImagesEnum';
import SwitchToggle from 'react-native-switch-toggle';
import {setClearFilter} from '../../apis/Onboarding/selectedFiltersSlice';
import DeviceInfo from 'react-native-device-info';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import FONTS from '../../Constants/enums/Fonts';
import {scaleWidth} from '../../Constants/enums/Dimensions';
import HorizontalButtonGroup from './TableComponent/chip';
import {getGainerData} from '../../apis/Onboarding/gainerSlice';
import {getWatchlist} from '../../apis/Onboarding/watchlistSlice';
import Toast from 'react-native-toast-message';

interface Data {
  segment?: string;
  sector?: string;
  timeframe?: string;
}
interface SelectedDataProps {
  segment?: string;
  recommend_type?: string;
  timeframe?: string;
  sector?: string;
}
interface DropdownItem {
  label1: string;
  value: string;
}
const Dashboard: React.FC<any> = (props: any) => {
  const authenticationData = useSelector((state: any) => state.authentication);
  const dashboardTabData = useSelector((state: any) => state.dashboardTabData);
  const isDashboardTabData = useSelector((state: any) => state.dashboardscreener);
  const {userData, isFcmUploadSuccess, fcmToken} = authenticationData;
  const {
    isDashboardTabDataError,
    TabDataErrorMsg,
    isDashboardTabDataSuccess,
    isTabScreenerSaveData,
    isloader,
    noDataFound,
  } = dashboardTabData;
  const {
    isdashboardScreenerSuccess,
    isTableDataFailure,
    noTabClickData,
    loader,
    isScreenerSaveData,
    totalPages,
    currentPage,
  } = isDashboardTabData;
  // const [isScrollTrue, setisScrollTrue] = useState<boolean>(false);

  const {height} = Dimensions.get('window');
  const dispatch = useDispatch();
  const isFocused = useIsFocused(); // Get the focused state
  const navigation = useNavigation();

  const [data, setData] = useState<Data>({
    segment: 'cash',
    sector: 'all',
    timeframe: '1-d',
  });
  const [selectData, setSelectData] = useState({
    segment: 'cash',
    recommend_type: 'Buy',
    timeframe: 'latest',
    sector: 'all',
  });
  const [screenerData, setScreenerData] = React.useState<any[]>([]);
  const [TableData, setTableData] = React.useState<any[]>([]);
  const [screenerFilterData, setScreenerFilterData] = React.useState<any[]>([]);
  // const [selectedStockCategory, setSelectedStockCategory] = useState('all');
  const [isAutoRefreshEnabled, setAutoRefreshEnabled] = useState(true); ///use for autorefreshing
  const watchListData = useSelector((state: any) => state.totalWatchlist);
  const {isWatchlistSuccess} = watchListData;
  const [deviceDetail, setDeviceDetail] = useState({
    getUniqueId: '',
    getDeviceName: '',
    getDeviceType: '',
  });
  const Recommended = [
    {index: '1', label: 'Buy', value: 'Buy'},
    {index: '2', label: 'Sell', value: 'Sell'},
  ];
  const prevDay = [
    {index: '1', label: 'Today', value: 'latest'},
    {index: '2', label: '1-day ago', value: '1-day-ago'},
    {index: '3', label: '2-day ago', value: '2-day-ago'},
    {index: '4', label: '3-day ago', value: '3-day-ago'},
    {index: '5', label: '4-day ago', value: '4-day-ago'},
    {index: '6', label: '5-day ago', value: '5-day-ago'},
    {index: '7', label: '6-day ago', value: '6-day-ago'},
    {index: '8', label: '7-day ago', value: '7-day-ago'},
    {index: '9', label: 'Older', value: 'older'},
  ];
  const Segment = [
    {index: '1', label: 'Cash', value: 'cash'},
    {index: '2', label: 'F&O', value: 'fo'},
    {index: '3', label: 'Futures', value: 'futures'},
    {index: '4', label: 'Mcx', value: 'mcx'},
    {index: '5', label: 'Nifty50', value: 'nifty50'},
    {index: '6', label: 'Nifty100', value: 'nifty100'},
    {index: '7', label: 'Nifty200', value: 'nifty200'},
    {index: '8', label: 'Nifty500', value: 'nifty500'},
  ];
  const Sector = [
    {index: '1', label: 'All', value: 'all'},
    {index: '2', label: 'Healthcare', value: 'healthcare'},
    {index: '3', label: 'Commodities', value: 'commodities'},
    {index: '4', label: 'Metal', value: 'metal'},
    {index: '5', label: 'Auto', value: 'auto'},
    {index: '6', label: 'Fmcg', value: 'fmcg'},
    {index: '7', label: 'Oil&gas', value: 'oil&gas'},
    {index: '8', label: 'Finance', value: 'finance'},
    {index: '9', label: 'Bank', value: 'bank'},
    {index: '10', label: 'IT', value: 'IT'},
    {index: '11', label: 'Industrials', value: 'industrials'},
    {index: '12', label: 'Pharmaceuticals', value: 'pharmaceuticals'},
    {index: '13', label: 'Textiles', value: 'textiles'},
    {index: '14', label: 'Real&estate', value: 'real&estate'},
    {index: '15', label: 'Media', value: 'media'},
    {index: '16', label: 'Hotels', value: 'hotels'},
    {index: '17', label: 'Miscellaneous', value: 'miscellaneous'},
    {index: '18', label: 'Telecom', value: 'telecom'},
    {index: '19', label: 'Metals', value: 'metals'},
  ];
  useEffect(() => {
    // call the function show all the watchlist
    if (isFocused) getWatchlist();
  }, [isFocused]);

  const renderWatchlist =
    isWatchlistSuccess &&
    isWatchlistSuccess?.response.map(item => {
      return {
        index: item.id,
        label: item?.name,
        value: JSON.stringify(item?.id),
      };
    });
  const CombinedArray = Segment.concat(renderWatchlist);

  const handleButton1Press = () => {
    props?.navigation.navigate('GainerLooserScreen', {
      segment: selectData.segment,
      category: 'gainer',
    });
  };

  const handleButton2Press = () => {
    props?.navigation.navigate('GainerLooserScreen', {
      segment: selectData.segment,
      category: 'loser',
    });
  };
  const handleButton3Press = () => {
    props?.navigation.navigate('OptionScreen');
  };

  const Taabs = [
    // {text: 'Options', onPress: handleButton3Press}, //
    {text: 'Top Gainer', onPress: handleButton1Press},
    {text: 'Top savers', onPress: handleButton2Press},
  ];
  const getDeviceInfo = async () => {
    const UniqueId = await DeviceInfo.getUniqueId();
    const deviceName = await DeviceInfo.getDeviceName();
    const DeviceType = await DeviceInfo.getDeviceType();
    setDeviceDetail({
      getUniqueId: UniqueId,
      getDeviceName: deviceName,
      getDeviceType: DeviceType,
    });
  };
  useEffect(() => {
    getDeviceInfo();
  }, []);
  useEffect(() => {
    // Run the storeClickData function whenever the 'data' variable changes
    storeClickData();
  }, [data]);
  useEffect(() => {
    // Run the fetchSelectedData function only once when the component mounts
    fetchSelectedData();
  }, []);
  const storeClickData = async () => {
    // Function to store the clicked data in AsyncStorage
    try {
      await AsyncStorage.setItem('segment_Detail', JSON.stringify(selectData)); // Store the 'data' variable in AsyncStorage as a string
    } catch (error) {
      console.log('error storing clicked data:::', error);
    }
  };
  const fetchSelectedData = async () => {
    // Function to fetch the selected data from AsyncStorage
    try {
      const storedData = await AsyncStorage.getItem('segment_Detail'); // Retrieve the stored data from AsyncStorage
      // console.log('stored_dropdown_data:', storedData); // Log the retrieved data
      if (storedData) {
        setSelectData(JSON.parse(storedData)); // If the stored data exists, parse it from a string to an object and update the 'data' variable
      }
    } catch (error) {
      console.log('Error retrieving selected dropdown data:', error); // Log an error message if there's an error retrieving the data
    }
  };
  const handleToggle = async () => {
    // Function to save the switch state in AsyncStorage
    setAutoRefreshEnabled(!isAutoRefreshEnabled);
    try {
      await AsyncStorage.setItem('autoRefreshEnabled', JSON.stringify(!isAutoRefreshEnabled));
    } catch (error) {
      console.log('Error saving switch state:', error);
    }
  };
  useEffect(() => {
    const loadToggleState = async () => {
      try {
        const storeRefrestState = await AsyncStorage.getItem('autoRefreshEnabled');
        if (storeRefrestState !== null) {
          setAutoRefreshEnabled(JSON.parse(storeRefrestState));
        }
      } catch (error) {
        console.log(error);
      }
    };
    loadToggleState();
  }, []);
  useEffect(() => {
    if (isAutoRefreshEnabled) {
      const interval = setInterval(() => {
        let payload = {
          segment: selectData?.segment,
          recommend_type: selectData?.recommend_type,
          timeframe: selectData?.timeframe,
          sector: selectData.sector,
        };
        dispatch(getDashboardTabData(payload));
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [isAutoRefreshEnabled, selectData]);

  useEffect(() => {
    AsyncStorage.getItem('userId').then(userid => {
      let payload = {
        userid: userid,
        segment: selectData?.segment,
        recommend_type: selectData?.recommend_type,
        timeframe: selectData?.timeframe,
        sector: selectData.sector,
      };
      dispatch(getDashboardTabData(payload));
    });
    updateFcmToken();
  }, []);

  const updateFcmToken = async () => {
    const userid = await AsyncStorage.getItem('userId');
    const oneSignal_userId = await AsyncStorage.getItem('oneSignal_userId');
    if (
      userid &&
      oneSignal_userId &&
      deviceDetail.getDeviceName &&
      deviceDetail.getDeviceType &&
      deviceDetail.getUniqueId
    ) {
      dispatch(
        uploadFcmToken({
          userid: userid,
          notify_token: oneSignal_userId,
          device_name: deviceDetail.getDeviceName,
          device_type: deviceDetail.getDeviceType,
          device_id: deviceDetail.getUniqueId,
        }),
      );
      dispatch(getAlert({userid: userid}));
    }
  };

  useEffect(() => {
    const backAction = () => {
      if (navigation.isFocused()) {
        Alert.alert('', CONSTANT_TEXT.ARE_YOUSURE_GO_BACK, [
          {
            text: CONSTANT_TEXT.CANCEL,
            onPress: () => null,
            style: 'cancel',
          },
          {
            text: 'YES',
            onPress: () => BackHandler.exitApp(),
          },
        ]);
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [navigation]);
  // useEffect(() => {
  //   const backAction = () => {
  //     Alert.alert('', CONSTANT_TEXT.ARE_YOUSURE_GO_BACK, [
  //       {
  //         text: CONSTANT_TEXT.CANCEL,
  //         onPress: () => null,
  //         style: 'cancel',
  //       },
  //       {text: 'YES', onPress: () => BackHandler.exitApp()},
  //     ]);
  //     return true;
  //   };
  //   const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
  //   return () => backHandler.remove();
  // }, []);

  const handleGoBack = () => {
    props?.navigation.openDrawer();
  };
  const handleSearch = () => {
    props?.navigation.navigate('SearchScreen');
  };
  let userid, oneSignal_userId;
  useEffect(() => {
    const fcmTokenSS = async () => {
      userid = await AsyncStorage.getItem('userId');
      oneSignal_userId = await AsyncStorage.getItem('oneSignal_userId');

      if (
        userid &&
        oneSignal_userId &&
        deviceDetail.getDeviceName &&
        deviceDetail.getDeviceType &&
        deviceDetail.getUniqueId
      ) {
        dispatch(
          uploadFcmToken({
            userid: userid,
            notify_token: oneSignal_userId,
            device_name: deviceDetail.getDeviceName,
            device_type: deviceDetail.getDeviceType,
            device_id: deviceDetail.getUniqueId,
          }),
        );
      }
    };
    fcmTokenSS();
  }, [userid, oneSignal_userId, deviceDetail]);
  // useEffect(() => {
  //   if (userData?.id) {
  //     if (!isFcmUploadSuccess) {
  //       AsyncStorage.getItem('fcmToken').then(value => {
  //         dispatch(
  //           uploadFcmToken({
  //             userid: userData?.id,
  //             FCM_token: value,
  //           }),
  //         );
  //       });
  //     }
  //   }
  // }, [userData]);

  // useEffect(() => {
  //   if (isDashboardTabDataSuccess?.status == 'success') {
  //     AsyncStorage.getItem('userId').then(userid => {
  //       let payload = {
  //         segment: data?.segment,
  //         sector: data?.sector,
  //         timeframe: data?.timeframe,
  //         userid: userid,
  //         page_no: 1,
  //         per_page: 20,
  //       };
  //       dispatch(dashboardScreener(payload));
  //     });
  //   }
  // }, [data, isDashboardTabDataSuccess]);
  React.useEffect(() => {
    if (isDashboardTabDataSuccess?.status === 'success') {
      const temp =
        isDashboardTabDataSuccess?.response.length > 0 ? isDashboardTabDataSuccess?.response : [];
      const temp22 =
        isDashboardTabDataSuccess?.response &&
        temp?.slice().sort((a, b) => {
          const num1 = parseFloat(a.previous_recommendation?.pct);
          const num2 = parseFloat(b.previous_recommendation?.pct);
          return num2 - num1;
        });
      // setTableData(isDashboardTabDataSuccess?.response);
      setTableData(temp22);
    }
  }, [isDashboardTabDataSuccess?.response]);
  // React.useEffect(() => {
  //   if (isScrollTrue) {
  //     setScreenerData([]);
  //     setScreenerFilterData([]);
  //     if (
  //       isdashboardScreenerSuccess?.response &&
  //       Array.isArray(isdashboardScreenerSuccess.response) &&
  //       isdashboardScreenerSuccess?.status == 'success'
  //     ) {
  //       setScreenerData(isdashboardScreenerSuccess.response);
  //       setScreenerFilterData(isScreenerSaveData);
  //       setisScrollTrue(false);
  //       dispatch(setCurrentPage(1)); //
  //     }
  //   } else if (isdashboardScreenerSuccess?.status === 'success') {
  //     if (
  //       isdashboardScreenerSuccess?.response &&
  //       Array.isArray(isdashboardScreenerSuccess.response)
  //     ) {
  //       setScreenerData(oldData => [...oldData, ...isdashboardScreenerSuccess.response]);
  //       setScreenerFilterData(prevData => [...prevData, ...isScreenerSaveData]);
  //     }
  //   }
  // }, [isdashboardScreenerSuccess?.status]);

  // const handleClickItem = (type: keyof Data, value: string) => {
  //   setData(currentState => {
  //     return {...currentState, [type]: value};
  //   });
  //   setisScrollTrue(true);
  // };
  const handleSelectedItem = (type: keyof SelectedDataProps, value: string) => {
    setSelectData(currentState => {
      return {...currentState, [type]: value};
    });
  };
  // const handleSectorData = sec => {
  //   console.log('sector', sec);
  //   // setSelectedStockCategory(sec);
  // };

  useEffect(() => {
    AsyncStorage.getItem('userId').then(userid => {
      let payload = {
        userid: userid,
        segment: selectData?.segment,
        recommend_type: selectData?.recommend_type,
        timeframe: selectData?.timeframe,
        sector: selectData.sector,
      };
      dispatch(getDashboardTabData(payload));
    });
  }, [selectData]);

  // Function to clear filters
  // const clearFilters = async () => {
  //   dispatch(setClearFilter()); // Dispatch the "setClearFilter" action to reset the selected filters to initial state
  //   // Define an object with empty filter values
  //   const emptyFilters = {
  //     segment: 'cash',
  //     sector: 'all',
  //     timeframe: '1-d',
  //   };
  //   setData(emptyFilters); // Update the data with empty filter values
  //   await AsyncStorage.removeItem('segment_Detail'); // Remove the 'segment_Detail' item from AsyncStorage
  // };
  const toastConfig = {
    success: internalState => (
      <View
        style={{
          width: '90%',
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 10,
          paddingVertical: 20,
          borderLeftColor: 'green',
          borderLeftWidth: 2,
        }}>
        <Text allowFontScaling={false} style={{color: '#000', fontWeight: '600'}}>
          {internalState.text1}
        </Text>
        <Text allowFontScaling={false} style={{color: '#000', fontWeight: '400'}}>
          {internalState.text2}
        </Text>
      </View>
    ),
    error: internalState => (
      <View
        style={{
          width: '90%',
          backgroundColor: '#FF3B3F',
          paddingHorizontal: 10,
          paddingVertical: 20,
        }}>
        <Text allowFontScaling={false} style={{color: '#FFFFFF', fontWeight: '600'}}>
          {internalState.text1}
        </Text>
        <Text allowFontScaling={false} style={{color: '#FFFFFF', fontWeight: '400'}}>
          {internalState.text2}
        </Text>
      </View>
    ),
    info: () => {},
    any_cuntom_type: () => {},
  };
  return (
    <AppLayout
      title={CONSTANT_TEXT.DASHBOARD}
      onBackPress={handleGoBack}
      handleSearch={handleSearch}
      rightControl={() => (
        <>
          <TouchableWithoutFeedback
            style={{marginLeft: 10}}
            onPress={() => {
              props?.navigation.navigate('AlertScreen');
            }}>
            <Image
              alt=""
              resizeMode="contain"
              style={styles.rightIcon2}
              source={IMAGES.Notification_icon}
            />
          </TouchableWithoutFeedback>
        </>
      )}
      // isDashboard
      threeLine>
      <StatusBar backgroundColor="#DFFFE8" barStyle="dark-content" />
      <View style={{backgroundColor: '#DFFFE8', marginTop: 30, flex: 1}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: '#DFFFE8',
            paddingHorizontal: 30,
          }}>
          <DropdownComnComponent
            title="segment"
            data={CombinedArray}
            Value={selectData.segment}
            defaultValue="cash"
            height={300}
            onSelect={(segment: DropdownItem) => {
              handleSelectedItem('segment', segment?.value);
            }}
          />
          <DropdownComnComponent
            title="sector"
            height={350}
            data={Sector}
            Value={selectData.sector}
            defaultValue="all"
            onSelect={(sector: DropdownItem) => {
              console.log('sector', sector);
              handleSelectedItem('sector', sector?.value);
            }}
          />
          {/* <DropdownComnComponent
            title="timeframe"
            data={isDashboardTabDataSuccess?.response?.timeframe}
            Value={data.timeframe}
            defaultValue="1-d"
            height={300}
            onSelect={(timeframe: DropdownItem) => {
              handleClickItem('timeframe', timeframe?.value);
            }}
          /> */}
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: '#DFFFE8',
            paddingHorizontal: 30,
            marginTop: 22,
          }}>
          <DropdownComnComponent
            title="Recommended"
            height={550}
            Value={selectData.recommend_type}
            data={Recommended}
            defaultValue="all"
            onSelect={(Recommended: DropdownItem) => {
              handleSelectedItem('recommend_type', Recommended?.value);
            }}
          />
          <DropdownComnComponent
            title="Day"
            height={550}
            Value={selectData.timeframe}
            data={prevDay}
            defaultValue="all"
            onSelect={(timeframe: DropdownItem) => {
              handleSelectedItem('timeframe', timeframe?.value);
            }}
          />

          <>
            {/* <View
              style={{
                alignSelf: 'flex-end',
                flexDirection: 'column',
              }}>
              <View style={{position: 'absolute', top: -15}}>
                <Text
                  style={{
                    color: '#303030',
                    // fontFamily: FONTS.OpenSansRegular,
                    fontSize: 12,
                    width: 100,
                  }}>
                  {CONSTANT_TEXT.AUTO_REFRESH}
                </Text>
              </View>
              <SwitchToggle
                switchOn={isAutoRefreshEnabled}
                 onPress={handleToggle}
                circleColorOn="white"
                circleColorOff="white"
                backgroundColorOn={COLORS.PrimaryGreen}
                backgroundColorOff="lightgray"
                containerStyle={{
                  width: 47,
                  height: 23,
                  borderRadius: 25,
                  padding: 5,
                }}
                circleStyle={{
                  width: 16,
                  height: 16,
                  borderRadius: 10,
                }}
              />
            </View> */}

            {/* <TouchableOpacity
              style={{
                alignSelf: 'flex-end',
                backgroundColor: COLORS.PrimaryGreen,
                paddingVertical: 5,
                paddingHorizontal: 7,
              }}
              onPress={clearFilters}>
              <Text
                style={{
                  color: COLORS.PrimaryWhite,
                  // fontFamily: FONTS.OpenSansRegular,
                  fontSize: 10,
                }}>
                Clear filter
              </Text>
            </TouchableOpacity> */}
          </>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: '#pink',
            paddingHorizontal: 30,
            marginTop: 10,
            // flex:1,
          }}>
          <HorizontalButtonGroup
            Taabs={Taabs}
            isAutoRefreshEnabled={isAutoRefreshEnabled}
            handleToggle={handleToggle}
          />
        </View>
        <>
          {/* <View
          style={[styles.tableBox, {height: (height * 76.5) / 100, paddingLeft: scaleWidth(10)}]}>
          {loader ? (
            <View style={styles.loaderContainer}>
              {isTableDataFailure ? (
                <Text style={styles.danger}>{isTableDataFailure}</Text>
              ) : noTabClickData ? (
                <View style={{width: '100%', alignItems: 'center'}}>
                  <Image source={IMAGES.Alert} style={styles.rightIcon} resizeMode="contain" />
                  <Text style={styles.noDataLabel}>{CONSTANT_TEXT.NO_DATA_FOUNG}</Text>
                </View>
              ) : (
                <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
              )}
            </View>
          ) : (
            <TableComponent
              isdashboardScreenerSuccess={isdashboardScreenerSuccess?.response}
              isScreenerSaveData={screenerFilterData}
              tableStocksData={screenerData}
              setTableStockeData={setScreenerData}
            />
          )}
        </View> */}
        </>

        <View
          style={[
            styles.tableBox,
            {
              height: Platform.OS === 'ios' ? (height * 70.5) / 100 : (height * 68.5) / 100,
              paddingLeft: scaleWidth(10),
            },
          ]}>
          {isloader ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
            </View>
          ) : TabDataErrorMsg ? (
            <View style={styles.loaderContainer}>
              <Text allowFontScaling={false} style={styles.danger}>
                {TabDataErrorMsg}
              </Text>
            </View>
          ) : noDataFound ? (
            <View style={styles.loaderContainer}>
              <Image source={IMAGES.Alert} style={styles.rightIcon} resizeMode="contain" />
              <Text allowFontScaling={false} style={styles.noDataLabel}>
                {CONSTANT_TEXT.NO_DATA_FOUNG}
              </Text>
            </View>
          ) : (
            <TableComponent
              isdashboardScreenerSuccess={isDashboardTabDataSuccess?.response}
              isScreenerSaveData={isTabScreenerSaveData?.response}
              tableStocksData={TableData}
              setTableStockeData={setTableData}
              noDataFound={noDataFound}
              // selectedStockCategory={selectedStockCategory}
              // setSelectedStockCategory={setSelectedStockCategory}
              // selectData={selectData}
            />
          )}
        </View>
        <Toast
          config={toastConfig}
          ref={ref => {
            Toast.setRef(ref);
          }}
        />
      </View>
    </AppLayout>
  );
};

export default Dashboard;
