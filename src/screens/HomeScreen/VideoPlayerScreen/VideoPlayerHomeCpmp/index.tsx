import React, {memo} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  COLORS,
  CONSTANT_TEXT,
  ROUTE_NAME,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  styleBase,
} from '../../../../Constants/enums';
import IMAGES from '../../../../Constants/enums/ImagesEnum';
import FONTS from '../../../../Constants/enums/Fonts';
import {navigation} from '../../../../Navigation/NavigationService';
import YoutubeIframe from 'react-native-youtube-iframe';

interface IndexData {
  video: any;
  index: number;
}
interface MyComponentProps {
  VideoData: any;
}
const VideoCardData: React.FC<IndexData> = props => {
  const {video, index} = props;
  const {height: screenHeight} = Dimensions.get('window');

  const videoHeight = screenHeight * 0.4; // 40% of screen height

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
    <View style={styles.cardContainer} key={index.toString()}>
      <YoutubeIframe
        videoId={videoId}
        height={180}
        play={false}
        onReady={() => console.log('ready---')}
        onChangeState={e => console.log('onchange', e)}
        onError={e => console.log('error', e)}
      />
      <Text style={styles.title} numberOfLines={3}>
        {video?.title}
      </Text>
    </View>
  );
};

const VideoPlayerHomeCpmp: React.FC<MyComponentProps> = props => {
  const {VideoData} = props;
  const handlePress = () => {
    navigation(ROUTE_NAME.VIDEO_PLAYER_SCREEN);
  };
  return (
    <View style={styles.container}>
      <View style={styles.inrows}>
        <View style={styleBase.inRow}>
          <Image
            source={IMAGES.HOME_SCREEN_ICON.EDUCATION_ICON}
            style={{height: scaleWidth(25), width: scaleWidth(25)}}
          />
          <Text style={styles.headerText} allowFontScaling={false}>
            Educational Video
          </Text>
        </View>
        <TouchableOpacity onPress={handlePress}>
          <Text style={styles.txtSeeall} allowFontScaling={false}>
            {CONSTANT_TEXT.SEE_ALL}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.docsScrollView}>
        <ScrollView horizontal style={styles.scrollView} showsHorizontalScrollIndicator={false}>
          {VideoData &&
            VideoData.map((video: any, index: number) => (
              <VideoCardData video={video} index={index} key={index.toString()} />
            ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginTop: scaleHeight(30),
  },
  inrows: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(24),
  },
  headerText: {
    color: '#010F07',
    fontSize: normalizeFont(20),
    fontWeight: '600',
    fontFamily: FONTS.RobotoBold,
    marginLeft: scaleWidth(5),
  },
  txtSeeall: {
    color: '#22A45D',
    fontSize: normalizeFont(14),
    fontWeight: '600',
    fontFamily: FONTS.RobotoRegular,
  },

  docsScrollView: {
    paddingLeft: scaleWidth(10),
  },
  scrollView: {
    // paddingVertical: scaleHeight(25),
    // backgroundColor: COLORS.PrimaryWhite,
  },
  cardContainer: {
    backgroundColor: '#FFF',
    marginHorizontal: scaleWidth(20),
    borderWidth: 1,
    borderColor: '#DAE3E9',
    borderRadius: scaleWidth(16),
    width: scaleWidth(260),
  },
  title: {
    fontSize: normalizeFont(12),
    fontWeight: 'bold',
    marginBottom: scaleHeight(10),
    color: '#2C362C',
    marginHorizontal: scaleWidth(7),
  },
});

export default memo(VideoPlayerHomeCpmp);
