import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Modal, Linking} from 'react-native';

const CustomModal = (props: any) => {
  const {visible, data, closeModal} = props;

  return (
    <Modal
      visible={visible}
      onRequestClose={() => closeModal}
      transparent={true}
      animationType="none">
      <View style={styles.modalContent}>
        {data && (
          <View
            style={{
              justifyContent: 'center',
              backgroundColor: 'lightgray',
              alignItems: 'center',
              marginHorizontal: 40,
              padding: 20,
            }}>
            <Text style={styles.modalAddress}>{data.address}</Text>
            <TouchableOpacity onPress={() => Linking.openURL(data.link)}>
              <Text style={styles.modalLink}>{data.link}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={closeModal}>
              <Text style={{padding: 10, backgroundColor: 'lightblue', margin: 10, color: 'black'}}>
                OK
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
  },
  modalAddress: {
    fontSize: 16,
    marginBottom: 10,
    color: 'black',
  },
  modalLink: {
    color: 'blue',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});

export default CustomModal;
