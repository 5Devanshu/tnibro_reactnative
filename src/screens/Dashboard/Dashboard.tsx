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
} from 'react-native';
import TableComponent from './TableComponent';
import {useSelector, useDispatch} from 'react-redux';
import {
  getTabsData,
  getTabClickData,
  uploadFcmToken,
  getAlert,
} from '../../apis/Onboarding/authenticationSlice';
import { getDashboardTabData } from '../../apis/Onboarding/dashboardTabDataSlice';
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import { FixedValue } from '../../Constants/enums/numberEnum';
import { GlobalStyleValues } from '../../Constants/enums/globalStyleEnum';
import { COLORS } from '../../Constants/enums/colorsEnum';
import DropdownComnComponent from '../../Components/DropdownComponent/DropdownComponent';

const Dashboard: React.FC = (props: any) => {
  const authenticationData = useSelector((state: any) => state.authentication);
  const dashboardTabData = useSelector((state) => state.dashboardTabData);
  const {
    tabsData,
    tabClickData,
    isTableDataFailure,
    userData,
    isFcmUploadSuccess,
    fcmToken,
    noTabClickData,
  } = authenticationData;
  const { isDashboardTabDataError, isDashboardTabDataSuccess } = dashboardTabData;
  const {height} = Dimensions.get('window');

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTabsData());
    updateFcmToken();
  }, []);
  useEffect(() => {
    dispatch(getDashboardTabData());
  }, [])
  const [activeItem, setActiveItem] = useState<any>('');

  useEffect(() => {
    const backAction = () => {
      Alert.alert('', CONSTANT_TEXT.ARE_YOUSURE_GO_BACK, [
        {
          text: CONSTANT_TEXT.CANCEL,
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
    <AppLayout title={CONSTANT_TEXT.DASHBOARD} onBackPress={handleGoBack} isDashboard>
      {tabsData.length > 0 ? (
        <View style={{ backgroundColor: '#fff', paddingHorizontal: 10, flex: 1 }}>
          <View style={{ flexDirection: 'row', }}>
            <DropdownComnComponent
              title='segment'
              data={isDashboardTabDataSuccess?.response?.segment}
              defaultValue='All'
              onSelect={(value: any) => {
                console.log(value)
              }}
            />
            <DropdownComnComponent
              title='sector'
              data={isDashboardTabDataSuccess?.response?.sector}
              defaultValue='All'
              onSelect={(value: any) => {
                console.log(value)
              }}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <DropdownComnComponent
              title='timeframe'
              data={isDashboardTabDataSuccess?.response?.timeframe}
              defaultValue='All'
              onSelect={(value: any) => {
                console.log(value)
              }}
            />
            <View style={{
              borderRadius: FixedValue.CONSTANT_VALUE_10,
              margin: FixedValue.CONSTANT_VALUE_5,
              backgroundColor: COLORS.green,
              alignSelf: GlobalStyleValues.CENTER,
              marginTop: FixedValue.CONSTANT_VALUE_20,
              flexDirection: GlobalStyleValues.ROW,
              alignItems: GlobalStyleValues.CENTER,
              padding: FixedValue.CONSTANT_VALUE_3,
            }}
            >
              <Text>auto Refresh</Text>
              <View style={{ height: 20, width: 20, backgroundColor: 'white', borderRadius: 10 }} />
            </View>
          </View>
          {/* <ScrollView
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
          </ScrollView> */}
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
                    <Text style={styles.noDataLabel}>{CONSTANT_TEXT.NO_DATA_FOUNG}</Text>
                  </View>
                ):(
                  <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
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
          textContent={CONSTANT_TEXT.LOADING}
          textStyle={styles.spinnerTextStyle}
          overlayColor="rgba(0, 0, 0, 0.5)"
        />
      )}
    </AppLayout>
  );
};

export default Dashboard;
