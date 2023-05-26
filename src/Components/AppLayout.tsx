import { setNotification } from '../apis/Onboarding/authenticationSlice';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  SafeAreaView,
  View,
  Image,
  ImageBackground,
  Text,
  TouchableWithoutFeedback,
} from 'react-native';
import { useDispatch } from 'react-redux';
import ForegroundNotification from './ForegroundNotification';
import { useSelector } from 'react-redux';
var Sound = require('react-native-sound');
interface Props {
  children: React.ReactNode;
  title: string;
  isDashboard?: boolean;
  rightControl?: any;
  onBackPress: () => void;
}

const AppLayout: React.FC<Props> = ({
  children,
  title,
  isDashboard = false,
  rightControl = null,
  onBackPress,
}) => {

  const [soundOkay, setSoundOkay] = useState(false)

  Sound.setCategory('Playback');
  
  const dispatch = useDispatch()
  const authenticationData = useSelector((state: any) => state.authentication);
  const { isNotificationShown, notificationText } = authenticationData;
  
  const handleCloseNotification = () => {
    dispatch(setNotification({
      isVisible: false,
      text: ''
    }))
  }

  const playSound = () => {
    let sound = new Sound('tni_notif.wav', Sound.MAIN_BUNDLE, (error) => {
      if (error) {
          console.log('failed to load the sound', error);
      } else {
          sound.play(); // have to put the call to play() in the onload callback
      }
  });
  }

  useEffect(() => {
    if (isNotificationShown) {  
      playSound()
    }
  }, [isNotificationShown, soundOkay])

  return (
    <SafeAreaView style={{flex: 1}}>
      <ImageBackground source={require('../assets/tni_back.jpeg')} resizeMode="cover" style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableWithoutFeedback onPress={onBackPress} >
          <View style={styles.backContainer}>
          <Image
            alt=""
            resizeMode="contain"
            style={styles.backIcon}
            source={isDashboard ? require('../assets/menu.png') : require('../assets/arrow.png')}
          />
          </View>
        </TouchableWithoutFeedback>
        <View style={styles.titleContainer}>
          {
            isDashboard ? 
            <Image
              alt=""
              resizeMode="contain"
              style={styles.headerImg}
              source={require('../assets/logotnibro.png')}
            />
            :
            <Text style={styles.headerTitle}>{title}</Text>
          }
        </View>
        <View style={styles.backContainer}></View>
        {
          rightControl && rightControl()
        }
      </View>
      <ForegroundNotification isVisible={isNotificationShown} onCancel={handleCloseNotification} data={notificationText} />
      {
        isDashboard ?
        <View style={[styles.container, { paddingHorizontal: 10, backgroundColor: '#fff' }]}>{children}</View>
        :
        <View style={[styles.container, { paddingHorizontal: isDashboard ? 0: 10 }]}>{children}</View>
      }
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  backContainer: {
    flex: 1,
  },
  titleContainer: {
    flex: 8,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#000',
    fontWeight: '600',
    fontSize: 18
  },
  headerImg: {
    width: 80,
    height: 80,
    alignSelf: 'center',
  },
});

export default AppLayout;
