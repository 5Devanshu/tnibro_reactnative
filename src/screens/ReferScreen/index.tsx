import React, { FC, useEffect, useState, useCallback } from 'react';
import {
  Text,
  View,
  Alert,
  Clipboard,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Share,
} from 'react-native';
import { TrackierSDK, TrackierEvent } from 'react-native-trackier';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';

import styles from './style';
import IMAGES from '../../Constants/enums/ImagesEnum';
import { referalDetail } from '../../apis/Onboarding/verifyEmailOtpSlice';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';
import { goBack } from '../../Navigation/NavigationService';
import { scaleHeight, styleBase } from '../../Constants/enums';

interface ReferScreenProps {
  navigation: any;
}

const ReferScreen: FC<ReferScreenProps> = () => {
  const [referralCode, setReferralCode] = useState('');
  const dispatch = useDispatch();
  const { isreferalDetailSuccess } = useSelector(state => state.verifyemailOtp);
  const isFocused = useIsFocused();

  useEffect(() => {
    const fetchReferralData = async () => {
      const [userId, code] = await Promise.all([
        AsyncStorage.getItem('userId'),
        AsyncStorage.getItem('referralcode'),
      ]);
      if (code) setReferralCode(code);
      if (isFocused && userId && code) {
        dispatch(referalDetail({ userid: userId, referral_completed: code }));
      }
    };
    fetchReferralData();
  }, [isFocused, dispatch]);

  const generateLink = useCallback(async () => {
    if (!referralCode) return '';
    try {
      return await dynamicLinks().buildShortLink({
        link: `https://stockyaari.page.link/jdF1?ref=${referralCode}`,
        domainUriPrefix: 'https://stockyaari.page.link',
        android: { packageName: 'com.tnibro' },
        ios: {
          appStoreId: '1664406057',
          bundleId: 'org.reactjs.native.example.tnibro',
        },
      }, dynamicLinks.ShortLinkType.DEFAULT);
    } catch (error) {
      console.error('Error generating link:', error);
      return '';
    }
  }, [referralCode]);

  const shareReferralCode = useCallback(async () => {
    const trackierEvent = new TrackierEvent('7lnE3OclNT');
    TrackierSDK.trackEvent(trackierEvent);

    try {
      const link = await generateLink();
      await Share.share({
        title: 'Share Referral Code',
        message: `Download StockYaari app. Use my referral code ${referralCode}`,
        url: link,
      });
    } catch (error) {
      console.error('Error sharing referral code:', error);
    }
  }, [generateLink, referralCode]);

  const copyToClipboard = () => {
    Clipboard.setString(referralCode);
    Alert.alert('Copied to clipboard', referralCode);
  };

  const referredCount = isreferalDetailSuccess?.response?.referred_user || '0';
  const subscribedCount = isreferalDetailSuccess?.response?.referred_subscribed_user || '0';

  return (
    <SafeAreaView style={{ backgroundColor: '#F4F5F7' }}>
      <TitleWithBackBtnHeader onPressBackArrow={goBack} centerTitle="Refer & Earn" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 200 }}>
        <Image source={IMAGES.ReferalImage} style={styles.referalImage} resizeMode="center" />
        <Text style={styles.textShare}>Refer your friend</Text>
        <Text style={styles.textdesc}>
          Share this code with your friend and help them{'\n'}discover Stockyaari!
        </Text>

        <View style={styles.codeContainer}>
          <Text style={styles.referalCode} onPress={shareReferralCode}>
            {referralCode}
          </Text>
          <View style={styles.borderline} />
          <TouchableOpacity onPress={copyToClipboard}>
            <Image source={IMAGES.copyIcon} style={styles.copyIconstyle} resizeMode="center" />
          </TouchableOpacity>
          <Text style={{ color: '#01D4E8' }} onPress={copyToClipboard}>
            Copy Code
          </Text>
        </View>

        <Text style={[styles.textdesc, { fontWeight: '700' }]}>
          Invite your friends to join and grow together.
        </Text>

        <TouchableOpacity onPress={shareReferralCode} style={styles.invitefrndcontainer}>
          <Text style={styles.textShareyoucode}>Invite Friends</Text>
        </TouchableOpacity>

        <View style={[styles.Countcontainer, { paddingVertical: scaleHeight(10), borderColor: '#BCBCBC', position: 'relative' }]}>
          <View style={styleBase.inrowspaceBetween}>
            <View style={styles.ReferCount}>
              <Text style={styles.txtCount}>
                <Text style={{ fontWeight: 'bold',color:'#5B5B5B' }}>Total</Text> Referral Count
              </Text>
              <Text style={styles.countNumber}>{referredCount}</Text>

              <Text style={styles.txtCount}>
                <Text style={{ fontWeight: 'bold',color:'#5B5B5B' }}>Subscription</Text> Count
              </Text>
              <Text style={styles.countNumber}>{subscribedCount}</Text>
            </View>
            <Image source={IMAGES.refercountimg} style={styles.referImage} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ReferScreen;
