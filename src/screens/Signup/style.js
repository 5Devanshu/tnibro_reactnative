import { StyleSheet } from "react-native";
import { scaleHeight, scaleWidth } from "../../Constants/enums/Dimensions";

const styles = StyleSheet.create({
    keyboardAvoidingView: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    container: {
        backgroundColor: '#fff',
        flex: 1,
    },
    header: {
        marginVertical: 36,
    },
    headerImg: {
        width: 80,
        height: 80,
        alignSelf: 'center',
        marginBottom: 36,
    },
    title: {
        fontSize: 27,
        fontWeight: '700',
        color: '#1d1d1d',
        marginBottom: 6,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        fontWeight: '500',
        color: '#929292',
        textAlign: 'center',
    },
    form: {
        marginBottom: 24,
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
    },
    formAction: {
        marginVertical: 24,
    },
    formFooter: {
        fontSize: 17,
        fontWeight: '600',
        color: '#222',
        textAlign: 'center',
        letterSpacing: 0.15,
        fontFamily: 'Montreal-Light',
        marginTop: 20
    },
    inputLabel: {
        fontSize: 17,
        fontWeight: '400',
        color: 'grey',
        marginVertical: 8,
        fontFamily: 'Montreal-Light',
    },
    inputControl: {
        height: 44,
        backgroundColor: '#fff',
        paddingHorizontal: scaleWidth(16),
        borderRadius: 12,
        fontSize: 15,
        fontWeight: '500',
        color: '#222',
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        paddingVertical: scaleHeight(10),
        paddingHorizontal: scaleWidth(20),
        borderWidth: 1,
        backgroundColor: 'green',
        borderColor: 'green',
    },
    btnText: {
        fontSize: 18,
        lineHeight: 26,
        fontWeight: '600',
        color: '#fff',
        fontFamily: 'Montreal-Light',
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 25,
        paddingVertical: scaleHeight(10),
        paddingHorizontal: scaleWidth(20),
        borderWidth: 1,
        backgroundColor: 'green',
        borderColor: 'green',
    },
    danger: {
        marginTop: 10,
        color: 'red',
        textAlign: 'center',
        textTransform: 'capitalize',
    },
    checkbox: {
        width: 20,
        height: 20,
    },
    tncWrapper: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    tncTxtWrapper: {
        color: '#000',
        marginLeft: 10,
        fontSize: 16,
        fontFamily: 'Montreal-Light',
        marginVertical: 20
    },
    tncLink: {
        color: 'blue',
        textDecorationLine: 'underline',
    },
    image1: {
        width: '100%',
        height: 70,
        resizeMode: 'contain',
    },
    selectBtnTxt: {
        color: '#000',
        fontWeight: '400',
        fontSize: 20,
        fontFamily: 'Montreal-Light',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 40
    },
});
export default styles;