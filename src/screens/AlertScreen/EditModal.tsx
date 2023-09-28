import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Image,
  Button,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import DropDownElement from '../../screens/Dashboard/DropDownElement';
import {useDispatch, useSelector} from 'react-redux';
import {Formik} from 'formik';
import * as Yup from 'yup';
import FormInput from '../../Components/FormInput';

// import {addAlertWatchList} from '../../apis/Onboarding/watchlistSlice';
import DropdownComponent from '../../Components/DropDownPicker';
import {editAlertList} from '../../apis/Onboarding/totalAlertSlice';

const AlertInterval = [
  {index: '1', label: '1-Min', value: '1-min'},
  {index: '2', label: '1-day', value: '1-d'},
  //   {index: '2', label: '5-Min', value: '5-min'},
  //   {index: '3', label: '10-Min', value: '10-min'},
  //   {index: '4', label: '15-Min', value: '15-min'},
  //   {index: '5', label: '30-Min', value: '30-min'},
  //   {index: '6', label: '1-hour', value: '60-min'},
];
const AlertIal = [
  {index: '1', label: 'Buy Alert', value: 'Buy Alert'},
  {index: '2', label: 'Sell Alert', value: 'Sell Alert'},
  {index: '3', label: 'Price Alert', value: 'Price Alert'},
];

