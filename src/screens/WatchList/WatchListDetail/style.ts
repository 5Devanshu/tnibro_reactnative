import {scaleHeight, scaleWidth, normalizeFont} from '../../../Constants/enums/Dimensions';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import {StyleSheet, Platform} from 'react-native';

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: COLORS.SecondaryGreen,
  },
  keyboardAvoidingView: {
    marginHorizontal: scaleWidth(20),
    marginTop: Platform.OS === 'ios' ? 0 : scaleHeight(10),
    flex: 1,
  },
  button: {
    backgroundColor: '#0079FE',
    borderRadius: 22,
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(10),
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.White,
    fontSize: normalizeFont(12),
    fontWeight: '500',
    textAlign: 'center',
  },
  buttonText_2: {
    //no use
    color: '#fff',
    fontSize: 20,
    fontWeight: '500',
  },
  container: {
    backgroundColor: COLORS.White,
    // padding: 10,
    padding: scaleWidth(23),
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,

    marginBottom: scaleHeight(20),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginTop: scaleHeight(13),
  },
  watchListName: {
    // marginRight: 5,
    width: '80%',
    fontWeight: '600',
    fontSize: normalizeFont(18),
    color: '#181818',
    lineHeight: 27,
  },
  count: {
    fontSize: 20,
    color: '#000',
  },
  count2: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '500',
    paddingHorizontal: scaleWidth(4),
    paddingVetical: 2,
  },
  description: {
    fontSize: 10,
    color: '#A5A5A5',
  },
  alertType: {
    fontSize: 13,
    color: '#000',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scaleHeight(17),
  },
  editButton: {
    backgroundColor: '#36B0F4',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(8),
    borderRadius: 5,
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#F44336',
    paddingHorizontal: scaleWidth(10),
    borderRadius: 5,
    justifyContent: 'center',
  },
  alertButton: {
    backgroundColor: '#34C85A',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(8),
    borderRadius: 5,
    justifyContent: 'center',
  },

  backbutton: {
    height: scaleHeight(25),
    width: scaleWidth(25),
  },
  txtWatchlist: {
    color: COLORS.Black,
    fontWeight: 'bold',
    fontSize: normalizeFont(24),
    paddingVertical: scaleHeight(10),
  },
});
export default styles;
