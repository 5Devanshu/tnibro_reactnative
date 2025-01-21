import React, {FC, useEffect} from 'react';
import {View, Text, TouchableOpacity, ScrollView, FlatList} from 'react-native';
import styles from './styles';
import MainContainer from '../../../Components/MainContainer';
import {COLORS, ROUTE_NAME, styleBase} from '../../../Constants/enums';
import {navigation, popToBack} from '../../../Navigation/NavigationService';
import {Loader} from '../../../Components/Loader';
import {payment_history} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {formatDate_InNumber} from '../../../screens/Dashboard/TableComponent/utils';

interface SubscriptionHistoryProps {
  //   navigation: any;
}
interface IndexData {
  item: any;
  index: number;
}
const SubscriptionHistory: FC<SubscriptionHistoryProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {ishistoryload, ispayment_historySuccess} = paymentData;

  const [userPayment, setUserPayment] = React.useState([]); /// api plaan data response
  const GetSubsPlan = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(payment_history({userid: userid}));
    }
  };
  useEffect(() => {
    if (isFocused) {
      GetSubsPlan();
    }
  }, [isFocused]);

  useEffect(() => {
    if (ispayment_historySuccess?.response) {
      setUserPayment(ispayment_historySuccess?.response);
    }
  }, [ispayment_historySuccess]);

  const onPressBackArrow = () => {
    popToBack();
  };
  const PlanContainer: React.FC<IndexData> = props => {
    const {item, index} = props;
    return (
      <View style={styles.cardContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation(ROUTE_NAME.INVOICE_SCREEN, {id: item?.id});
          }}>
          <View style={styleBase.inrowspaceBetween}>
            <View>
              <Text style={styles.txtHead} allowFontScaling={false}>
                {item?.product}
              </Text>
              {item?.payment_id && (
                <Text style={styles.transationNo} allowFontScaling={false}>
                  Transaction No :
                </Text>
              )}
              {item?.payment_id && (
                <Text style={styles.transationNo} allowFontScaling={false}>
                  {item?.payment_id ?? item?.payment_id}
                </Text>
              )}
            </View>
            <Text style={styles.txtamount} allowFontScaling={false}>
              ₹{item?.amount}
            </Text>
          </View>
          <Text style={styles.dateno} allowFontScaling={false}>
            {formatDate_InNumber(item?.payment_date)}
          </Text>
          <Text
            style={[
              styles.txtActive,
              {
                color: item?.payment_refund
                  ? COLORS.Binance_green
                  : item?.payment_status === false
                  ? COLORS.Binance_red
                  : COLORS.Binance_green,
              },
            ]}
            allowFontScaling={false}>
            {item?.payment_refund
              ? 'Refunded'
              : item?.payment_status === false
              ? 'Failed'
              : 'Success'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  const HistoryEmpty = () => {
    return (
      <View style={styles.noDataView}>
        <Text style={styles.noDataTitle} allowFontScaling={false}>
          No History Found
        </Text>
      </View>
    );
  };
  return (
    <MainContainer>
      <TitleWithBackBtnHeader onPressBackArrow={onPressBackArrow} centerTitle="" />
      {ishistoryload ? (
        <Loader />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
          <View style={styleBase.inrowspaceBetween}>
            <Text allowFontScaling={false} style={styles.Header_Text}>
              Your Payment History
            </Text>
          </View>
          <FlatList
            data={userPayment}
            renderItem={({item, index}) => <PlanContainer item={item} index={index} />}
            keyExtractor={(item, index) => index.toString()}
            ListEmptyComponent={() => <HistoryEmpty />}
            showsVerticalScrollIndicator={false}
          />
        </ScrollView>
      )}
    </MainContainer>
  );
};
export default React.memo(SubscriptionHistory);
