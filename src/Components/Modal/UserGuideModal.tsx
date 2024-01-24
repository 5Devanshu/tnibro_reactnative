import React from 'react';
import {Modal, View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import { scaleHeight, scaleWidth } from '../../Constants/enums';

interface UserGuideModalProps {
  imageUri: string;
  visible: boolean;
  onClose: () => void;
}

const UserGuideModal: React.FC<UserGuideModalProps> = ({imageUri, visible, onClose}) => {
  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={() => onClose()}>
      <View style={styles.modalContainer}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Image
              style={{
                width: '100%',
                height: 400,
              }}
              resizeMode="contain"
              // source={IMAGES.Referaimage}
              source={{uri: imageUri}}
            />
            <View style={styles.closeContainer}>
              <TouchableOpacity onPress={() => onClose()}>
                <Image
                  alt=""
                  resizeMode="contain"
                  style={styles.sortIcon}
                  source={IMAGES.Rejected}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  closeContainer: {
    position: 'absolute',
    right: -10,
    top: -10,
  },
  sortIcon: {
    height: scaleHeight(45),
    width: scaleWidth(45),
  },
  modalView: {
    position: 'relative',
    backgroundColor: '#fff',
    borderRadius: scaleWidth(10),
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '100%',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scaleHeight(50),
    width: '90%',
  },
});

export default UserGuideModal;
