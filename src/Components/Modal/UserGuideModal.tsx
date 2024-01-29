import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Modal, View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {scaleHeight, scaleWidth} from '../../Constants/enums';
import YoutubePlayer from 'react-native-youtube-iframe';
import getVideoId from 'get-video-id';

interface UserGuideModalProps {
  imageUri: string;
  visible: boolean;
  onClose: () => void;
  onStateChange: () => void;
  playing: boolean;
}

const UserGuideModal: React.FC<UserGuideModalProps> = ({
  imageUri,
  visible,
  onClose,
  onStateChange,
  playing,
}) => {
  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={() => onClose()}>
      <View style={styles.modalContainer}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {/* <Image
              style={{
                width: '100%',
                height: 400,
              }}
              resizeMode="contain"
              // source={IMAGES.Referaimage}
              source={{uri: imageUri}}
            /> */}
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
            <View style={{alignItems: 'center', justifyContent: 'center', marginTop: 10}}>
              <YoutubePlayer
                height={250}
                width={400}
                play={playing}
                videoId={
                  getVideoId('https://youtube.com/shorts/_GfgpX4JyGc?si=vH67VKrg8Fed8olQ').id
                }
                onChangeState={onStateChange}
              />
            </View>
            {/* <Button title={playing ? 'pause' : 'play'} onPress={togglePlaying} /> */}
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
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: scaleHeight(50),
    width: '100%',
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
    alignContent: 'center',
    justifyContent: 'center',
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
