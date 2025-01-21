import React from 'react';
import {View, Image, TouchableOpacity, StyleSheet, Linking} from 'react-native';
import IMAGES from '../Constants/enums/ImagesEnum';

import {scaleHeight, scaleWidth} from '../Constants/enums';

const SocialSharingComponent = (props: any) => {
  const {state} = props;

  const handlePressFacebook = () => {
    Linking.openURL('https://www.facebook.com/stockyaari');
  };
  const handlePressWhatsApp = () => {
    Linking.openURL('https://whatsapp.com/channel/0029VaKLeAKBA1euEWO1Pk18');
  };
  const handlePressInstagram = () => {
    Linking.openURL('https://www.instagram.com/stockyaariofficial/?igsh=bTQwZXZycTEyYmQx');
  };
  const handlePressLinkedin = () => {
    Linking.openURL('https://www.linkedin.com/company/stockyaari/');
  };
  const handlePressTelegram = () => {
    Linking.openURL('https://t.me/stockyaariofficial');
  };
  const handlePressYoutube = () => {
    Linking.openURL('https://www.youtube.com/@stockyaariofficial');
  };
  return (
    <View>
      <View style={styles.inrows}>
        <TouchableOpacity onPress={handlePressFacebook}>
          <Image source={IMAGES.FacebookShare} style={styles.SocialIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressWhatsApp}>
          <Image source={IMAGES.WhatsappShare} style={styles.SocialIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressInstagram}>
          <Image source={IMAGES.InstagramShare} style={styles.SocialIcon} />
        </TouchableOpacity>
      </View>
      <View style={styles.inrows2}>
        <TouchableOpacity onPress={handlePressLinkedin}>
          <Image source={IMAGES.LinkedinShare} style={styles.SocialIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressTelegram}>
          <Image source={IMAGES.TelegramShare} style={styles.SocialIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressYoutube}>
          <Image source={IMAGES.YoutubeShare} style={styles.SocialIcon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inrows: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: scaleWidth(50),
  },
  inrows2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: scaleWidth(50),
    marginTop: scaleHeight(10),
  },
  SocialIcon: {
    height: scaleWidth(35),
    width: scaleWidth(35),
  },
});

export default SocialSharingComponent;
