
import { StyleSheet } from "react-native";
import { scaleHeight, scaleWidth } from "../../Constants/enums/Dimensions";

const styles = StyleSheet.create({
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
        marginTop: 50,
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
      },
      input: {
        marginBottom: 16,
      },
      inputLabel: {
        fontSize: 14,
        fontWeight: '400',
        color: '#222',
        marginBottom: 8,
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
        borderRadius: 25,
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
      danger: {
        color: 'red',
        textAlign: 'center',
        textTransform: 'capitalize',
      },
      keyboardAvoidingView: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#fff'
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
        marginTop: 20
      },
      forgotLbl: {
        color: '#0057ff',
        textAlign: 'right',
      },
})
export default styles;