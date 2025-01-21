import { StyleSheet } from "react-native";
import { scaleHeight, scaleWidth } from "../../Constants/enums/Dimensions";

const styles = StyleSheet.create({
    mainCon: {
        backgroundColor: '#fff',
        flex: 1,
        marginBottom: 200,
    },
    headerImg: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginIcon: {
        alignSelf: 'center',
    },
    formCon: {
        alignItems: 'center',
    },
    container: {
        marginTop: 100,
    },
    loginLblCon: {
        alignItems: 'center',
        position: 'relative',
        bottom: 40,
    },
    loginLbl: {
        color: '#000',
        fontSize: 30,
        fontWeight: 'bold',
    },
    forgotDes: {
        alignItems: 'center',
        position: 'relative',
    },
    forgotDesLbl: {
        color: '#000',
        fontFamily: 'Montreal-Light',
        fontSize: 16,
        textAlign: 'center',
    },
    registerLbl: {
        color: 'green',
        justifyContent: 'flex-start',
        fontFamily: 'Montreal-Light',
    },
    borderStyleBase: {
        width: 30,
        height: 45,
    },

    borderStyleHighLighted: {
        borderColor: '#03DAC6',
    },

    underlineStyleBase: {
        width: 45,
        height: 45,
        borderWidth: 0,
        borderBottomWidth: 1,
        color: '#000',
        fontWeight: 'bold',
    },

    underlineStyleHighLighted: {
        borderColor: '#03DAC6',
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 30,
        paddingVertical: scaleHeight(10),
        paddingHorizontal: scaleWidth(110),
        borderWidth: 1,
        backgroundColor: 'green',
        borderColor: 'green',
        marginBottom: 10,
        marginTop:10
    },
    btnText: {
        fontSize: 18,
        lineHeight: 26,
        fontWeight: '600',
        color: '#fff',
        fontFamily: 'Montreal-Light',
    },
    danger: {
        color: 'red',
        textAlign: 'center',
        textTransform: 'capitalize',
        fontFamily: 'Montreal-Light',
        fontSize:14
    },
    registerLbl: {
        color: '#0057ff',
        fontFamily: 'Montreal-Light',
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
    },
});
export default styles;