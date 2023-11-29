import React from 'react';
import {View, Modal, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';

const DeactivateModal = (props: any) => {
  const {
    visible,
    data,
    closeModal,
    handleOnprss,
    isshow = false,
    showactivatebutton = false,
  } = props;

  return (
    <Modal
      visible={visible}
      onRequestClose={() => closeModal()}
      transparent={true}
      animationType="none">
      <View style={styles.modalContent}>
        <View style={styles.maincontainer}>
          <View style={styles.closeContainer}>
            <TouchableOpacity onPress={() => closeModal()}>
              <Image //add cut icon
                alt=""
                resizeMode="contain"
                style={styles.sortIcon}
                source={IMAGES.Rejected}
              />
            </TouchableOpacity>
          </View>
          <Text
            style={{
              marginTop: 36,
              textAlign: 'center',
              color: '#696969',
              fontSize: 22,
              fontWeight: '500',
            }}>
            {data}
          </Text>
          <Text
            style={{
              marginTop: 20,
              paddingHorizontal: 25.16,
              textAlign: 'center',
              color: '#5D6166',
              fontSize: 15,
              fontWeight: '400',
            }}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s, when an unknown
          </Text>
          {isshow && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 24,
                marginBottom: 36,
              }}>
              <TouchableOpacity
                style={{borderRadius: 10, backgroundColor: '#339502'}}
                onPress={() => closeModal()}>
                <Text
                  style={{
                    color: '#FFF',
                    fontSize: 13,
                    fontWeight: '600',
                    lineHeight: 17,
                    paddingHorizontal: 30,
                    paddingVertical: 9,
                  }}>
                  no
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{borderRadius: 10, backgroundColor: '#EDEDED', marginLeft: 5}}
                onPress={() => handleOnprss()}>
                <Text
                  style={{
                    color: '#A09F9F',
                    fontSize: 13,
                    fontWeight: '600',
                    lineHeight: 17,
                    paddingHorizontal: 30,
                    paddingVertical: 9,
                  }}>
                  yes
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {showactivatebutton && (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 24,
                marginBottom: 36,
              }}>
              <TouchableOpacity
                style={{borderRadius: 10, backgroundColor: '#339502', marginLeft: 5}}
                onPress={() => handleOnprss()}>
                <Text
                  style={{
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: '600',
                    lineHeight: 17,
                    paddingHorizontal: 30,
                    paddingVertical: 9,
                  }}>
                  Activate
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  textline: {
    fontSize: 16,
    marginBottom: 10,
    color: '#5B5B5B',
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 20,
  },
  textModalLink: {
    color: '#339502',
    fontSize: 16,
    textDecorationLine: 'underline',
    alignSelf: 'center',
    fontWeight: '400',
  },
  closeContainer: {
    position: 'absolute',
    right: -10,
    top: -10,
  },
  sortIcon: {
    height: 30,
    width: 30,
  },
  maincontainer: {
    borderRadius: 16,
    backgroundColor: '#FFF',
    marginHorizontal: 41,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.41,
    shadowRadius: 9.11,
    elevation: 14,
  },
});
export default DeactivateModal;
