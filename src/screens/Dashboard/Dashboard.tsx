import AppLayout from '../../Components/AppLayout';
import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Dimensions,
  Text,
  TouchableWithoutFeedback,
  ActivityIndicator,
  Alert,
  BackHandler,
} from 'react-native';
import TableComponent from './TableComponent';
import {useSelector, useDispatch} from 'react-redux';
import {
  getTabsData,
  getTabClickData,
  uploadFcmToken,
  getAlert,
} from '../../apis/Onboarding/authenticationSlice';
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Dashboard: React.FC = (props: any) => {
  const authenticationData = useSelector((state: any) => state.authentication);
  const {
    tabsData,
    tabClickData,
    isTableDataFailure,
    userData,
    isFcmUploadSuccess,
    fcmToken,
    noTabClickData,
  } = authenticationData;
  const {height} = Dimensions.get('window');

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTabsData());
    updateFcmToken();
  }, []);

  const [activeItem, setActiveItem] = useState<any>('');

  useEffect(() => {
    const backAction = () => {
      Alert.alert('', 'Are you sure you want to go back?', [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        {text: 'YES', onPress: () => BackHandler.exitApp()},
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (tabsData.length > 0) {
      setActiveItem(tabsData[0].scan_name);
      dispatch(
        getTabClickData({
          id: tabsData[0]?.id,
          segment: tabsData[0]?.segment,
        }),
      );
    }
  }, [tabsData]);

  const handleGoBack = () => {
    props?.navigation.openDrawer();
  };

  const updateFcmToken = async () => {
    const userid = await AsyncStorage.getItem('userId');
    if (userid && fcmToken) {
      dispatch(
        uploadFcmToken({
          userId: userid,
          FCM_token: fcmToken?.token,
        }),
      );
      dispatch(
        getAlert({userId: userid}),
      );
    }
  };

  const handleClickItem = (item: any) => {
    if (item.scan_name !== activeItem) {
      setActiveItem(item.scan_name);
      dispatch(
        getTabClickData({
          id: item.id,
          segment: item.segment,
        }),
      );
    }
  };

  useEffect(() => {
    if (userData?.id) {
      if (!isFcmUploadSuccess) {
        AsyncStorage.getItem('fcmToken').then(value => {
          dispatch(
            uploadFcmToken({
              userId: userData?.id,
              FCM_token: value,
            }),
          );
        });
      }
    }
  }, [userData]);


  return (
    <AppLayout title="Dashboard" onBackPress={handleGoBack} isDashboard>
      {tabsData.length > 0 ? (
        <View style={{ backgroundColor:'#fff', paddingHorizontal: 10 }}>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={styles.tabContainer}>
            {tabsData.length > 0
              ? tabsData?.map((item: any, index: number) => {
                  return (
                    <TouchableWithoutFeedback key={`dashTabs${index}`} onPress={() => handleClickItem(item)}>
                      {activeItem.toLowerCase() === item.scan_name.toLocaleLowerCase() ? (
                        <View
                          style={{
                            ...styles.tabItem,
                            ...styles.shadowClass,
                          }}>
                          <Text
                            style={{
                              ...styles.tabLabel,
                              color:
                                activeItem.toLowerCase() === item.scan_name.toLocaleLowerCase()
                                  ? '#000'
                                  : '#000',
                            }}>
                            {item.scan_name}
                          </Text>
                        </View>
                      ) : (
                        <View
                          style={{
                            ...styles.tabItem,
                            borderRightWidth: 1,
                            borderRightColor: 'gray',
                          }}>
                          <Text
                            style={{
                              ...styles.tabLabel,
                              color:
                                activeItem.toLowerCase() === item.scan_name.toLocaleLowerCase()
                                  ? '#000'
                                  : '#000',
                            }}>
                            {item.scan_name}
                          </Text>
                        </View>
                      )}
                    </TouchableWithoutFeedback>
                  );
                })
              : null}
          </ScrollView>
          <View style={[styles.tableBox, {height: (height * 80.5) / 100}]}>
            {tabClickData.length === 0 ? (
              <View style={styles.loaderContainer}>
                {isTableDataFailure ? (
                  <Text style={styles.danger}>{isTableDataFailure}</Text>
                ) : noTabClickData ? (
                  <View style={{width: '100%', alignItems:'center'}}>
                    <Image
                      alt=""
                      resizeMode="contain"
                      style={styles.rightIcon}
                      source={require('../../assets/alert.png')}
                    />
                    <Text style={styles.noDataLabel}>No Data Found</Text>
                  </View>
                ):(
                  <ActivityIndicator size="large" color="blue" />
                )}
              </View>
            ) : (
              <TableComponent />
            )}
          </View>
        </View>
      ) : (
        <Spinner
          visible={true}
          textContent={'Loading...'}
          textStyle={styles.spinnerTextStyle}
          overlayColor="rgba(0, 0, 0, 0.5)"
        />
      )}
    </AppLayout>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, paddingTop: 30, backgroundColor: '#fff'},
  head: {height: 40, backgroundColor: '#f1f8ff'},
  header: {height: 50, backgroundColor: '#537791'},
  text: {textAlign: 'center', fontWeight: '100'},
  dataWrapper: {marginTop: -1},
  row: {height: 40, backgroundColor: '#E7E6E1'},
  tabContainer: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: '#BFBFBF',
    borderRadius: 7,
    padding: 5,
  },
  tabLabel: {
    color: '#000',
    textTransform: 'capitalize',
    fontFamily: 'Montreal-Light',
  },
  tabItem: {
    marginTop: 5,
    flex: 1,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  shadowClass: {
    marginTop:0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 20,
    backgroundColor: '#fff',
    borderRadius: 7,
    height: 40,
  },
  activeTabStyle: {
    backgroundColor: '#fff',
  },
  activeTabTextStyle: {
    color: '#000',
  },
  spinnerTextStyle: {
    color: 'white',
  },
  loaderContainer: {
    height: '100%',
    justifyContent: 'center',
  },
  danger: {
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  rightIcon: {
    width: 50,
    height: 50,
    tintColor: '#CCCCCC'
  },
  noDataLabel: {
    color: '#CCCCCC',
    fontFamily: 'Montreal-Light',
    fontSize: 16
  },
  tableBox: {
    borderWidth: 1,
    borderColor:'#f5f5f5',
    backgroundColor:'#f5f5f5',
    elevation: 5,
    marginTop: 10,
    borderRadius:10
  }
});

export default Dashboard;
