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
} from 'react-native';
import TableComponent from './TableComponent/TableComponent';
import {useSelector, useDispatch} from 'react-redux';
import {uploadFcmToken, getAlert} from '../../apis/Onboarding/authenticationSlice';
import {dashboardScreener} from '../../apis/Onboarding/dashboardScreenerSlice';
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
  const {isdashboardScreenerSuccess, isTableDataFailure, noTabClickData, loader} =
    isDashboardTabData;
  const {height} = Dimensions.get('window');
  const dispatch = useDispatch();

  const [data, setData] = useState<Data>({
    segment: 'cash',
    sector: 'all',
    timeframe: '1-d',
  });
  const [isAutoRefreshEnabled, setAutoRefreshEnabled] = useState(false);
  const handleToggle = () => {
    setAutoRefreshEnabled(!isAutoRefreshEnabled);
  };

  useEffect(() => {
    dispatch(getDashboardTabData());
    updateFcmToken();
  }, []);
  const updateFcmToken = async () => {
    const userid = await AsyncStorage.getItem('userId');
    if (userid && fcmToken) {
      dispatch(
        uploadFcmToken({
          userId: userid,
          FCM_token: fcmToken?.token,
        }),
      );
      dispatch(getAlert({userId: userid}));
    }
  };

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

  const handleGoBack = () => {
    props?.navigation.openDrawer();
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

  useEffect(() => {
    if (isDashboardTabDataSuccess?.status == 'success') {
      dispatch(
        dashboardScreener({
          segment: data?.segment,
          sector: data?.sector,
          timeframe: data?.timeframe,
        }),
      );
    }
  }, [data, isDashboardTabDataSuccess]);

  useEffect(() => {
    if (isAutoRefreshEnabled) {
      const interval = setInterval(() => {
        dispatch(
          dashboardScreener({
            segment: data?.segment,
            sector: data?.sector,
            timeframe: data?.timeframe,
          }),
        );
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [isAutoRefreshEnabled, data]);

  const handleClickItem = (type: keyof Data, value: string) => {
    setData(currentState => {
      return {...currentState, [type]: value};
    });
  };
  return (
    <AppLayout title={CONSTANT_TEXT.DASHBOARD} onBackPress={handleGoBack} isDashboard>
      <View style={{backgroundColor: '#fff', paddingHorizontal: 10, flex: 1}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <DropdownComnComponent
            title="segment"
            data={isDashboardTabDataSuccess?.response?.segment}
            defaultValue="cash"
            height={300}
            onSelect={(segment: DropdownItem) => {
              handleClickItem('segment', segment?.value);
            }}
          />
          <DropdownComnComponent
            title="sector"
            height={550}
            data={isDashboardTabDataSuccess?.response?.sector}
            defaultValue="all"
            onSelect={(sector: DropdownItem) => {
              handleClickItem('sector', sector?.value);
            }}
          />
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <DropdownComnComponent
            title="timeframe"
            data={isDashboardTabDataSuccess?.response?.timeframe}
            defaultValue="1-d"
            height={300}
            onSelect={(timeframe: DropdownItem) => {
              handleClickItem('timeframe', timeframe?.value);
            }}
          />
          <View style={{alignSelf: GlobalStyleValues.CENTER}}>
            <Text style={{color: COLORS.Black}}>
              {CONSTANT_TEXT.AUTO_REFRESH} {isAutoRefreshEnabled ? 'On' : 'Off'}
            </Text>
            <SwitchToggle
              switchOn={isAutoRefreshEnabled}
              onPress={handleToggle}
              circleColorOn="white"
              circleColorOff="white"
              backgroundColorOn="green"
              backgroundColorOff="lightgray"
              containerStyle={{
                width: 60,
                height: 30,
                borderRadius: 25,
                padding: 5,
              }}
              circleStyle={{
                width: 20,
                height: 20,
                borderRadius: 10,
              }}
            />
          </View>
          <TouchableOpacity style={{alignSelf: GlobalStyleValues.CENTER,backgroundColor:'pink',padding:5}}>
            <Text>Clear filter</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.tableBox, {height: (height * 80.5) / 100}]}>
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
            <TableComponent />
          )}
        </View>
      </View>
    </AppLayout>
  );
};

export default Dashboard;
