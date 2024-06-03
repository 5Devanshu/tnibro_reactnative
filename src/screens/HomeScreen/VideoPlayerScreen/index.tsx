import React from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import VideoComponent from './VideoComponent';

interface VideoData {
  sequence: string;
  thumbnail: string;
  title: string;
  video_link: string;
}

const videoData: VideoData[] = [
  {
    sequence: '1',
    thumbnail:
      'https://stockyaari.s3.ap-south-1.amazonaws.com/LearningYTVideos/giNotsbC_d8fa4efe-0b5e-46ee-9f03-1222878c8119.jpg',
    title:
      'Stockyaari - No. 1 App For Max Profits In Trading | Easy Stock Selection | Technical Analysis',
    video_link: 'https://www.youtube.com/watch?v=1-b_w-JZuU8',
  },
  {
    sequence: '2',
    thumbnail:
      'https://stockyaari.s3.ap-south-1.amazonaws.com/LearningYTVideos/giNotsbC_d8fa4efe-0b5e-46ee-9f03-1222878c8119.jpg',
    title: 'Second Video Title',
    video_link: 'https://youtu.be/fNV0Ch-QEZs?si=pIIuJdfZGLePbJXE',
  },
  {
    sequence: '3',
    thumbnail:
      'https://stockyaari.s3.ap-south-1.amazonaws.com/LearningYTVideos/giNotsbC_d8fa4efe-0b5e-46ee-9f03-1222878c8119.jpg',
    title: 'Third Video Title',
    video_link: 'https://youtu.be/1m3-rgUWisU?si=nDaaKmr8UrODbQg5',
  },
  {
    sequence: '4',
    thumbnail:
      'https://stockyaari.s3.ap-south-1.amazonaws.com/LearningYTVideos/giNotsbC_d8fa4efe-0b5e-46ee-9f03-1222878c8119.jpg',
    title: 'Fourth Video Title',
    video_link: 'https://youtu.be/sQzcEbxSdxU?si=SteKQebRD69KWw5z',
  },
  {
    sequence: '5',
    thumbnail:
      'https://stockyaari.s3.ap-south-1.amazonaws.com/LearningYTVideos/giNotsbC_d8fa4efe-0b5e-46ee-9f03-1222878c8119.jpg',
    title: 'Fifth Video Title',
    video_link: 'https://www.youtube.com/watch?v=1-b_w-JZuU8',
  },
];

const VideoPlayerScreen: React.FC = () => {
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        {videoData.map((video, index) => (
          <VideoComponent key={index} video={video} />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    padding: 10,
  },
});

export default VideoPlayerScreen;
