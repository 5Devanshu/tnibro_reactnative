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
import { getResendEmail } from '../../apis/Onboarding/resendEmailSlice'
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./style";
import { CONSTANT_TEXT } from "../../Constants/enums/constantText";
import IMAGES from '../../Constants/enums/ImagesEnum';
import { COLORS } from "../../Constants/enums/colorsEnum";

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
        dispatch(getResendEmail({
            userid: (isSignupSuccess?.response?.id.toString()) || (isLoginWithEmail?.response?.id.toString())
        }));
    }

    return (
        <ScrollView style={{ backgroundColor: '#fff', flex: 1 }}>
            <KeyboardAvoidingView behavior="position" style={styles.mainCon}>
                <View style={styles.spaceView}></View>
                <ImageBackground
                    source={IMAGES.Tnibro_Back_Light}
                    resizeMode="stretch"
                    style={styles.imageBackground}
                >
                    <View>
                        <Image source={IMAGES.Logotnibro_New} style={styles.image1} />
                    </View>
                    <View style={styles.bottomStyle}>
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
                                    style={styles.otpStyling}
                                    pinCount={4}
                                    autoFocusOnLoad={false}
                                    codeInputFieldStyle={styles.underlineStyleBase}
                                    codeInputHighlightStyle={styles.underlineStyleHighLighted}
                                    onCodeFilled={handleCodeFill}
                                />
                                <View style={styles.error_style}>
                                    {errorMessage || isemailOtpVerifyError ? (
                                        <Text style={styles.danger}>{errorMessage || isemailOtpVerifyError}</Text>
                                    ) : null}
                                </View>
                                <TouchableOpacity onPress={handleVerifyOtp}>
                                    <View style={styles.btn}>
                                        {loader ? (
                                            <ActivityIndicator size="small" color={COLORS.White} />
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
                                    <Pressable onPress={handleResend}>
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