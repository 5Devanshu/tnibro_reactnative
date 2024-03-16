import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Modal, View, Image, StyleSheet, TouchableOpacity, Text, ScrollView} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {scaleHeight, scaleWidth} from '../../Constants/enums';
import YoutubePlayer from 'react-native-youtube-iframe';
import getVideoId from 'get-video-id';
import HTML from 'react-native-render-html';
import CommonButton from '../Button/CommonButton';

interface UserGuideModalProps {
  visible: boolean;
  onClose: () => void;
  text_content: string;
}

const UserGuideModal: React.FC<UserGuideModalProps> = ({
  visible,
  onClose,
  text_content,
}) => {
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
            <CommonButton text="OK" marginVertical={10} onPress={() => onClose()} />
            {/* <View style={{alignItems: 'center', justifyContent: 'center', marginTop: 10}}>
              <YoutubePlayer
                height={250}
                width={400}
                play={playing}
                videoId={
                  getVideoId('https://youtube.com/shorts/_GfgpX4JyGc?si=vH67VKrg8Fed8olQ').id
                }
                onChangeState={onStateChange}
              />
            </View> */}
            {/* <Button title={playing ? 'pause' : 'play'} onPress={togglePlaying} /> */}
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
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    // backgroundColor: 'pink',
    // height: '100%',
    maxHeight: 500,
    marginHorizontal: scaleWidth(25),
  },
  modalView: {
    position: 'relative',
    backgroundColor: '#fff',
    borderRadius: scaleWidth(10),
    marginHorizontal: scaleWidth(25),
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 14,
    width: '100%',
    // alignContent: 'center',
    // justifyContent: 'center',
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
