import React, {useState} from 'react';
import {View, Text, StyleSheet, Modal, TouchableOpacity, Image, Button} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import DropDownElement from '../../../screens/Dashboard/DropDownElement';
import {useDispatch, useSelector} from 'react-redux';
import {addAlertWatchList} from '../../../apis/Onboarding/watchlistSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AlertModal = (props: any) => {
  const {isVisible, onClose, alertWatchlistId, alertName, alerStatus} = props;
  const {Buy_Alert, Sell_Alert} = alerStatus;
  const dispatch = useDispatch();
  const watchListData = useSelector(state => state.totalWatchlist);

  const {isAlertWatchListError} = watchListData;
  const errorMsg = isAlertWatchListError?.response; /// use in toast msg
  const [alertType, setAlertType] = useState<string>();
  const [alertInterval, setAlertInterval] = useState<string>();
  const [buttonDisable, setButtonDisable] = useState(true);

  const AlertInterval = [
    {index: '1', label: '1-Min', value: '1-min'},
    {index: '2', label: '5-Min', value: '5-min'},
    {index: '3', label: '10-Min', value: '10-min'},
    {index: '4', label: '15-Min', value: '15-min'},
    {index: '5', label: '30-Min', value: '30-min'},
    {index: '6', label: '1-hour', value: '60-min'},
    {index: '7', label: '1-day', value: '1-d'},
  ];
  const AlertType = [
    {id: 0, value: 'Buy Alert', label: 'Buy Alert'},
    {id: 1, value: 'Sell Alert', label: 'Sell Alert'},
  ];
  const handleSetAlert = async () => {
    const userid = await AsyncStorage.getItem('userId');
    dispatch(
      addAlertWatchList({
        watchlist_id: alertWatchlistId,
        alert_request_type: 'add',
        alert_type: alertType,
        timeframe: alertInterval,
        userid: userid,
      }),
    );
    setButtonDisable(false);
    if (!buttonDisable) {
      onClose();
    }
    setAlertType('');
    setAlertInterval('');
    // if (errorMsg) {
    //   showToast(true, errorMsg);
    // }
  };
  // Toast.show({
  //   type: 'success',
  //   text1: errorMsg,
  // });
  const handleRemoveAlert = async () => {
    const userid = await AsyncStorage.getItem('userId');
    dispatch(
      addAlertWatchList({
        watchlist_id: alertWatchlistId,
        alert_request_type: 'remove',
        alert_type: alertType,
        timeframe: alertInterval,
        userid: userid,
      }),
    );
    onClose();
    setAlertType('');
    setAlertInterval('');
  };
  // Update the button disabled state whenever dropdown values change
  React.useEffect(() => {
    setButtonDisable(!alertType || !alertInterval);
  }, [alertType, alertInterval]);
  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={isVisible}
      onRequestClose={() => onClose()}>
      <View style={{flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)'}}>
        {/* <Toast
          ref={ref => Toast.setRef(ref)}
          config={{
            success: ({text1, props, ...rest}) => (
              <View style={{height: 60, width: '100%', backgroundColor: 'green'}}>
                <Text>{text1}</Text>
              </View>
            ),
            error: ({text1, props, ...rest}) => (
              <View style={{height: 60, width: '100%', backgroundColor: 'red'}}>
                <Text>{text1}</Text>
              </View>
            ),
          }}
        /> */}
        <TouchableOpacity activeOpacity={1} style={{flex: 1, justifyContent: 'center'}}>
          <View
            style={{
              position: 'relative',
              margin: 20,
              backgroundColor: 'white',
              borderRadius: 10,
              padding: 25,
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}>
            <View style={styles.closeContainer}>
              <TouchableOpacity
                onPress={() => {
                  onClose();
                  setAlertType('');
                  setAlertInterval('');
                }}>
                <Image //add cut icon
                  alt=""
                  resizeMode="contain"
                  style={styles.sortIcon}
                  source={IMAGES.Rejected}
                />
              </TouchableOpacity>
            </View>
            <View>
              <Text style={{alignSelf: 'center', color: 'black'}}>
                Watchlist Alert for {alertName}
              </Text>
              <Text style={{color: 'black', marginTop: 20}}>Select Alert Type</Text>
              <DropDownElement
                data={AlertType}
                height={350}
                value={alertType}
                onSelect={value => setAlertType(value.value)}
              />
              <Text style={{color: 'black', marginTop: 20}}>Select Interval</Text>
              <DropDownElement
                data={AlertInterval}
                height={350}
                value={alertInterval}
                onSelect={value => setAlertInterval(value.value)}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 40,
                marginBottom: 30,
              }}>
              <TouchableOpacity
                style={[styles.button, buttonDisable && styles.disabledButton]}
                onPress={handleSetAlert}
                disabled={buttonDisable}>
                <Text style={styles.buttonText}>Set Alert</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, !Buy_Alert && !Sell_Alert && styles.disabledButton]}
                onPress={handleRemoveAlert}
                disabled={!Buy_Alert && !Sell_Alert}>
                <Text style={styles.buttonText}>Remove Alert</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  closeContainer: {
    position: 'absolute',
    right: -10,
    top: -10,
  },
  sortIcon: {
    height: 30,
    width: 30,
    tintColor: 'green',
  },
  button: {
    flex: 1,
    backgroundColor: 'blue',
    borderRadius: 5,
    padding: 10,
    marginHorizontal: 5,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
  disabledButton: {
    backgroundColor: 'lightgray',
  },
});
const AlertModalPopup = React.memo(AlertModal);
export default AlertModalPopup;
