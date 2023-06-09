import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useSelector, useDispatch } from 'react-redux';

const VerificationScreen = ({ navigation }) => {
    const authenticationData = useSelector(state => state.authentication);

    const { isSignupSuccess } = authenticationData;
    const { email } = isSignupSuccess?.response?.email;
    console.log('EMAIL : ', email);
    console.log('SUCESSSS', isSignupSuccess);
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
        <View style={{ flex: 1, padding: 25, backgroundColor: '#fff' }}>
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
        </View>
    );
};
export default VerificationScreen;