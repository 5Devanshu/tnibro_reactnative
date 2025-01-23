import React, {FC, useEffect} from 'react';
import {View, Text, TouchableOpacity, ScrollView, FlatList, StyleSheet} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {COLORS, styleBase} from '../../../Constants/enums';
import {popToBack} from '../../../Navigation/NavigationService';
import {Loader} from '../../../Components/Loader';
import {payment_history} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {formatDate_InNumber} from '../../../screens/Dashboard/TableComponent/utils';
import MainContainer from '../../../Components/MainContainer';
import { addCommaToCurrency } from '../../../utils/digitCommaSeparator';
import styles from './styles';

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
  interface PlanContainerProps {
    item: {
      id: string;
      product: string;
      payment_id?: string;
      amount: number;
      payment_date: string;
      payment_refund?: boolean;
      payment_status?: boolean;
    };
  }

  const PlanContainer: React.FC<PlanContainerProps> = ({ item }) => {
    const navigation = useNavigation();
  
    const handlePress = () => {
      navigation.navigate('InvoiceScreen', { id: item.id }); // Replace 'InvoiceScreen' with your route name
    };
  
    const getStatusText = () => {
      if (item.payment_refund) return 'Refunded';
      return item.payment_status === false ? 'Failed' : 'Success';
    };
  
    const getStatusColor = () => {
      if (item.payment_refund) return COLORS.Binance_green;
      return item.payment_status === false ? COLORS.Binance_red : COLORS.Binance_green;
    };
  
    return (
      <View style={style.cardContainer}>
        <TouchableOpacity onPress={handlePress}>
          <View style={style.inrowSpaceBetween}>
            <View>
              <Text style={style.txtHead} allowFontScaling={false}>
                {item.product}
              </Text>
              {item.payment_id && (
                <>
                  <Text style={style.transactionNo} allowFontScaling={false}>
                    Transaction No:
                  </Text>
                  <Text style={style.transactionNo} allowFontScaling={false}>
                    {item.payment_id}
                  </Text>
                </>
              )}
            </View>
            <Text style={style.txtAmount} allowFontScaling={false}>
              ₹ {addCommaToCurrency(item.amount)}
            </Text>
          </View>
          <Text style={style.dateNo} allowFontScaling={false}>
            {formatDate_InNumber(item.payment_date)}
          </Text>
          <Text
            style={[styles.txtActive, { color: getStatusColor() }]}
            allowFontScaling={false}
          >
            {getStatusText()}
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
            renderItem={({item, index}) => <PlanContainer item={item} />}
            keyExtractor={(item, index) => index.toString()}
            ListEmptyComponent={() => <HistoryEmpty />}
            showsVerticalScrollIndicator={false}
          />
        </ScrollView>
      )}
    </MainContainer>
  );
};
const style = StyleSheet.create({
  cardContainer: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inrowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txtHead: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  transactionNo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
  txtAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  dateNo: {
    fontSize: 14,
    color: '#000',
    marginVertical: 4,
  },
  txtActive: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default React.memo(SubscriptionHistory);

