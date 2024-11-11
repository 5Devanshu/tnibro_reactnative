import {StyleSheet} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import {COLORS} from '../../Constants/enums';
import FONTS from '../../Constants/enums/Fonts';

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#fff',
    flex: 1,
  },
  header: {
    // marginVertical: 36,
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
    marginTop: 60,
    // flexGrow: 1,
    // flexShrink: 1,
    // flexBasis: 0,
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
    marginBottom: scaleHeight(16),
    backgroundColor: COLORS.PrimaryWhite,
    marginHorizontal: scaleWidth(20),
    borderRadius: scaleWidth(20),
    paddingHorizontal: scaleWidth(14),
    paddingVertical: scaleHeight(22),
  },
  inputLabel: {
    fontSize: normalizeFont(12),
    color: '#151716',
    // marginBottom: 8,
    fontFamily: FONTS.RobotoRegular,
  },
  inputControl: {
    height: 44,
    // backgroundColor: '#fff',
    // paddingHorizontal: scaleWidth(16),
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
    // flexDirection: 'column',
    // justifyContent: 'center',
    // backgroundColor: '#fff',
    backgroundColor: '#F4F5F7',
  },
  image1: {
    // width: '100%',
    // height: 70,
    // resizeMode: 'contain',
  },
  selectBtnTxt: {
    // color: '#000',
    // fontWeight: '400',
    // fontSize: 20,
    // fontFamily: 'Montreal-Light',
    // textAlign: 'center',
    // marginTop: 20,
  },
  forgotLbl: {
    color: '#0057ff',
    textAlign: 'right',
  },
  container2: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 8,
    // width: '100%',
  },
  countryPicker: {
    marginRight: 8,
    alignItems: 'center',
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#fff',
  },
});
export default styles;
