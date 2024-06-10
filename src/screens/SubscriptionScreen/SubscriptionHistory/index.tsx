import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView, FlatList} from 'react-native';
import styles from './styles';
import MainContainer from '../../../Components/MainContainer';
import {COLORS, ROUTE_NAME, normalizeFont, styleBase} from '../../../Constants/enums';
import {navigation, popToBack} from '../../../Navigation/NavigationService';
import {Loader} from '../../../Components/Loader';
import {payment_history} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import BackWithCenterIcons from '../../../Components/BackButton/BackWithCenterIcons';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';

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
  const {ishistoryload, ispayment_historySuccess, ispayment_historyFail} = paymentData;

  const [userPayment, setUserPayment] = React.useState([]); /// api plaan data response
  //   const [planListItem, setPlanListItem] = React.useState(null); /// plan listing item
  //   // const [topupList, setTopUpList] = useState(null); /// user topup plan
  //   const topupList = isuser_topup_planSuccess && isuser_topup_planSuccess?.response;

  useEffect(() => {
    const GetSubsPlan = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(payment_history({userid: userid}));
      }
    };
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
          {item?.payment_date}
        </Text>
        <Text
          style={[
            styles.txtActive,
            {color: item?.payment_status === true ? COLORS.Binance_green : COLORS.Binance_red},
          ]}
          allowFontScaling={false}>
          {item?.payment_status === false ? 'failed' : 'Success'}
        </Text>
      </View>
    );
  };
  return (
    <MainContainer>
      <TitleWithBackBtnHeader onPressBackArrow={onPressBackArrow} centerTitle="" />
      {/* <LinearGradient colors={['#DFFFE8', '#fff']} style={styles.graidentView}> */}
      {/* {isLoadinguser_subs ? (
          <Loader />
        ) : ( */}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
        <View style={styleBase.inrowspaceBetween}>
          <Text allowFontScaling={false} style={styles.Header_Text}>
            Your Plan History
          </Text>
        </View>
        <FlatList
          data={userPayment}
          renderItem={({item, index}) => <PlanContainer item={item} index={index} />}
          keyExtractor={(item, index) => index.toString()}
        />
        <Text allowFontScaling={false} style={styles.textDesc}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
          been the industry's standard dummy text ever since the 1500s, when anspecimen book.
        </Text>
        <Text allowFontScaling={false} style={styles.textTermsCon}>
          Terms And Conditions / Privacy Policy
        </Text>
      </ScrollView>
      {/* )} */}
      {/* </LinearGradient> */}
    </MainContainer>
  );
};
export default React.memo(SubscriptionHistory);
