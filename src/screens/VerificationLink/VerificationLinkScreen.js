import React, { useEffect, useState } from "react";
import {
    ImageBackground,
    KeyboardAvoidingView,
    Image,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
    Pressable,
    ActivityIndicator
} from "react-native";
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { useSelector, useDispatch } from 'react-redux';
import { verifyEmailOtp } from '../../apis/Onboarding/verifyEmailOtpSlice';
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./style";
import { CONSTANT_TEXT } from "../../Constants/enums/constantText";
import IMAGES from '../../Constants/enums/ImagesEnum';

let timeout = null
const VerificationScreen = ({ navigation }) => {
    const dispatch = useDispatch();
    const authenticationData = useSelector(state => state.authentication);
    const verifyemailOtpData = useSelector(state => state.verifyemailOtp);
    const {
        isSignupSuccess,
        loader,
        isLoginWithEmail,
    } = authenticationData;
    const {
        isemailOtpVerifyError,
        isverified,
    } = verifyemailOtpData;
    console.log('isLoginWithEmail----', isLoginWithEmail);
    const [otpCode, setOtpCode] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleVerifyOtp = () => {
        if (otpCode.length < 4) {
            setErrorMessage('OTP invalid');
        } else {
            if (isLoginWithEmail?.response?.email_verified == false) {
                dispatch(verifyEmailOtp({
                    otp: otpCode,
                    userid: isLoginWithEmail?.response?.id.toString(),
                }))
            } else {
                dispatch(
                    verifyEmailOtp({
                        otp: otpCode,
                        userid: isSignupSuccess?.response?.id.toString(),
                    }),
                );
            }
        }
    }

    useEffect(() => {
        if (isverified) {
            clearTimeout(timeout)
            timeout = setTimeout(() => {
                handleSession();
            }, 1000)
        }
    }, [isverified])

    const handleCodeFill = (code) => {
        setOtpCode(code.toString());
        if (code.toString().length === 4) {
            setErrorMessage('');
        }
    };

    const handleSession = async () => {
        try {
            await AsyncStorage.setItem('isverified', isverified);
            navigation.push('Home');
        } catch (error) {
            console.log('HSERR::', error);
        }
    }

    const onGoBack = () => {
        navigation.goBack();
    }

    const handleResend = () => {
        console.log('console resend');
    }

    return (
        <ScrollView style={{ backgroundColor: '#fff', flex: 1 }}>
            <KeyboardAvoidingView behavior="position" style={[styles.mainCon, { flex: 1 }]}>
                <View style={{ padding: 20 }}></View>
                <ImageBackground
                    source={IMAGES.Tnibro_Back_Light}
                    resizeMode="stretch"
                    style={{ flex: 1, paddingHorizontal: 30, backgroundColor: 'pink', marginTop: Platform.OS === 'ios' ? 40 : 0 }}
                >
                    <View>
                        <Image source={require('../../assets/logotnibro-new.png')} style={styles.image1} />
                    </View>
                    <View style={{ bottom: 30, }}>
                        <View style={styles.container}>
                            <Text style={styles.selectBtnTxt}>{CONSTANT_TEXT.VERIFY_OTP}</Text>
                            <View style={styles.forgotDes}>
                                <Text style={[styles.forgotDesLbl, { marginTop: 20 }]}>
                                    {CONSTANT_TEXT.PLEASE_ENTER_CODE}
                                </Text>
                                <Text style={styles.forgotDesLbl}>{isSignupSuccess?.response?.email}Mail</Text>
                            </View>
                            <View style={styles.formCon}>

                                <OTPInputView
                                    style={{ width: '100%', height: 200, paddingHorizontal: 30 }}
                                    pinCount={4}
                                    autoFocusOnLoad={false}
                                    codeInputFieldStyle={styles.underlineStyleBase}
                                    codeInputHighlightStyle={styles.underlineStyleHighLighted}
                                    onCodeFilled={handleCodeFill}
                                />
                                <View style={{ height: 50 }}>
                                    {errorMessage || isemailOtpVerifyError ? (
                                        <Text style={styles.danger}>{errorMessage || isemailOtpVerifyError}</Text>
                                    ) : null}
                                </View>
                                <TouchableOpacity onPress={handleVerifyOtp}>
                                    <View style={styles.btn}>
                                        {loader ? (
                                            <ActivityIndicator size="small" color="#fff" />
                                        ) : (
                                            <Text style={styles.btnText}>{CONSTANT_TEXT.VERIFY}</Text>
                                        )}
                                    </View>
                                </TouchableOpacity>

                                <View
                                    style={{
                                        flexDirection: 'row-reverse',
                                        gap: 100,
                                    }}>
                                    <Pressable>
                                        <Text style={styles.registerLbl}>{CONSTANT_TEXT.RESEND_OTP}</Text>
                                    </Pressable>
                                    <Pressable onPress={onGoBack}>
                                        <Text style={styles.registerLbl}>{CONSTANT_TEXT.GO_BACK}</Text>
                                    </Pressable>
                                </View>
                            </View>
                        </View>
                    </View>

                </ImageBackground>

            </KeyboardAvoidingView>

        </ScrollView>
    );
};
export default VerificationScreen;