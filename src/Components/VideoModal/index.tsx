import React from 'react';
import {Text, View, Dimensions} from 'react-native';
import Modal from 'react-native-modal';
import {styles} from './styles';
import YoutubeIframe from 'react-native-youtube-iframe';

interface IndexData {
  video: any;
  onClose: any;
  seeAllModal: boolean;
}
const VideoModal: React.FC<IndexData> = props => {
  const {onClose, seeAllModal, video} = props;
  const {height: screenHeight} = Dimensions.get('window');

  const videoHeight = screenHeight * 0.4; // 40% of screen height

  const extractVideoId = (url: string): string | null => {
    const regExp =
      /^.*(youtu.be\/|v\/|\/u\/\w\/|embed\/|watch\?v=|\&v=|\?v=|\&v=|v=|youtu.be\/|\/shorts\/)([^#\&\?]*).*/;
    const match = url && url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };
  const videoId = extractVideoId(video?.video_link);
  if (!videoId) {
    return <Text>Invalid video link</Text>;
  }
  return (
    <Modal
      propagateSwipe={true}
      onBackButtonPress={onClose}
      onSwipeComplete={onClose}
      animationInTiming={400}
      animationOutTiming={400}
      onBackdropPress={onClose}
      isVisible={seeAllModal}
      style={styles.bottomModal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropTransitionOutTiming={0}
      backdropOpacity={0.1}>
      <View style={styles.modalContainer}>
        <View style={{marginTop: 60}}>
          <YoutubeIframe
            videoId={videoId}
            height={350}
            play={false}
            onReady={() => console.log('ready---')}
            onChangeState={e => console.log('onchange', e)}
            onError={e => console.log('error', e)}
          />
        </View>
      </View>
    </Modal>
  );
};
export default VideoModal;
