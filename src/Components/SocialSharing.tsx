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
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginHorizontal: scaleWidth(30),
        }}>
        <TouchableOpacity onPress={handlePressFacebook}>
          <Image
            source={IMAGES.FacebookShare}
            style={{height: scaleHeight(50), width: scaleWidth(50)}}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressWhatsApp}>
          <Image
            source={IMAGES.WhatsappShare}
            style={{height: scaleHeight(50), width: scaleWidth(50)}}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressInstagram}>
          <Image
            source={IMAGES.InstagramShare}
            style={{height: scaleHeight(50), width: scaleWidth(50)}}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginHorizontal: scaleWidth(30),
          marginTop: scaleHeight(10),
        }}>
        <TouchableOpacity onPress={handlePressLinkedin}>
          <Image source={IMAGES.LinkedinShare} style={{height: 50, width: 50}} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressTelegram}>
          <Image source={IMAGES.TelegramShare} style={{height: 50, width: 50}} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePressYoutube}>
          <Image source={IMAGES.YoutubeShare} style={{height: 50, width: 50}} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});

export default SocialSharingComponent;
