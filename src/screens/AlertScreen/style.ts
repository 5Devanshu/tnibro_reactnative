import {StyleSheet} from 'react-native';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import {COLORS} from '../../Constants/enums/colorsEnum';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.SecondaryGreen,
  },
  back_button: {
    height: 30,
    width: 30,
  },
  header_text: {
    color: COLORS.Black,
    fontWeight: '600',
    fontSize: normalizeFont(35),
  },
  loader_Container: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  list_Container: {
    marginHorizontal: 30,
    backgroundColor: COLORS.SecondaryGreen,
    flex: 1,
  },
  item_Container: {
    padding: 5,
    marginBottom: 15,
    borderLeftWidth: 4,
  },
  item_Content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Alertactive_container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text_alert_Active: {
    color: COLORS.Black,
    fontWeight: 'bold',
  },
  image_EllipseGreen: {
    height: 8,
    width: 8,
    marginHorizontal: 5,
  },
  Text_Edit: {
    backgroundColor: '#36B0F4',
    padding: 5,
    color: COLORS.PrimaryWhite,
    fontSize: 12,
  },
  Text_Delete: {
    backgroundColor: '#F44336',
    padding: 5,
    color: COLORS.PrimaryWhite,
    fontSize: 12,
    marginLeft: 5,
  },
  symbol_name: {
    fontSize: normalizeFont(14),
    color: COLORS.Black,
    lineHeight: 20,
    marginHorizontal: 19,
  },
  AlertPrice_container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 5,
  },
  AlertPrice_Content: {
    borderWidth: 1,
    padding: 5,
    borderRadius: 5,
  },
  alertPrice: {
    color: COLORS.Black,
    fontSize: normalizeFont(12),
    fontWeight: 'bold',
  },
  txt_Price: {
    color: COLORS.Black,
    fontSize: normalizeFont(10),
    textAlign: 'center',
    marginTop: 3,
  },
  text_AlertSet: {
    color: '#4E4E4E',
    fontSize: normalizeFont(10),
    fontWeight: '300',
    lineHeight: 20,
    marginHorizontal: 19,
  },
  text_alertTime: {
    color: '#424242',
    fontWeight: '500',
  },
  emptyView: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
});
export default styles;
