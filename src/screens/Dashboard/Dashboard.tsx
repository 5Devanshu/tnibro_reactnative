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
import {useNavigation} from '@react-navigation/native';
import FONTS from '../../Constants/enums/Fonts';
import {scaleWidth} from '../../Constants/enums/Dimensions';
interface Data {
  segment?: string;
  sector?: string;
  timeframe?: string;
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
  const {isDashboardTabDataError, isDashboardTabDataSuccess} = dashboardTabData;
  const {
    isdashboardScreenerSuccess,
    isTableDataFailure,
    noTabClickData,
    loader,
    isScreenerSaveData,
    totalPages,
    currentPage,
  } = isDashboardTabData;
  const [isScrollTrue, setisScrollTrue] = useState<boolean>(false);

  const {height} = Dimensions.get('window');
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [data, setData] = useState<Data>({
    segment: 'cash',
    sector: 'all',
    timeframe: '1-d',
  });
  const [screenerData, setScreenerData] = React.useState<any[]>([]);
  const [screenerFilterData, setScreenerFilterData] = React.useState<any[]>([]);
  const [isAutoRefreshEnabled, setAutoRefreshEnabled] = useState(true); ///use for autorefreshing
  const [deviceDetail, setDeviceDetail] = useState({
    getUniqueId: '',
    getDeviceName: '',
    getDeviceType: '',
  });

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
      await AsyncStorage.setItem('segment_Detail', JSON.stringify(data)); // Store the 'data' variable in AsyncStorage as a string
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
        setData(JSON.parse(storedData)); // If the stored data exists, parse it from a string to an object and update the 'data' variable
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
        const params = {
          segment: data?.segment,
          sector: data?.sector,
          timeframe: data?.timeframe,
        };
        dispatch(dashboardScreener(params));
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [isAutoRefreshEnabled, data]);

  useEffect(() => {
    dispatch(getDashboardTabData());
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

  useEffect(() => {
    if (isDashboardTabDataSuccess?.status == 'success') {
      AsyncStorage.getItem('userId').then(userid => {
        let payload = {
          segment: data?.segment,
          sector: data?.sector,
          timeframe: data?.timeframe,
          userid: userid,
          page_no: 1,
          per_page: 20,
        };
        dispatch(dashboardScreener(payload));
      });
    }
  }, [data, isDashboardTabDataSuccess]);

  React.useEffect(() => {
    if (isScrollTrue) {
      setScreenerData([]);
      setScreenerFilterData([]);
      if (
        isdashboardScreenerSuccess?.response &&
        Array.isArray(isdashboardScreenerSuccess.response) &&
        isdashboardScreenerSuccess?.status == 'success'
      ) {
        setScreenerData(isdashboardScreenerSuccess.response);
        setScreenerFilterData(isScreenerSaveData)
        setisScrollTrue(false);
        dispatch(setCurrentPage(1)); //
      }
    } else if (isdashboardScreenerSuccess?.status === 'success') {
      if (
        isdashboardScreenerSuccess?.response &&
        Array.isArray(isdashboardScreenerSuccess.response)
      ) {
        setScreenerData(oldData => [...oldData, ...isdashboardScreenerSuccess.response]);
        setScreenerFilterData(prevData => [...prevData, ...isScreenerSaveData]);
      }
    }
  }, [isdashboardScreenerSuccess?.status]);

  const handleClickItem = (type: keyof Data, value: string) => {
    setData(currentState => {
      return {...currentState, [type]: value};
    });
    setisScrollTrue(true);
  };
  // Function to clear filters
  const clearFilters = async () => {
    dispatch(setClearFilter()); // Dispatch the "setClearFilter" action to reset the selected filters to initial state
    // Define an object with empty filter values
    const emptyFilters = {
      segment: 'cash',
      sector: 'all',
      timeframe: '1-d',
    };
    setData(emptyFilters); // Update the data with empty filter values
    await AsyncStorage.removeItem('segment_Detail'); // Remove the 'segment_Detail' item from AsyncStorage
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
              // props?.navigation.navigate('SearchScreen');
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
            data={isDashboardTabDataSuccess?.response?.segment}
            Value={data.segment}
            defaultValue="cash"
            height={300}
            onSelect={(segment: DropdownItem) => {
              handleClickItem('segment', segment?.value);
            }}
          />
          <DropdownComnComponent
            title="timeframe"
            data={isDashboardTabDataSuccess?.response?.timeframe}
            Value={data.timeframe}
            defaultValue="1-d"
            height={300}
            onSelect={(timeframe: DropdownItem) => {
              handleClickItem('timeframe', timeframe?.value);
            }}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: '#DFFFE8',
            // backgroundColor: 'blue',
            paddingHorizontal: 30,
            marginTop: 22,
          }}>
          <>
            <DropdownComnComponent
              title="sector"
              height={550}
              Value={data.sector}
              data={isDashboardTabDataSuccess?.response?.sector}
              defaultValue="all"
              onSelect={(sector: DropdownItem) => {
                handleClickItem('sector', sector?.value);
              }}
            />
          </>
          <>
            <View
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
            </View>

            <TouchableOpacity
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
            </TouchableOpacity>
          </>
        </View>
        <View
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
              DData={data}
              totalPages={totalPages}
              currentPage={currentPage}
              tableStocksData={screenerData}
              setTableStockeData={setScreenerData}
            />
          )}
        </View>
      </View>
    </AppLayout>
  );
};

export default Dashboard;
