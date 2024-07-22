import React, {FC, useEffect, useState} from 'react';
import {View, Text, Image, StyleSheet, TextInput, Alert, Button} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import {normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../../Constants/enums';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {useDispatch, useSelector} from 'react-redux';
import FONTS from '../../../Constants/enums/Fonts';
import GradientButton from '../../../Components/Button/GradientButton';
import {createNewTicket} from '../../../apis/Onboarding/News_ipo/News_ipoSlice';
import {popToBack} from '../../../Navigation/NavigationService';
import DocumentPicker, { types }  from 'react-native-document-picker';
import RNFS from 'react-native-fs';

interface SubscriptionScreenProps {
  navigation: any;
}
const CreateTicketScreen: FC<SubscriptionScreenProps> = ({navigation}) => {
  const onPressBack = () => {
    navigation.goBack();
  };
  const [istitle, setTitle] = React.useState('');
  const [isdescription, setDescription] = React.useState('');

  const [selectedFile, setSelectedFile] = useState(null);

  const dispatch = useDispatch();

  const SupportTicketData = useSelector((state: any) => state.news_ipoSlice);
  const {isLoads, iscreateTicketSuccess, iscreateTicketFail} = SupportTicketData;

  // console.log('selectedFile', selectedFile);
  // console.log('selectedFile-----', selectedFile?.[0]);
  // console.log('iscreateTicketSuccess', iscreateTicketSuccess);
  // console.log('iscreateTicketFail-----', iscreateTicketFail);

  const SelectDoc = async () => {
    try {
      const response = await DocumentPicker.pick({
        // type: [DocumentPicker.types.allFiles],
        type: [types.pdf],

      });
      const page =0;
      const { uri } = await PdfThumbnail.generate(
        response?.[FixedValue.CONSTANT_VALUE_0]?.uri,
        page,
      );
      // const fileSize = await RNFS.stat(res.uri);
      // const maxSize = 5 * 1024 * 1024;

      // console.log('res', res);
      // if (fileSize.size > maxSize) {
      //   Alert.alert('File Size Limit Exceeded', 'Please select a file up to 5 MB.');
      // } else {
      setSelectedFile(res);
      // }
      // await RNFS.readFile(res.uri, 'base64').then(data => {
      //   // console.log('base64', data);
      //   setSelectedFile(data); // res is an array, pick the first file
      // });
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User canceled the picker', err);
      } else {
        Alert.alert('Error', 'Failed to upload document');
        console.error('Upload error:', err);
      }
    }
  };

  const handleDonePress = () => {
    var formData = new FormData();
    formData.append('title', istitle);
    formData.append('description', isdescription);
    formData.append('status', 'open');
    formData.append('priority', 'low');
    formData.append('file', selectedFile?.[0]);

    dispatch(createNewTicket(formData));
  };

  useEffect(() => {
    if (iscreateTicketSuccess) {
      Alert.alert(
        'Your ticket is created',
        [
          {
            text: 'OK',
            onPress: () => popToBack(),
          },
        ],
        {candelable: false},
      );
    }
  }, [iscreateTicketSuccess]);

  return (
    <MainContainer bgColor="#FFF">
      <TitleWithBackBtnHeader centerTitle="Customer Care" onPressBackArrow={onPressBack} />
      <View style={styles.container}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={istitle}
          onChangeText={setTitle}
          placeholder="Enter title"
        />
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input2, {maxHeight: 200}]}
          value={isdescription}
          onChangeText={setDescription}
          placeholder="Enter description"
          multiline
        />
        <Button
          title="SelectDoc"
          onPress={async () => {
            SelectDoc();
          }}
        />
        <GradientButton onPress={handleDonePress} text="DONE" style={{paddingHorizontal: 80}} />
      </View>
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
  },
});
export default React.memo(CreateTicketScreen);
