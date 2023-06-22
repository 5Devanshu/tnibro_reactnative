import AppLayout from '../../Components/AppLayout';
import React, { useState, useEffect } from 'react';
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
import { useSelector, useDispatch } from 'react-redux';
import {
  uploadFcmToken,
  getAlert,
} from '../../apis/Onboarding/authenticationSlice';
import { dashboardScreener } from '../../apis/Onboarding/dashboardScreenerSlice';
import { getDashboardTabData } from '../../apis/Onboarding/dashboardTabDataSlice';
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './style';
import { CONSTANT_TEXT } from '../../Constants/enums/constantText';
import { FixedValue } from '../../Constants/enums/numberEnum';
import { GlobalStyleValues } from '../../Constants/enums/globalStyleEnum';
import { COLORS } from '../../Constants/enums/colorsEnum';
import DropdownComnComponent from '../../Components/DropdownComponent/DropdownComponent';
import IMAGES from '../../Constants/enums/ImagesEnum';

interface Data {
  segment: string;
  sector: string;
  timeframe: string;
}
const Dashboard: React.FC<any> = (props: any) => {

  const authenticationData = useSelector((state: any) => state.authentication);
  const dashboardTabData = useSelector((state: any) => state.dashboardTabData);
  const isDashboardTabData = useSelector((state: any) => state.dashboardscreener)
  const {
    userData,
    isFcmUploadSuccess,
    fcmToken,
  } = authenticationData;
  const { isDashboardTabDataError, isDashboardTabDataSuccess } = dashboardTabData;
  const { isdashboardScreenerSuccess, } = isDashboardTabData;
  const { height } = Dimensions.get('window');
  const dispatch = useDispatch();

  const [data, setData] = useState<Data>({
    segment: 'cash',
    sector: 'all',
    timeframe: '1-d'
  })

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
      dispatch(
        getAlert({ userId: userid }),
      );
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
        { text: 'YES', onPress: () => BackHandler.exitApp() },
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
    dispatch(
      dashboardScreener({
        segment: data?.segment,
        sector: data?.sector,
        timeframe: data?.timeframe,
      })
    )
  }, [data])

  // console.log(data)
  const handleClickItem = (type: keyof Data, value: string) => {
    setData(currentState => {
      return { ...currentState, [type]: value }
    })
  }
  return (
    <AppLayout title={CONSTANT_TEXT.DASHBOARD} onBackPress={handleGoBack} isDashboard>

      {<View style={{ backgroundColor: '#fff', paddingHorizontal: 10, flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <DropdownComnComponent
            title='segment'
            data={isDashboardTabDataSuccess?.response?.segment}
            defaultValue='cash'
            onSelect={(segment: string) => {
              handleClickItem("segment", segment?.value as string);
            }}
          />
          <DropdownComnComponent
            title='sector'
            data={isDashboardTabDataSuccess?.response?.sector}
            defaultValue='all'
            onSelect={(sector: object) => { handleClickItem("sector", sector?.value) }}
          />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <DropdownComnComponent
            title='timeframe'
            data={isDashboardTabDataSuccess?.response?.timeframe}
            defaultValue='1-d'
            onSelect={(timeframe: object) => { handleClickItem("timeframe", timeframe?.value) }}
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
        <View style={[styles.tableBox, { height: (height * 80.5) / 100 }]}>

          {/* {tabClickData.length === 0 ? (
            <View style={styles.loaderContainer}>
              {isTableDataFailure 
                ? (
                     <Text style={styles.danger}>{isTableDataFailure}</Text>
                     ) : noTabClickData ? (
                      <View style={{ width: '100%', alignItems: 'center' }}>
                       <Image
                         alt=""
                       resizeMode="contain"
                       style={styles.rightIcon}
                        source={require('../../assets/alert.png')}
                       />
                       <Text style={styles.noDataLabel}>{CONSTANT_TEXT.NO_DATA_FOUNG}</Text>
                     </View>
                   ) : (
                    <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
                        )
              }
            </View>
          ) : (
            <TableComponent />
          )} */}

          {isdashboardScreenerSuccess.length === 0 ? (
            <View style={styles.loaderContainer}>
              <Image source={IMAGES.Alert} style={styles.rightIcon} resizeMode='contain' />
              <Text style={styles.noDataLabel}>{CONSTANT_TEXT.NO_DATA_FOUNG}</Text>
            </View>
          ) : (<TableComponent />)}
        </View>
      </View>}
    </AppLayout>
  );
};

export default Dashboard;
