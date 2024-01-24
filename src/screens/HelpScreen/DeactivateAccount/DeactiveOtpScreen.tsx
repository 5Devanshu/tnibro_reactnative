import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Image,
  ScrollView,
  Platform,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums/Dimensions';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import {useDispatch, useSelector} from 'react-redux';
import DeactivateModal from '../DeactivateModal';
import {
  DeactivateFeedback,
  DeactivateVerify,
  resetDeactivatePhone,
} from '../../../apis/Onboarding/DeactivateSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

interface DeactiveOtpScreenProps {
  navigation: any;
  route: any;
}

const DeactiveOtpScreen: React.FC<DeactiveOtpScreenProps> = ({navigation, route}) => {
  let timeout = null;
  const dispatch = useDispatch();

  const {height} = Dimensions.get('window');
  const {Checked_Data, phone} = route.params;
  const [otpCode, setOtpCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const deactivateIdData = useSelector(state => state.deactivateId);
  const {isdeactivateIdSuccess, isloader, isdeactivateotpError, isdeactivateotpSuccess} =
    deactivateIdData;

  const openModal = () => {
    setVisibleModal(true);
  };
  const closeMode = () => {
    setVisibleModal(false);
  };
  const handleOnprss = async () => {
    /// confirmation box
    const userid = await AsyncStorage.getItem('userId');
    if (isdeactivateIdSuccess?.Details) {
      dispatch(
        DeactivateVerify({
          phone: `91${phone}`,
          session_id: isdeactivateIdSuccess?.Details,
          otp: otpCode,
          userid: userid,
          action: 'deactivate',
        }),
      );
      closeMode();
    }
  };
  useEffect(() => {
    if (isdeactivateotpSuccess) {
      Toast.show({
        type: 'success',
        text1: isdeactivateotpSuccess?.response,
        autoHide: true,
        visibilityTime: 4000,
      });
      AsyncStorage.getItem('userId').then(userId => {
        dispatch(
          DeactivateFeedback({
            userid: userId,
            feedback_list: Checked_Data,
          }),
        );
      });
      navigation.navigate('DeactiveSubmit');
    } else {
      setErrorMessage(isdeactivateotpError?.data?.response);
      closeMode();
    }
  }, [isdeactivateotpSuccess, isdeactivateotpError]);

  const handleClose = async () => {
    await dispatch(resetDeactivatePhone());
    navigation.goBack();
  };
  const handleCodeFill = code => {
    setOtpCode(code.toString());
    if (code.toString().length === 6) {
      setErrorMessage('');
    }
  };
  const handleVerifyOtp = async () => {
    if (otpCode.length < 6) {
      setErrorMessage('OTP invalid');
    } else {
      openModal();
    }
  };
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
          <View style={styles.backButton_containe}>
            <Pressable onPress={() => handleClose()} hitSlop={styles.hitslop}>
              <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
            </Pressable>
          </View>

          <View style={styles.content}>
            <Text allowFontScaling={false} style={styles.headline}>{CONSTANT_TEXT.VERIFY_YOUR_OTP}</Text>
            <Text allowFontScaling={false} style={styles.title}>
              A 6 digit OTP code has been sent to {phone} enter the code to continue.{' '}
            </Text>
            <Text allowFontScaling={false} style={styles.label}>{CONSTANT_TEXT.ENTER_OTP}</Text>
            <View style={{alignItems: 'center'}}>
              <OTPInputView
                style={styles.otpInput}
                pinCount={6}
                autoFocusOnLoad={false}
                codeInputFieldStyle={styles.codeinputfield}
                onCodeFilled={handleCodeFill}
              />
            </View>
            <View>{errorMessage ? <Text allowFontScaling={false} style={styles.danger}>{errorMessage}</Text> : null}</View>

            <View style={{marginTop: 44, marginBottom: 58}}>
              <TouchableOpacity style={styles.VerifyBtn} onPress={handleVerifyOtp}>
                {isloader ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text allowFontScaling={false} style={styles.VerifyBtnLbl}>{CONSTANT_TEXT.VERIFY}</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Toast
          // config={toastConfig}
          ref={ref => {
            Toast.setRef(ref);
          }}
        />
        {visibleModal ? (
          <DeactivateModal
            visible={visibleModal}
            data={'Confirm Account Deactivation'}
            description={CONSTANT_TEXT.DEACTIVATE_DES}
            closeModal={closeMode}
            handleOnprss={handleOnprss}
            isshowconfirm={true}
          />
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
  },
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    backgroundColor: '#E5FFED',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  backButton_containe: {
    marginTop: Platform.OS === 'ios' ? 60 : 30,
    marginHorizontal: 32,
  },
  hitslop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIcon: {
    height: scaleHeight(30),
    width: 30,
  },
  content: {
    position: 'relative',
    marginHorizontal: 28,
  },
  headline: {
    marginTop: scaleHeight(28),
    color: '#000',
    fontSize: normalizeFont(24),
    fontWeight: '700',
  },
  title: {
    color: '#5D6166',
    fontSize: normalizeFont(14),
    fontWeight: '400',
    marginTop: scaleHeight(16),
    marginBottom: 63,
  },
  label: {
    color: '#5D6166',
    fontSize: normalizeFont(14),
    fontWeight: '400',
  },
  otpInput: {
    height: scaleHeight(70),
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeinputfield: {
    color: '#5D6166',
    fontWeight: '400',
    fontSize: normalizeFont(20),
    backgroundColor: '#FFFFFF',
    allowFontScaling: false,
  },
  VerifyBtn: {
    backgroundColor: '#339502',
    borderRadius: 16,
    alignSelf: 'center',
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(78),
  },
  VerifyBtnLbl: {
    textAlign: 'center',
    fontSize: normalizeFont(16),
    color: '#fff',
  },
  danger: {
    color: 'red',
    textAlign: 'center',
    textTransform: 'capitalize',
    fontFamily: 'Montreal-Light',
  },
});

export default DeactiveOtpScreen;
