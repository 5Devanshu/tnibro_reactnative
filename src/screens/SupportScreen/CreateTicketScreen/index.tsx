import React, { FC, useEffect, useState } from 'react';
import axios from 'axios';
import { View, Text, StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import { COLORS, normalizeFont, scaleHeight, scaleWidth } from '../../../Constants/enums';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import { useDispatch, useSelector } from 'react-redux';
import FONTS from '../../../Constants/enums/Fonts';
import GradientButton from '../../../Components/Button/GradientButton';
import { createNewTicket, resetCreatTicket } from '../../../apis/Onboarding/News_ipo/News_ipoSlice';
import { goBack } from '../../../Navigation/NavigationService';

interface SubscriptionScreenProps {
  navigation: any;
}

const CreateTicketScreen: FC<SubscriptionScreenProps> = ({ navigation }) => {
  const onPressBack = () => {
    navigation.goBack();
  };
  const [istitle, setTitle] = React.useState('');
  const [isdescription, setDescription] = React.useState('');
  const dispatch = useDispatch();
  const SupportTicketData = useSelector((state: any) => state.news_ipoSlice);
  const { iscreateTicketSuccess } = SupportTicketData;
  const authenticationData = useSelector((state: any) => state.authentication);
  const response = authenticationData?.getProfileSuccess ?? {};
  const username = response.username ?? '';
  const email = response.email ?? '';
  const phoneno = response.phoneno ?? '';

  const handleDonePress = async () => {
    let obj = {
      title: istitle,
      description: isdescription,
      status: 'open',
      priority: 'low',
    };
    let params = {
      "PersonName": username,
      "CompanyName": "Stockyaari",
      "MobileNo": phoneno,
      "MobileNo1": "",
      "MobileNo2": "",
      "EmailID": email,
      "EmailID1": "",
      "EmailID2": "",
      "City": "",
      "State": "",
      "Country": "",
      "CountryCode": "+91",
      "CountryCode1": "",
      "CountryCode2": "",
      "PinCode": "",
      "ResidentialAddress": "",
      "OfficeAddress": "",
      "SourceName": "App",
      "MediumName": "",
      "CampaignName": "",
      "InitialRemarks": isdescription,
      "isdescription":isdescription,
      "title": istitle,
    }
    kit19ApiCall(params)
    dispatch(createNewTicket(obj));
  };

  const kit19ApiCall = async (payload) => {
    const url = 'https://sipapi.kit19.com/Enquiry/Add';
    const headers = {
      'Content-Type': 'application/json',
      'kit19-Auth-Key': '65280d7f4b2c43028d5cae7a5b9e6a1e'
    };
    try {
      const response = await axios.post(url, payload, { headers });
      return response.data;
    } catch (error) {
      return null;
    }
  };

  useEffect(() => {
    if (iscreateTicketSuccess) {
      setTitle('');
      setDescription('');
      dispatch(resetCreatTicket());
      Alert.alert(
        'Ticket Created',
        'Your ticket has been created successfully!',
        [
          {
            text: 'OK',
            onPress: () => goBack(),
          },
        ],
        { candelable: false },
      );
    }
  }, [iscreateTicketSuccess]);

  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader centerTitle="Customer Care" onPressBackArrow={onPressBack} />
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text style={styles.label} allowFontScaling={false}>
            Title Case
          </Text>
          <TextInput
            style={styles.input}
            value={istitle}
            onChangeText={setTitle}
            placeholder="Enter Title"
          />
          <Text style={styles.label} allowFontScaling={false}>
            Description
          </Text>
          <TextInput
            style={[styles.input2, { maxHeight: 200 }]}
            value={isdescription}
            onChangeText={setDescription}
            placeholder="Enter Description"
            multiline
          />
          <GradientButton
            onPress={handleDonePress}
            text="DONE"
            style={{
              paddingHorizontal: scaleWidth(100),
            }}
            mainstyle={{ borderRadius: scaleWidth(26) }}
          />
        </View>
      </ScrollView>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: scaleWidth(30),
    marginTop: scaleHeight(60),
    marginBottom: scaleHeight(500),
  },
  label: {
    fontSize: normalizeFont(16),
    marginBottom: scaleHeight(12),
    color: '#151716',
    marginLeft: scaleWidth(12),
    fontFamily: FONTS.RobotoBold,
  },
  input: {
    borderColor: '#4BD874',
    borderWidth: 1,
    marginBottom: scaleHeight(16),
    paddingHorizontal: scaleWidth(8),
    borderRadius: scaleWidth(8),
    fontSize: normalizeFont(15),
    paddingVertical: scaleHeight(11),
    color: '#4A4A4A',
    height: scaleHeight(60),
  },
  input2: {
    borderColor: '#4BD874',
    borderWidth: 1,
    marginBottom: scaleHeight(16),
    paddingHorizontal: scaleWidth(8),
    borderRadius: scaleWidth(8),
    fontSize: normalizeFont(15),
    paddingVertical: scaleHeight(21),
    color: '#4A4A4A',
    height: scaleHeight(200),
    textAlignVertical: 'top', // This ensures the text starts from the top
  },
});
export default React.memo(CreateTicketScreen);
