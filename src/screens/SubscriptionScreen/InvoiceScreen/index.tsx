import React, {useEffect} from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet, ScrollView} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import MainContainer from '../../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../../Navigation/setTopLevelNavigator';
import FONTS from '../../../Constants/enums/Fonts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {invoice_detail} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {formatDate_InNum24} from '../../../screens/Dashboard/TableComponent/utils';
import {getProfileData} from '../../../apis/Onboarding/authenticationSlice';
import {Loader} from '../../../Components/Loader';

interface InvoiceScreenProps {
  route: any;
}
const InvoiceScreen: React.FC<InvoiceScreenProps> = ({route}) => {
  const {id} = route.params;
  console.log(id);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const paymentData = useSelector((state: any) => state.CreateSubscSlice);
  const {isinvoiceload, isinvoiceSuccess} = paymentData;
  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess} = authenticationData;
  const [userInvoice, setUserInvoice] = React.useState('');
  const getProfileDetails = () => {
    AsyncStorage.getItem('userId').then(userId => {
      dispatch(
        getProfileData({
          userId: userId,
        }),
      );
    });
  };
  useEffect(() => {
    if (isFocused) {
      getProfileDetails();
    }
  }, [isFocused]);
  const GetInvoice = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(invoice_detail({userid: userid, payment_id: id}));
    }
  };
  useEffect(() => {
    if (isFocused) {
      GetInvoice();
    }
  }, [isFocused]);

  useEffect(() => {
    if (isinvoiceSuccess?.response) {
      setUserInvoice(isinvoiceSuccess?.response);
    }
  }, [isinvoiceSuccess]);

  const onPressBackArrow = () => goBack();

  return (
    <MainContainer bgColor="#fff">
      <TitleWithBackBtnHeader onPressBackArrow={onPressBackArrow} centerTitle="Invoice" />

      {isinvoiceload ? (
        <Loader />
      ) : (
        <View style={{marginHorizontal: scaleWidth(30), flex: 1}}>
          <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
            <Image
              source={IMAGES.Logotnibro_New}
              style={{
                marginTop: scaleHeight(20),
                height: scaleHeight(71.39),
                width: scaleWidth(120),
              }}
            />
            <Text
              style={{
                color: '#000',
                fontSize: normalizeFont(10),
                fontFamily: FONTS.RobotoRegular,
                marginTop: scaleHeight(30),
              }}
              allowFontScaling={false}>
              STOCK YAARI TECHNOLOGIES pvt. ltd.{'\n'}2nd Floor, Plot No 756{'\n'}Udyog Vihar Phase
              5,
              {'\n'}Gurugram Haryana-122016.{'\n'}billing@stockyaari.com {'\n'}GSTIN:
              06ABMCS2604Q1ZV
            </Text>
            <Text
              style={{
                marginTop: scaleHeight(30),
                color: '#000',
                fontFamily: FONTS.RobotoMedium,
                fontSize: normalizeFont(12),
              }}
              allowFontScaling={false}>
              {getProfileSuccess?.email}
            </Text>

            <Text
              style={{
                marginTop: scaleHeight(30),
                color: '#000',
                fontFamily: FONTS.RobotoRegular,
                fontSize: normalizeFont(12),
              }}
              allowFontScaling={false}>
              invoice No. {userInvoice?.payment_id}
            </Text>

            <View style={{borderWidth: 0.5, marginVertical: scaleHeight(16)}} />
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.TxtDate} allowFontScaling={false}>
                Date
              </Text>
              <Text style={styles.TxtDate} allowFontScaling={false}>
                {formatDate_InNum24(userInvoice?.payment_date)}
              </Text>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.TxtDate} allowFontScaling={false}>
                description
              </Text>
              <Text style={styles.TxtDate} allowFontScaling={false}>
                Stockyaari Premium
              </Text>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.TxtDate} allowFontScaling={false}>
                Amount
              </Text>
              <Text style={styles.TxtDate} allowFontScaling={false}>
                ₹{userInvoice?.amount}
              </Text>
            </View>
            <View style={{borderWidth: 0.5, marginBottom: scaleHeight(13)}} />
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={[styles.TxtDate, styles.TxtBold]} allowFontScaling={false}>
                TOTAL
              </Text>
              <Text style={[styles.TxtDate, styles.TxtBold]} allowFontScaling={false}>
                ₹{userInvoice?.amount}
              </Text>
            </View>
            <Text style={[styles.TxtDate, {marginTop: 20}]} allowFontScaling={false}>
              Payment Method: online
            </Text>
            <Text style={styles.paymentate} allowFontScaling={false}>
              Payment Date: {formatDate_InNum24(userInvoice?.payment_date)}
            </Text>
            <Text style={styles.TxtDate} allowFontScaling={false}>
              Reference ID: {userInvoice?.provider_order_id}
            </Text>
            <Text style={styles.TxtDate} allowFontScaling={false}>
              Place of Supply: Haryana
            </Text>
            <Text
              style={[styles.TxtDate, {marginBottom: scaleHeight(20)}]}
              allowFontScaling={false}>
              SAC Code: 998319
            </Text>
          </ScrollView>
        </View>
      )}
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  TxtDate: {
    color: '#000',
    fontFamily: FONTS.RobotoRegular,
    fontSize: normalizeFont(13),
    marginBottom: scaleHeight(13),
  },
  paymentate: {
    color: '#000',
    fontFamily: FONTS.RobotoRegular,
    fontSize: normalizeFont(13),
  },
  TxtBold: {
    fontFamily: FONTS.RobotoBlack,
  },
});
export default React.memo(InvoiceScreen);
