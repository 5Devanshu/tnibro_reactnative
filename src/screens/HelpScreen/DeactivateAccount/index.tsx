import React, {useEffect, useState} from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  TextInput,
  Pressable,
  Image,
  ActivityIndicator,
} from 'react-native';
import styles from './styles';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {Dimensions} from 'react-native';
import Flag from 'react-native-flags';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import {useDispatch, useSelector} from 'react-redux';
import {DeactivateWithPhone} from '../../../apis/Onboarding/DeactivateSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface DeactivateScreenProps {
  // : string;
  navigation: any;
  route: any;
}

const DeactivateScreen: React.FC<DeactivateScreenProps> = ({navigation, route}) => {
  const dispatch = useDispatch();

  const {height} = Dimensions.get('window');

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [errormsg, setErrorMsg] = useState('');
  const [options, setOptions] = useState([
    {label: `I'm not interested anymore.`, checked: false, code: 'FB101'},
    {label: 'I found a better product.', checked: false, code: 'FB102'},
    {label: 'Inaccurate recommendations.', checked: false, code: 'FB103'},
    {label: 'Performance issues.', checked: false, code: 'FB104'},
    {label: 'Alert Delay & Inaccurate.', checked: false, code: 'FB105'},
    {label: 'Others.', checked: false},
  ]);
  const deactivateIdData = useSelector(state => state.deactivateId);
  const {isdeactivateIdSuccess, isdeactivateIdError, loader} = deactivateIdData;

  console.log(isdeactivateIdError, 'isdeactivateIdError');
  console.log(isdeactivateIdSuccess, 'isdeactivateIdSuccess');

  useEffect(() => {
    if (loader) {
      console.log('loading');
    } else if (isdeactivateIdSuccess) {
      navigation.navigate('DeactiveOtpScreen', {Checked_Data: Checked_data, phone: phoneNumber});
    } else if (isdeactivateIdError) {
      setErrorMsg(isdeactivateIdError?.data?.response);
    }
  }, [loader, isdeactivateIdError, isdeactivateIdSuccess]);

  const handleInputChange = (text: string) => {
    // Limit the phone number to 10 characters
    const formattedPhoneNumber = text.slice(0, 10);
    setPhoneNumber(formattedPhoneNumber);
  };

  const handleSubmit = async () => {
    //get code while enter phonenumber
    const userid = await AsyncStorage.getItem('userId');
    let requestBody = {
      phone: `91${phoneNumber}`,
      userid: userid,
    };
    dispatch(DeactivateWithPhone(requestBody));
    console.log('Phone Number:', phoneNumber);
  };

  const toggleOption = index => {
    const updatedOptions = [...options];
    updatedOptions[index].checked = !updatedOptions[index].checked;
    setOptions(updatedOptions);
  };

  const toggleAllOptions = () => {
    const allSelected = options.every(option => option.checked);
    const updatedOptions = options.map(option => ({
      ...option,
      checked: !allSelected,
    }));
    setOptions(updatedOptions);
  };
  const HeaderLine = () => {
    return (
      <>
        <Text style={styles.txtHelp}>Deactivate account</Text>
        <Text style={styles.txttitle}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem text ever
          since the 1500s, when an unknown
        </Text>
        <Text style={{marginTop: 40, color: '#5D6166', fontSize: 12, fontWeight: '400'}}>
          Why you want to Deactivate account !
        </Text>
      </>
    );
  };
  const CustomCheckBox = ({label, checked, onChange}) => {
    return (
      <TouchableOpacity style={styles.checkboxContainer} onPress={onChange}>
        <View style={[styles.checkbox, checked && styles.checked]}>
          {checked && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label}</Text>
        </View>
      </TouchableOpacity>
    );
  };
  // const Checked_data = options.filter(value => {
  //   return value?.checked === true;
  // });
  const Checked_data = options
    .filter(option => option.checked === true)
    .map(option => option.code)
    .join(', ');

  const isButtonDisable = !phoneNumber || options.every(option => !option.checked);
  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      enabled
      keyboardVerticalOffset={Platform.OS === 'ios' ? (height * 1) / 100 : 30}>
      <ScrollView
        style={styles.flex}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.safeArea}>
          <View style={styles.backbtnView}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              hitSlop={styles.hitSlop}
              style={styles.backIconstyle}>
              <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
            </TouchableOpacity>
            <HeaderLine />
            <View style={{backgroundColor: '#fff', marginTop: 20, paddingTop: 15}}>
              {/* <View style={styles.container}> */}
              {/* <TouchableOpacity onPress={toggleAllOptions}>
                  <Text style={styles.selectAllText}>Select/Deselect All</Text>
                </TouchableOpacity> */}
              {options.map((option, index) => (
                <CustomCheckBox
                  key={index}
                  label={option.label}
                  checked={option.checked}
                  onChange={() => toggleOption(index)}
                />
              ))}
              {/* </View> */}
            </View>
            <Text
              style={{
                color: '#5D6166',
                fontSize: 12,
                fontWeight: '400',
                marginTop: 38,
                marginBottom: 10,
              }}>
              Phone Number
            </Text>
            <View
              style={{
                flexDirection: 'row',
                flex: 1,
                alignItems: 'center',
              }}>
              <View
                style={{backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 10,borderRadius:12}}>
                <Flag code={'IN'} size={32} />
              </View>
              <View
                style={{
                  backgroundColor: '#FFFFFF',
                  paddingHorizontal: 20,
                  paddingVertical: Platform.OS === 'ios' ? 15 : 0,
                  marginHorizontal: 5,
                  flex: 1,
                  flexDirection: 'row',
                  borderRadius:12
                }}>
                <Text style={styles.input1}>91+</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter phone number"
                  placeholderTextColor={'gray'}
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={handleInputChange}
                />
              </View>
            </View>
            <Text style={{color: 'red', textAlign: 'center'}}>{errormsg}</Text>
            <Pressable
              style={[styles.LoginBtn, {opacity: isButtonDisable ? 0.5 : 1}]}
              onPress={handleSubmit}
              disabled={isButtonDisable}>
              {loader ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.loginBtnLbl}>{CONSTANT_TEXT.GET_CODE}</Text>
              )}
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DeactivateScreen;
