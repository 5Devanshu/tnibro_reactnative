import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import YouTube from 'react-native-youtube-iframe';

interface VideoProps {
  video: {
    sequence: string;
    thumbnail: string;
    title: string;
    video_link: string;
  };
}

const VideoComponent: React.FC<VideoProps> = ({video}) => {
  const extractVideoId = (url: string): string | null => {
    const regExp =
      /^.*(youtu.be\/|v\/|\/u\/\w\/|embed\/|watch\?v=|\&v=|\?v=|\&v=|v=|youtu.be\/|\/shorts\/)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };
  const videoId = extractVideoId(video?.video_link);
  if (!videoId) {
    return <Text>Invalid video link</Text>;
  }
  return (
    <View style={styles.container}>
      <Image source={{uri: video?.thumbnail}} style={styles.thumbnail} />
      <Text style={styles.title}>{video.title}</Text>
      <YouTube
        videoId={videoId}
        height={200}
        play={false}
        onReady={() => console.log('ready---')}
        onChangeState={e => console.log('onchange', e)}
        onError={e => console.log('error', e)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  thumbnail: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
  },
});

export default React.memo(VideoComponent);
