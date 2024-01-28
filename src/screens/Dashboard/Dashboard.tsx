import AppLayout from '../../Components/AppLayout';
import React, {useState, useEffect, useCallback} from 'react';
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
  Linking,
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
import {scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import HorizontalButtonGroup from './TableComponent/chip';
import {getGainerData} from '../../apis/Onboarding/gainerSlice';
import {getWatchlist} from '../../apis/Onboarding/watchlistSlice';
import Toast from 'react-native-toast-message';
import VersionCheck from 'react-native-version-check';
import {ToastHandler} from '../../utils/utils';
import {getTicker} from '../../apis/Onboarding/TickerSlice';
import MarqueeView from 'react-native-marquee-view';
import {Marquee} from '@animatereactnative/marquee';
// import UserGuideModal from '../../Components/Modal/UserGuideModal';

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
interface Tab {
  text: string;
  onPress: () => void;
}
const Dashboard: React.FC<any> = (props: any) => {
  const authenticationData = useSelector((state: any) => state.authentication);
  const dashboardTabData = useSelector((state: any) => state.dashboardTabData);
  const isDashboardTabData = useSelector((state: any) => state.dashboardscreener);
  const tickData = useSelector((state: any) => state.tickerSlice);
  const {istickerSuccess} = tickData;
  const {userData, isFcmUploadSuccess, fcmToken, isFcmUploadError} = authenticationData;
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
  const {isWatchlistSuccess, isWatchlistError} = watchListData;
  const [modalVisible, setModalVisible] = React.useState(false);
  
  const [playing, setPlaying] = useState(true);

  const onStateChange = useCallback(state => {
    if (state === 'ended') {
      setPlaying(false);
      setModalVisible(false);
    }
  }, []);
  
  const userGuidCloseModal = () => {
    setPlaying(false);
    setModalVisible(false);
  };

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
    {index: '0', label: 'All', value: 'all'},
    {index: '1', label: 'Agro', value: 'agro'},
    {index: '2', label: 'Agrochemicals', value: 'agrochemicals'},
    {index: '3', label: 'Apparel', value: 'apparel'},
    {index: '4', label: 'Auto', value: 'auto'},
    {index: '5', label: 'Bank', value: 'bank'},
    {index: '6', label: 'Batteries', value: 'batteries'},
    {index: '7', label: 'Beverages', value: 'beverages'},
    {index: '8', label: 'Breweries', value: 'breweries'},
    {index: '9', label: 'Cement', value: 'cement'},
    {index: '10', label: 'Chemicals', value: 'chemicals'},
    {index: '11', label: 'Commodities', value: 'commodities'},
    {index: '12', label: 'Construction', value: 'construction'},
    {index: '13', label: 'Diversified', value: 'diversified'},
    {index: '14', label: 'Education', value: 'education'},
    {index: '15', label: 'Electricals', value: 'electricals'},
    {index: '16', label: 'Electronics', value: 'electronics'},
    {index: '17', label: 'Ethanol', value: 'ethanol'},
    {index: '18', label: 'Finance', value: 'finance'},
    {index: '19', label: 'FMCG', value: 'fmcg'},
    {index: '20', label: 'Glass', value: 'glass'},
    {index: '21', label: 'Healthcare', value: 'healthcare'},
    {index: '22', label: 'Hotels', value: 'hotels'},
    {index: '23', label: 'Industrials', value: 'industrials'},
    {index: '24', label: 'IT', value: 'IT'},
    {index: '25', label: 'Jewellery', value: 'jewellery'},
    {index: '26', label: 'Logistics', value: 'logistics'},
    {index: '27', label: 'Machinery', value: 'machinery'},
    {index: '28', label: 'Maharatna', value: 'maharatna'},
    {index: '29', label: 'Media', value: 'media'},
    {index: '30', label: 'Metal', value: 'metal'},
    {index: '31', label: 'Miniratna', value: 'miniratna'},
    {index: '32', label: 'Miscellaneous', value: 'miscellaneous'},
    {index: '33', label: 'Navratna', value: 'navratna'},
    {index: '34', label: 'Oil & Gas', value: 'oil&gas'},
    {index: '35', label: 'Packaging', value: 'packaging'},
    {index: '36', label: 'Paints', value: 'paints'},
    {index: '37', label: 'Petrochemicals', value: 'petrochemicals'},
    {index: '38', label: 'Pharmaceuticals', value: 'pharmaceuticals'},
    {index: '39', label: 'Power', value: 'power'},
    {index: '40', label: 'Publishing', value: 'publishing'},
    {index: '41', label: 'Ratings', value: 'ratings'},
    {index: '42', label: 'Real Estate', value: 'real&estate'},
    {index: '43', label: 'Renewable', value: 'renewable'},
    {index: '44', label: 'Retail', value: 'retail'},
    {index: '45', label: 'Rubber', value: 'rubber'},
    {index: '46', label: 'Shipbuilding', value: 'shipbuilding'},
    {index: '47', label: 'Sugar', value: 'sugar'},
    {index: '48', label: 'Telecom', value: 'telecom'},
    {index: '49', label: 'Textiles', value: 'textiles'},
    {index: '50', label: 'Trading', value: 'trading'},
    {index: '51', label: 'Tyres', value: 'tyres'},
    {index: '52', label: 'Utilities', value: 'utilities'},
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
  const handleNewListing = () => {
    props?.navigation.navigate('NewListingScreen');
  };

  const Taabs: Tab[] = [
    // {}
    // {text: 'Options', onPress: handleButton3Press}, //
    // {text: 'Top Gainer', onPress: handleButton1Press},
    // {text: 'Top savers', onPress: handleButton2Press},
    {text: 'New Listing', onPress: handleNewListing},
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
      }, 900000);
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
  useEffect(() => {
    setModalVisible(true); // open userguide modal
  }, []);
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
      setTableData(temp22);
    }
  }, [isDashboardTabDataSuccess?.response]);

  useEffect(() => {
    if (isDashboardTabDataError && isDashboardTabDataError?.detail) {
      ToastHandler(false, 'User not found' || 'Somthing went wrong');
    }
  }, [isDashboardTabDataError]);
  useEffect(() => {
    if (isWatchlistError && isWatchlistError?.detail) {
      ToastHandler(false, isWatchlistError?.detail || 'Somthing went wrong');
    }
  }, [isWatchlistError]);
  useEffect(() => {
    if (isFcmUploadError) {
      ToastHandler(false, isFcmUploadError?.response);
    }
  }, [isFcmUploadError]);
  const handleSelectedItem = (type: keyof SelectedDataProps, value: string) => {
    setSelectData(currentState => {
      return {...currentState, [type]: value};
    });
  };

  useEffect(() => {
    const checkAppVersion = async () => {
      try {
        let versionConfig = {};
        const currentVersion = VersionCheck.getCurrentVersion();
        const bundleId = 'org.reactjs.native.example.tnibro';
        if (Platform.OS === 'ios') {
          const packageName = await VersionCheck.getPackageName();
          const countryName = await VersionCheck.getCountry();
          versionConfig['provider'] = () =>
            fetch(
              `https://itunes.apple.com/${countryName.toLowerCase()}/lookup?bundleId=${packageName}`,
            )
              .then(r => r.json())
              .then(res => res?.results[0]?.version || currentVersion);
        }

        const latestVersion =
          Platform.OS === 'ios'
            ? await VersionCheck.getLatestVersion(versionConfig)
            : await VersionCheck.getLatestVersion({
                provider: 'playStore',
                packageName: 'com.tnibro',
                ignoreErrors: true,
              });

        if (latestVersion > currentVersion) {
          Alert.alert(
            'Update Required',
            'A new version of the app is available. Please update to continue using the app.',
            [
              {
                text: 'Update now',
                style: 'default',
                onPress: () => {
                  Linking.openURL(
                    Platform.OS === 'ios'
                      ? // ? VersionCheck.getAppStoreUrl({appID: '1664406057'})
                        'https://apps.apple.com/in/app/stockyaari/id1664406057'
                      : VersionCheck.getPlayStoreUrl({packageName: 'com.tnibro'})['_j'],
                  );
                },
              },
              {
                text: 'Cancel',
                onPress: () => {
                  // Optional: Add any actions you want to perform when the user cancels the update
                },
                style: 'cancel',
              },
            ],
            {cancelable: false, onDismiss: () => console.log('Alert dismissed')},
          );
        } else {
          // App is up-to-date; proceed with the app
        }
      } catch (error) {
        // Handle error while checking app version
        console.error('Error checking app version:', error);
      }
    };
    checkAppVersion();
  }, []);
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
  useEffect(() => {
    AsyncStorage.getItem('userId').then(userid => {
      let payload = {
        userid: userid,
      };
      dispatch(getTicker(payload));
    });
  }, []);

  const toastConfig = {
    success: internalState => (
      <View
        style={{
          width: '90%',
          backgroundColor: '#FFFFFF',
          paddingHorizontal: scaleWidth(10),
          paddingVertical: scaleHeight(20),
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
          paddingHorizontal: scaleWidth(10),
          paddingVertical: scaleHeight(20),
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
            paddingHorizontal: scaleWidth(30),
          }}>
          <DropdownComnComponent
            title="Segment"
            data={CombinedArray}
            Value={selectData.segment}
            defaultValue="cash"
            height={300}
            onSelect={(segment: DropdownItem) => {
              handleSelectedItem('segment', segment?.value);
            }}
          />
          <DropdownComnComponent
            title="Sector/Category"
            height={350}
            data={Sector}
            Value={selectData.sector}
            defaultValue="all"
            onSelect={(sector: DropdownItem) => {
              handleSelectedItem('sector', sector?.value);
            }}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: '#DFFFE8',
            paddingHorizontal: scaleWidth(30),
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
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: '#DFFFE8',
            paddingHorizontal: scaleWidth(30),
            marginTop: 10,
            // flex:1,
          }}>
          <HorizontalButtonGroup
            Taabs={Taabs}
            isAutoRefreshEnabled={isAutoRefreshEnabled}
            handleToggle={handleToggle}
          />
        </View>

        {istickerSuccess[0] && (
          <View style={{paddingVertical: scaleHeight(5), backgroundColor: '#fff'}}>
            {Platform.OS === 'ios' ? (
              <MarqueeView
                style={{
                  backgroundColor: '#d2ebda',
                  paddingVertical: scaleHeight(5),
                  width: '100%',
                }}>
                <Text style={{color: '#5d5d5d', fontWeight: 'bold'}}>
                  {istickerSuccess[0]?.announcement_description}
                </Text>
              </MarqueeView>
            ) : (
              <Marquee
                spacing={20}
                speed={0.5}
                style={{
                  backgroundColor: '#d2ebda',
                  paddingVertical: scaleHeight(5),
                  width: '100%',
                }}>
                <Text style={{color: '#5d5d5d', fontWeight: 'bold'}}>
                  {istickerSuccess[0]?.announcement_description}
                </Text>
              </Marquee>
            )}
          </View>
        )}
        <View
          style={[
            styles.tableBox,
            {
              marginTop: scaleHeight(10),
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
      {/* <UserGuideModal
        visible={modalVisible}
        onClose={userGuidCloseModal}
        imageUri="https://stockyaari.com/img/mobile/user-guide.jpg" // Pass your image URI as a prop
        onStateChange={onStateChange}
        playing={playing}
      /> */}
    </AppLayout>
  );
};

export default Dashboard;
