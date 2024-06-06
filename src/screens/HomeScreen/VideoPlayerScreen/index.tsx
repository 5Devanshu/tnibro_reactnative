import React, {useEffect, useState} from 'react';
import {View, ScrollView, StyleSheet, ActivityIndicator} from 'react-native';
import VideoComponent from './VideoComponent';
import {useDispatch, useSelector} from 'react-redux';
import {Loader} from '../../../Components/Loader';
import {useIsFocused} from '@react-navigation/native';
import {goBack} from '../../../Navigation/NavigationService';
import MainContainer from '../../../Components/MainContainer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, scaleWidth, styleBase} from '../../../Constants/enums';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {advertisement_videos} from '../../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';

interface VideoData {
  sequence: string;
  thumbnail: string;
  title: string;
  video_link: string;
}

const VideoPlayerScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const VideoScreeneData = useSelector((state: any) => state.HomeScreenSlice);
  const {isVideoLoad, isVideoSuccess, isVideoError} = VideoScreeneData;

  const [isVideodata, setVideoData] = useState([]);

  const getVideoScreenData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(advertisement_videos({userid: userid}));
    }
  };
  React.useEffect(() => {
    getVideoScreenData();
  }, []);

  useEffect(() => {
    if (isVideoSuccess?.response) {
      setVideoData(isVideoSuccess?.response);
    }
  }, [isVideoSuccess?.response]);

  return (
    <MainContainer bgColor={COLORS.PrimaryWhite}>
      <TitleWithBackBtnHeader centerTitle="Videos" onPressBackArrow={() => goBack()} />
      {isVideoLoad ? (
        <Loader />
      ) : (
        <ScrollView style={styles.scrollView}>
          <View style={styles.container}>
            {isVideodata.map((video, index) => (
              <VideoComponent key={index} video={video} />
            ))}
          </View>
        </ScrollView>
      )}
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    // padding: 10,
    marginHorizontal: scaleWidth(25),
  },
});

export default VideoPlayerScreen;
