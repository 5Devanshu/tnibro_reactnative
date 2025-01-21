import React, {FC, useEffect, useState} from 'react';
import {View, Text, StyleSheet, TextInput, Alert, ScrollView} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import {normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../../Constants/enums';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {useDispatch, useSelector} from 'react-redux';
import FONTS from '../../../Constants/enums/Fonts';
import GradientButton from '../../../Components/Button/GradientButton';
import {createNewTicket, resetCreatTicket} from '../../../apis/Onboarding/News_ipo/News_ipoSlice';
import {goBack, popToBack} from '../../../Navigation/NavigationService';

interface SubscriptionScreenProps {
  navigation: any;
}

const CreateTicketScreen: FC<SubscriptionScreenProps> = ({navigation}) => {
  const onPressBack = () => {
    navigation.goBack();
  };
  const [istitle, setTitle] = React.useState('');
  const [isdescription, setDescription] = React.useState('');

  const [file, setFile] = useState(null);

  const dispatch = useDispatch();

  const SupportTicketData = useSelector((state: any) => state.news_ipoSlice);
  const {isLoads, iscreateTicketSuccess, iscreateTicketFail} = SupportTicketData;

  const handleDonePress = async () => {
    let obj = {
      title: istitle,
      description: isdescription,
      status: 'open',
      priority: 'low',
    };
    dispatch(createNewTicket(obj));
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
        {candelable: false},
      );
    }
  }, [iscreateTicketSuccess]);

  return (
    <MainContainer bgColor="#FFF">
      <TitleWithBackBtnHeader centerTitle="Customer Care" onPressBackArrow={onPressBack} />
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.label} allowFontScaling={false}>
            Title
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
            style={[styles.input2, {maxHeight: 200}]}
            value={isdescription}
            onChangeText={setDescription}
            placeholder="Enter Description"
            multiline
          />
          <GradientButton onPress={handleDonePress} text="DONE" style={{paddingHorizontal: 80}} />
        </View>
      </ScrollView>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    marginTop: 60,
  },
  label: {
    fontSize: normalizeFont(16),
    marginBottom: scaleHeight(12),
    color: '#2C362C',
    marginLeft: scaleWidth(12),
    fontFamily: FONTS.RobotoBold,
  },
  input: {
    borderColor: '#B6B6B6',
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
    borderRadius: scaleWidth(8),
    fontSize: normalizeFont(15),
    paddingVertical: 11,
    color: '#000',
    height: scaleHeight(60),
  },
  input2: {
    borderColor: '#B6B6B6',
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
    borderRadius: scaleWidth(8),
    fontSize: normalizeFont(15),
    paddingVertical: scaleHeight(21),
    color: '#000',
    height: 200,
    textAlignVertical: 'top', // This ensures the text starts from the top
  },
  button: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  fileContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  pdfText: {
    fontSize: 16,
    color: '#000',
  },
});
export default React.memo(CreateTicketScreen);
