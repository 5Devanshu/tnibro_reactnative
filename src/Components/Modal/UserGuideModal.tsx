import React from 'react';
import {Modal, View, Image, StyleSheet, TouchableOpacity, Text, ScrollView} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {scaleHeight, scaleWidth} from '../../Constants/enums';
import HTML from 'react-native-render-html';

interface UserGuideModalProps {
  visible: boolean;
  onClose: () => void;
  text_content: string;
}

const UserGuideModal: React.FC<UserGuideModalProps> = ({visible, onClose, text_content}) => {
  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={() => onClose()}>
      <View style={styles.modalContent}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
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
            <ScrollView
              scrollEnabled={true}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              style={{alignSelf: 'center'}}>
              <HTML source={{html: text_content}} />
            </ScrollView>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  centeredView: {
    maxHeight: 750,
    marginHorizontal: scaleWidth(20),
  },
  modalView: {
    position: 'relative',
    backgroundColor: '#fff',
    borderRadius: scaleWidth(10),
    marginHorizontal: scaleWidth(25),
    paddingHorizontal: 10,
    paddingVertical:10,
    alignItems: 'center',
    width: '100%',
  },
  closeContainer: {
    position: 'absolute',
    right: -10,
    top: -20,
  },
  sortIcon: {
    height: scaleHeight(45),
    width: scaleWidth(45),
  },
});

export default UserGuideModal;