const SelectBuy_Sell = (props: any) => {
  const {
    alertId,
    selectedAlertType,
    alertPrice,
    defaultalertType,
    onChangeAlertType,
    handleSubmit,
    defaulTimeframe,
  } = props;
  const getAlertType = () => {
    const alertTypeIndex = AlertIal.findIndex(
      item => item.label === (selectedAlertType || defaultalertType),
    );
    if (alertTypeIndex > -1) {
      return AlertIal[alertTypeIndex];
    }
  };

  const getIntervalType = () => {
    const intervalTypeIndex = AlertInterval.findIndex(item => item.value === defaulTimeframe);
    if (intervalTypeIndex > -1) {
      return AlertInterval[intervalTypeIndex];
    }
  };
  return (
    <Formik
      initialValues={{
        alert_type: defaultalertType || selectedAlertType ? getAlertType() : '',
        price: alertPrice,
        time_frame: defaulTimeframe ? getIntervalType()?.value : '',
      }}
      onSubmit={handleSubmit}
      validationSchema={Yup.object().shape({
        alert_type: Yup.object().required('Alert type is Required').nullable(),
        time_frame: Yup.string().required('This field is Required').nullable(),
      })}>
      {({handleSubmit, setFieldValue, values, errors}) => (
        <View>
          <View style={styles.input}>
            <Text style={styles.tabLabel}>Set Alert for</Text>
            <DropdownComponent
              title="Select Alert Type"
              data={AlertIal}
              defaultValue={values.alert_type}
              onSelect={(value: any) => {
                setFieldValue('alert_type', value);
                onChangeAlertType(value);
              }}
            />
          </View>
          <View style={styles.input}>
            <DropdownComponent
              title="Select Interval"
              data={AlertInterval}
              defaultValue={values.time_frame}
              onSelect={(value: any) => {
                setFieldValue('time_frame', value.value);
              }}
            />
            <Text style={{color: 'red'}}>{errors.time_frame}</Text>
          </View>
          <View style={styles.formAction}>
            <TouchableOpacity onPress={handleSubmit}>
              <View style={styles.btn}>
                <Text style={styles.btnText}>Set Alert</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Formik>
  );
};
const SelectPrice = (props: any) => {
  const {
    alertId,
    selectedAlertType,
    alertPrice,
    defaultalertType,
    onChangeAlertType,
    handleSubmit,
  } = props;
  console.log('defaultalertType', defaultalertType);
  const getAlertType = () => {
    const alertTypeIndex = AlertIal.findIndex(item => item.label === selectedAlertType);
    if (alertTypeIndex > -1) {
      return AlertIal[alertTypeIndex];
    }
  };
  return (
    <Formik
      initialValues={{
        alert_type: defaultalertType || selectedAlertType ? getAlertType() : '',
        price: alertPrice,
      }}
      onSubmit={handleSubmit}>
      {({handleSubmit, setFieldValue, values, errors}) => (
        <View>
          <View style={styles.input}>
            <Text style={styles.tabLabel}>Set Alert for</Text>
            <DropdownComponent
              title="Select Alert Type"
              data={AlertIal}
              defaultValue={values.alert_type}
              onSelect={(value: any) => {
                setFieldValue('alert_type', value);
                onChangeAlertType(value);
              }}
            />
          </View>
          {selectedAlertType === 'Price Alert' || defaultalertType === 'Price Alert' ? (
            <View style={styles.input}>
              <Text style={styles.inputLabel}>Enter the price for which you want to set alert</Text>
              <FormInput
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={value => {
                  const re = /^[0-9.\b]+$/;
                  if (value === '' || re.test(value)) {
                    setFieldValue('price', value);
                  }
                }}
                placeholder="Enter Price"
                placeholderTextColor="#6b7280"
                style={styles.inputControl}
                value={values.price}
                maxLength={10}
              />
            </View>
          ) : null}
          <View style={styles.formAction}>
            <TouchableOpacity onPress={handleSubmit}>
              <View style={styles.btn}>
                <Text style={styles.btnText}>Set Alert</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Formik>
  );
  //value alert
};
const EditAlertModal = (props: any) => {
  const {isVisible, onClose, alertId, alertPrice, defaultalertType, defaulTimeframe} = props;
  const dispatch = useDispatch();
  //   const watchListData = useSelector(state => state.totalWatchlist);

  //   const {isAlertWatchListError} = watchListData;
  //   const errorMsg = isAlertWatchListError?.response; /// use in toast msg
  const [selectedAlertType, setSelectedAlertType] = useState('');
  console.log('selectedAlertType', selectedAlertType);
  //   const [alertType, setAlertType] = useState<string>();
  const handleSubmit = (values: any) => {
    const reqParams = {
      alert_type: values?.alert_type?.label,
      price: values.price,
      timeframe: values?.time_frame || '1-d',
      alert_id: alertId,
    };
    dispatch(editAlertList(reqParams));
    onClose();
  };
  const handleClose = async () => {
    setSelectedAlertType('');
    // await dispatch(resetAlert());
    onClose();
  };
  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={isVisible}
      onRequestClose={() => onClose()}>
      <View style={{flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)'}}>
        <KeyboardAvoidingView
          style={styles.keyboardAvoidingView}
          behavior={Platform.OS === 'ios' ? '' : ''}
          enabled
          keyboardVerticalOffset={Platform.OS === 'ios' ? 30 : 30}>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 200,
              }}>
              <View
                style={{
                  position: 'relative',
                  marginTop: 20,
                  backgroundColor: 'white',
                  borderRadius: 15,
                  padding: 35,
                  alignContent: 'center',
                }}>
                <View style={styles.closeContainer}>
                  <TouchableOpacity
                    onPress={() => {
                      handleClose();
                    }}>
                    <Image
                      alt=""
                      resizeMode="contain"
                      style={styles.sortIcon}
                      source={IMAGES.Rejected}
                    />
                  </TouchableOpacity>
                </View>
                {['Buy Alert', 'Sell Alert'].includes(selectedAlertType) ? (
                  <SelectBuy_Sell
                    handleSubmit={handleSubmit}
                    alertPrice={alertPrice}
                    selectedAlertType={selectedAlertType}
                    alertId={alertId}
                    onChangeAlertType={(value: any) => {
                      console.log(value);
                      setSelectedAlertType(value.label);
                    }}
                    defaultalertType={defaultalertType}
                    defaulTimeframe={defaulTimeframe}
                  />
                ) : (
                  <SelectPrice
                    handleSubmit={handleSubmit}
                    alertId={alertId}
                    alertPrice={alertPrice}
                    selectedAlertType={selectedAlertType}
                    onChangeAlertType={(value: any) => {
                      console.log(value);
                      setSelectedAlertType(value.label);
                    }}
                    defaultalertType={defaultalertType}
                  />
                )}
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
        {/* <TouchableOpacity activeOpacity={1} style={{flex: 1, justifyContent: 'center'}}>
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
                  //   setAlertType('');
                  //   setAlertInterval('');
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
              <Text style={{alignSelf: 'center', color: 'black'}}>Watchlist Alert for</Text>
              <Text style={{color: 'black', marginTop: 20}}>Select Alert Type</Text>
              <DropDownElement
                data={AlertType}
                height={350}
                // value={alertType}
                // onSelect={value => setAlertType(value.value)}
              />
              <Text style={{color: 'black', marginTop: 20}}>Select Interval</Text>
              <DropDownElement
                data={AlertInterval}
                height={350}
                // value={alertInterval}
                // onSelect={value => setAlertInterval(value.value)}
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
                style={[styles.button]}
                // onPress={handleSetAlert}
                // disabled={buttonDisable}
              >
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity> */}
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
  //
  keyboardAvoidingView: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  input: {
    marginBottom: 16,
  },
  tabLabel: {
    color: '#000',
    textTransform: 'capitalize',
    fontFamily: 'Montreal-Medium',
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    color: '#222',
    marginBottom: 8,
    fontFamily: 'Montreal-Light',
  },
  inputControl: {
    color: 'red',
    height: 44,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    borderRadius: 12,
    fontSize: 15,
    fontWeight: '500',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    backgroundColor: 'green',
    borderColor: 'green',
  },
  btnText: {
    fontSize: 18,
    lineHeight: 26,
    fontFamily: 'Montreal-Light',
    color: '#fff',
  },
  formAction: {
    marginVertical: 24,
  },
});
const AlertModalPopup = React.memo(EditAlertModal);
export default AlertModalPopup;
