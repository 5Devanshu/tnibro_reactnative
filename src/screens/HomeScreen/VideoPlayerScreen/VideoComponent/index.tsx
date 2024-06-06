import React, {useState} from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import YouTube from 'react-native-youtube-iframe';
import {COLORS, normalizeFont, styleBase} from '../../../../Constants/enums';

interface VideoProps {
  video: {
    sequence: string;
    thumbnail_url: string;
    title: string;
    video_link: string;
  };
}

const VideoComponent: React.FC<VideoProps> = ({video}) => {
  const [isExpanded, setIsExpanded] = useState(false);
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
      {/* <Image source={{uri: video?.thumbnail}} style={styles.thumbnail} /> */}
      <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
        <View style={styleBase.inrowspaceBetween}>
          {!isExpanded && (
            <View
              style={{
                backgroundColor: 'gray',
                height: 67,
                width: 112,
                borderWidth: 1,
                borderColor: COLORS.borderGray,
                borderRadius: 10,
              }}>
              <Image source={{uri: video?.thumbnail_url}} style={styles.thumbnail} />
            </View>
          )}
          <Text style={styles.title}numberOfLines={3}>{video?.title}</Text>
        </View>
      </TouchableOpacity>
      {isExpanded && (
        <YouTube
          videoId={videoId}
          height={200}
          play={false}
          onReady={() => console.log('ready---')}
          onChangeState={e => console.log('onchange', e)}
          onError={e => console.log('error', e)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
    padding: 10,
    // backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#777777',
  },
  thumbnail: {
    borderRadius: 10,
    height: 67,
    width: 112,
  },
  title: {
    fontSize: normalizeFont(12),
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#2C362C',
    flex: 1,
    marginLeft: 5,
  },
});

export default React.memo(VideoComponent);
