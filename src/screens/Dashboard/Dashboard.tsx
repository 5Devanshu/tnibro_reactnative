import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Image,
  Dimensions,
  Text,
  TouchableWithoutFeedback,
  ActivityIndicator,
  Alert,
  BackHandler,
  StatusBar,
  Platform,
  Linking,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector, useDispatch} from 'react-redux';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import DeviceInfo from 'react-native-device-info';
import VersionCheck from 'react-native-version-check';
import SwitchToggle from 'react-native-switch-toggle';
import {ToastHandler} from '../../utils/utils';
import {uploadFcmToken, getAlert, loginReset} from '../../apis/Onboarding/authenticationSlice';
import {getDashboardTabData} from '../../apis/Onboarding/dashboardTabDataSlice';
import {getGainerData} from '../../apis/Onboarding/gainerSlice';
import {getWatchlist} from '../../apis/Onboarding/watchlistSlice';
import {getTicker} from '../../apis/Onboarding/TickerSlice';
import {setClearFilter} from '../../apis/Onboarding/selectedFiltersSlice';
import {scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {ROUTE_NAME} from '../../Constants/enums';
import {Marquee} from '@animatereactnative/marquee';
import MarqueeView from 'react-native-marquee-view';
import AppLayout from '../../Components/AppLayout';
import DropdownComnComponent from '../../Components/DropdownComponent/DropdownComponent';
import UserGuideModal from '../../Components/Modal/UserGuideModal';
import AnnouncementBanner from './AnnouncementBanner';
import HorizontalButtonGroup from './TableComponent/chip';
import TableComponent from './TableComponent/TableComponent';
import {Recommended, prevDay, Segment, Sector} from '../../utils/dashboardUtils';
import styles from './style';
import {getTokenVerify} from '../../apis/Onboarding/TokenVerifyApi/TokenVerifySlice';
import BackgroundTimer from 'react-native-background-timer';
import BackgroundFetch from 'react-native-background-fetch';
import {getTinymce} from '../../apis/Onboarding/TinymceApi/TinymceSlice';
// interface Data {
//   segment?: string;
//   sector?: string;
//   timeframe?: string;
// }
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
  // const isDashboardTabData = useSelector((state: any) => state.dashboardscreener);
  const tickData = useSelector((state: any) => state.tickerSlice);
  const watchListData = useSelector((state: any) => state.totalWatchlist);
  const TokenVerifyData = useSelector((state: any) => state.TokenVerifySlice);

  const isFocused = useIsFocused(); // Get the focused state
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [selectData, setSelectData] = useState({
    segment: 'cash',
    recommend_type: 'Buy',
    timeframe: 'latest',
    sector: 'all',
  });
  const [deviceDetail, setDeviceDetail] = useState({
    getUniqueId: '',
    getDeviceName: '',
    getDeviceType: '',
  });
  const [isAutoRefreshEnabled, setAutoRefreshEnabled] = useState(true); ///use for autorefreshing
  const [modalVisible, setModalVisible] = React.useState(false);

  const {istickerSuccess} = tickData;
  const {userData, isFcmUploadError, isAccessToken, isGetAlertSuccess, isGetAlertError} =
    authenticationData;
  const {
    isDashboardTabDataError,
    TabDataErrorMsg,
    isDashboardTabDataSuccess,
    isTabScreenerSaveData,
    isloader,
    noDataFound,
  } = dashboardTabData;
  const {isWatchlistSuccess, isWatchlistError} = watchListData;
  const {isTokenVerifySuccess, isTokenVerifyError} = TokenVerifyData;
  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const {isTinymceSuccess, isTinymceFail, isLoading} = TinymceData;

  const {height} = Dimensions.get('window');
  // const [data, setData] = useState<Data>({
  //   segment: 'cash',
  //   sector: 'all',
  //   timeframe: '1-d',
  // });
  const [TableData, setTableData] = React.useState<any[]>([]);
  const [playing, setPlaying] = useState(true);
  const [tinymcedata, setTinymceData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);
  const getTinymceData = async () => {
    dispatch(getTinymce({screen_name: 'dashboard'}));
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
        setModalVisible(true);
      }, 7000); // 5000 milliseconds = 5 seconds
      return () => clearTimeout(timer); // Cleanup function to clear the timer
    }
  }, [isTinymceSuccess]);
  // const onStateChange = useCallback(state => {
  //   if (state === 'ended') {
  //     setPlaying(false);
  //     setModalVisible(false);
  //   }
  // }, []);

  const userGuidCloseModal = () => {
    // setPlaying(false);
    setModalVisible(false);
    setIsClick(false);
  };
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     displayPopup();
  //   }, 4000);
  //   return () => clearTimeout(timer);
  // }, []);

  //   const displayPopup = () => {
  //     Alert.alert(
  //       'Welcome',
  //       `TRADING IS NOT GAMBLING BUT AN EDUCATION. It's our decisions that are responsible for profits and losses. We are committed to providing the best available data to all members of the trading community so that they can make more accurate decisions and achieve higher profits.

  // Red Alert:
  // Profit booking and exiting are crucial, and this is where traders often make mistakes. Therefore, we have introduced the Red Alert, which you can set to indicate when the data suggests a downtrend may begin. This will always help you make decisions with lower risk.

  // Green Signal:
  // Bottom buying is also essential because entering early always carries the lowest risk. To assist with this, we have introduced the Green Signal Alert, which you can set.

  // Create a watchlist and set Green Signal and Red Alert. Trade only in stocks of good companies.
  //       For any suggestions for improvement, please reach out to us on our Instagram channel.`,
  //       [{text: 'OK', onPress: () => console.log('Popup Closed')}],
  //       {cancelable: false},
  //     );
  //   };
  const getWatchListData = async () => {
    //use to show all the listing
    const userid = await AsyncStorage.getItem('userId');
    if (userid) {
      // dispatch(getWatchlist({userid: userid}));
    }
  };

  // useEffect(() => {
  //   // call the function show all the watchlist
  //   if (isFocused) getWatchListData();
  // }, [isFocused]);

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
  const handlePriceAction = () => {
    props?.navigation.navigate('PriceActionScreen');
  };
  const handleRecentTrade = () => {
    props?.navigation.navigate(ROUTE_NAME.NIFTYBANKNIFTYSCREEN);
  };

  const Taabs: Tab[] = [
    // {}
    // {text: 'Options', onPress: handleButton3Press}, //
    // {text: 'Top Gainer', onPress: handleButton1Press},
    // {text: 'Top savers', onPress: handleButton2Press},
    {text: 'New Listing', onPress: handleNewListing},
    // {text: 'Price Action', onPress: handlePriceAction},
    {text: 'Nifty/Banknifty', onPress: handleRecentTrade},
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
  }, [selectData]); //data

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
  const backgroundTask = async () => {
    let payload = {
      segment: selectData?.segment,
      recommend_type: selectData?.recommend_type,
      timeframe: selectData?.timeframe,
      sector: selectData.sector,
    };
    dispatch(getDashboardTabData(payload));
  };
  const startBackgroundTask = async () => {
    BackgroundFetch.configure(
      {
        minimumFetchInterval: 15, // fetch interval in minutes
        stopOnTerminate: false,
        startOnBoot: true,
        enableHeadless: true,
      },
      async taskId => {
        console.log('[BackgroundFetch] taskId: ', taskId);
        await backgroundTask();
        BackgroundFetch.finish(taskId);
      },
      error => {
        console.log('[BackgroundFetch] Failed to configure: ', error);
      },
    );
    BackgroundFetch.start()
      .then(status => {
        console.log('[BackgroundFetch] Started with status: ', status);
      })
      .catch(error => {
        console.log('[BackgroundFetch] Failed to start: ', error);
      });
  };
  const stopBackgroundTask = async () => {
    BackgroundFetch.stop()
      .then(() => {
        console.log('[BackgroundFetch] Stopped');
      })
      .catch(error => {
        console.log('[BackgroundFetch] Failed to stop: ', error);
      });
  };
  const handleToggle = async () => {
    // Function to save the switch state in AsyncStorage
    setAutoRefreshEnabled(!isAutoRefreshEnabled);
    if (isAutoRefreshEnabled) {
      startBackgroundTask();
    } else {
      stopBackgroundTask();
    }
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
      const interval = BackgroundTimer.setInterval(() => {
        let payload = {
          segment: selectData?.segment,
          recommend_type: selectData?.recommend_type,
          timeframe: selectData?.timeframe,
          sector: selectData.sector,
        };
        dispatch(getDashboardTabData(payload));
      }, 900000); //900000 15 mint
      return () => {
        BackgroundTimer.clearInterval(interval);
      };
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
      dispatch(getDashboardTabData(payload)); //comment this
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
      dispatch(getAlert({userid: userid})); //comment this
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
      ToastHandler(false, isDashboardTabDataError?.detail || 'Somthing went wrong');
    }
  }, [isDashboardTabDataError]);
  useEffect(() => {
    if (isWatchlistError && isWatchlistError?.detail) {
      ToastHandler(false, isWatchlistError?.detail || 'Somthing went wrong');
    }
  }, [isWatchlistError]);
  useEffect(() => {
    if (isFcmUploadError) {
      ToastHandler(false, isFcmUploadError?.response || 'Somthing went wrong');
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
            title="Screener"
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
        {istickerSuccess[0] && <AnnouncementBanner istickerSuccess={istickerSuccess} />}

        {/* {istickerSuccess[0] && (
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
                speed={0.2}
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
        )} */}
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
                {CONSTANT_TEXT.NO_DATA_FOUNG} in {selectData.segment.toLocaleUpperCase()}
              </Text>
            </View>
          ) : (
            <TableComponent
              isdashboardScreenerSuccess={isDashboardTabDataSuccess?.response}
              isScreenerSaveData={isTabScreenerSaveData?.response}
              tableStocksData={TableData}
              setTableStockeData={setTableData}
              noDataFound={noDataFound}
              selectData={selectData}
              // selectedStockCategory={selectedStockCategory}
              // setSelectedStockCategory={setSelectedStockCategory}
              // selectData={selectData}
            />
          )}
        </View>
      </View>

      {/* {!isLoading && ( */}
      <UserGuideModal
        visible={modalVisible}
        onClose={userGuidCloseModal}
        // imageUri="https://stockyaari.com/img/mobile/user-guide.jpg" // Pass your image URI as a prop
        // onStateChange={onStateChange}
        // playing={playing}
        text_content={tinymcedata[0]?.screen_content}
      />
      {/* )} */}
    </AppLayout>
  );
};

export default Dashboard;
