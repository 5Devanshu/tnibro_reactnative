import React, { useEffect, useState } from "react";
import { ImageBackground, KeyboardAvoidingView, Image, Platform, ScrollView, Text, TouchableOpacity, View, Pressable, ActivityIndicator } from "react-native";
import { useSelector, useDispatch } from 'react-redux';
import styles from "./style";
import { CONSTANT_TEXT } from "../../Constants/enums/constantText";
import OTPInputView from '@twotalltotems/react-native-otp-input';
import IMAGES from '../../Constants/enums/ImagesEnum'

const VerificationScreen = ({ navigation }) => {
    const authenticationData = useSelector(state => state.authentication);

    const { isSignupSuccess } = authenticationData;

    const [timer, setTimer] = useState(30);
    useEffect(() => {
        let interval;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer(prevTimer => prevTimer - 1);
            }, 1000)
        }
        return () => {
            clearInterval(interval);
        };
    }, [timer])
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
                    <View style={{ bottom: 30, backgroundColor: 'pink' }}>
                        <View style={styles.container}>
                            <Text style={styles.selectBtnTxt}>{CONSTANT_TEXT.VERIFY_OTP}</Text>
                            <View style={styles.forgotDes}>
                                <Text style={[styles.forgotDesLbl, { marginTop: 20 }]}>
                                    {CONSTANT_TEXT.PLEASE_ENTER_CODE}
                                </Text>
                                <Text style={styles.forgotDesLbl}>ggg</Text>
                            </View>
                            <View style={styles.formCon}>

                                <OTPInputView
                                    style={{ width: '100%', height: 200, paddingHorizontal: 30 }}
                                    pinCount={6}
                                    autoFocusOnLoad={false}
                                    codeInputFieldStyle={styles.underlineStyleBase}
                                    codeInputHighlightStyle={styles.underlineStyleHighLighted}
                                // onCodeFilled={handleCodeFill}
                                />

                                <TouchableOpacity>
                                    <View style={styles.btn}>
                                        {/* {loader ? (
                                            <ActivityIndicator size="small" color="#fff" />
                                        ) : ( */}
                                            <Text style={styles.btnText}>{CONSTANT_TEXT.VERIFY}</Text>
                                        {/* )} */}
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
                                    <Pressable>
                                        <Text style={styles.registerLbl}>{CONSTANT_TEXT.GO_BACK}</Text>
                                    </Pressable>
                                </View>
                            </View>
                        </View>
                    </View>

                </ImageBackground>

                {/* <View style={{ backgroundColor: 'pink' }}>
            <Text>
                Verification
            </Text>
            <Text>You will get a Verification link </Text>
            <Text>Open your mail {isSignupSuccess?.response?.email}and verify</Text>
            <TouchableOpacity
                style={{ backgroundColor: 'red', alignSelf: "center", padding: 20 }}
                onPress={() => navigation.navigate('Login', { email: isSignupSuccess?.response?.email})}>
                <Text>Verify</Text>
            </TouchableOpacity>
            <Text>
                Didn't receive the email? Resend in {timer} seconds(s)
            </Text>
        </View> */}
            </KeyboardAvoidingView>

        </ScrollView>
    );
};
export default VerificationScreen;