import React, {FC, useEffect, useState} from 'react';
import {
  Text,
  View,
  Alert,
  Clipboard,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { TrackierSDK, TrackierEvent } from 'react-native-trackier';

import styles from './style';
import IMAGES from '../../Constants/enums/ImagesEnum';
import Share from 'react-native-share';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dynamicLinks, {FirebaseDynamicLinksTypes} from '@react-native-firebase/dynamic-links';
import {useDispatch, useSelector} from 'react-redux';
import {referalDetail} from '../../apis/Onboarding/verifyEmailOtpSlice';
import {useIsFocused} from '@react-navigation/native';
import MainComponent from '../../Components/MainContainer';
import {COLORS, scaleHeight, styleBase} from '../../Constants/enums';

interface ReferScreenProps {
  navigation: any;
}
const ReferScreen: FC<ReferScreenProps> = ({navigation}) => {
  const [referralCode, setReferralCode] = useState('');
  const dispatch = useDispatch();

  const ReferalData = useSelector(state => state.verifyemailOtp);
  const {isreferalDetailSuccess} = ReferalData;

  const [faqs, setFaqs] = useState([
    {
      question: 'What is Refer and Earn Program ?',
      answer:
        'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since',
    },
    {
      question: 'How it works ?',
      answer: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since`,
    },
    {
      question: 'Where can i use these points/money ?',
      answer: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since`,
    },
  ]);

  useEffect(() => {
    const setGeneratedReferralCode = async () => {
      const generatedReferralCode = await generateReferralCode();
      setReferralCode(generatedReferralCode);
    };
    setGeneratedReferralCode();
  }, []);

  const generateReferralCode = async () => {
    let referralcode = await AsyncStorage.getItem('referralcode');
    return referralcode; // Replace with your code generation logic
  };
  const isFocused = useIsFocused();
  const ReferralCount = async () => {
    const userid = await AsyncStorage.getItem('userId');
    const referral_completed = await AsyncStorage.getItem('referralcode');

    if (userid) {
      dispatch(referalDetail({userid: userid, referral_completed: referral_completed}));
    }
  };
  useEffect(() => {
    if (isFocused) ReferralCount();
  }, [isFocused]);
  // Function to share the referral code and link
  const shareReferralCode = async () => {
    const referralCode = await generateReferralCode();
    var trackierEvent = new TrackierEvent("7lnE3OclNT");
    TrackierSDK.trackEvent(trackierEvent);
    try {
      const link = await generateLink();
      const message = `Download StockYaari app for maximum profits in trading. Use my referral code for free download ${referralCode}`;
      const options = {
        title: 'Share Referral Code',
        message: message,
        url: link, // Share the link with the referral code
        failOnCancel: false,
      };

      const result = await Share.open(options);
    } catch (error) {
      console.error('Error sharing referral code:', error);
    }
  };

  const generateLink = async () => {
    //first
    try {
      const referralCode = await AsyncStorage.getItem('referralcode');
      const Link = await dynamicLinks().buildShortLink(
        {
          link: `https://stockyaari.page.link/jdF1?ref=${referralCode}`,
          domainUriPrefix: 'https://stockyaari.page.link',
          android: {
            packageName: 'com.tnibro',
          },
          ios: {
            appStoreId: '1664406057',
            bundleId: 'org.reactjs.native.example.tnibro',
          },
        },
        dynamicLinks.ShortLinkType.DEFAULT,
      );
      return Link;
    } catch (error) {}
  };
  const shareToWhatsApp = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    try {
      Linking.openURL(`whatsapp://send?text=${message + ' ' + getLink}`);
      // console.log(`Stock Yaari Referral code shared successfully',${result}`);
    } catch (error) {
      // console.error('Error sharing referral code:', error);
    }
  };
  const shareToTelegram = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;

    try {
      Linking.openURL(`tg://msg?text=${message + ' ' + getLink}`);
      // const url = `tg://msg?text=${encodeURIComponent(message + ' ' + getLink)}`;
    } catch (error) {
      // console.error('Error sharing referral code:', error);
    }
  };
  const shareToFacebook = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    // const facebookShareUrl = `https://www.facebook.com/dialog/share?app_id=YOUR_FACEBOOK_APP_ID&display=page&href=${(getLink)}&quote=${(message)}`;
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      getLink,
    )}&quote=${encodeURIComponent(message)}`;
    try {
      await Linking.openURL(facebookShareUrl);
    } catch (error) {
      console.error('Error opening Facebook for sharing:', error);

      // If the Facebook app is not installed, attempt to open in the browser
      const facebookBrowserUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        getLink,
      )}&quote=${encodeURIComponent(message)}`;
      try {
        await Linking.openURL(facebookBrowserUrl);
      } catch (browserError) {
        console.error('Error opening Facebook in the browser for sharing:', browserError);
      }
    }
    //main code
    // try {
    //   Linking.openURL(`fb://profile/${message + ' ' + getLink}`);
    // } catch (error) {
    //   console.error('Error sharing referral code:', error);
    // }
  };
  const shareToTwitter = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    try {
      // Open Twitter for sending a direct message
      const twitterDirectMessageUrl = `twitter://messages/compose?text=${encodeURIComponent(
        message + ' ' + getLink,
      )}`;
      await Linking.openURL(twitterDirectMessageUrl);
    } catch (error) {
      // console.error('Error opening Twitter for sending a direct message:', error);
      // If the Twitter app is not installed, attempt to open in the browser
      const twitterBrowserUrl = `https://twitter.com/messages/compose?text=${encodeURIComponent(
        message + ' ' + getLink,
      )}`;
      try {
        await Linking.openURL(twitterBrowserUrl);
      } catch (browserError) {
        console.error(
          'Error opening Twitter in the browser for sending a direct message:',
          browserError,
        );
      }

      // try {
      //   // Open Twitter for posting a tweet
      //   const twitterPostUrl = `twitter://post?message=${encodeURIComponent(message + ' ' + getLink)}`;
      //   await Linking.openURL(twitterPostUrl);
      // } catch (error) {
      //   console.error('Error opening Twitter for posting a tweet:', error);

      //   // If the Twitter app is not installed, attempt to open in the browser
      //   const twitterBrowserUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message + ' ' + getLink)}`;
      //   try {
      //     await Linking.openURL(twitterBrowserUrl);
      //   } catch (browserError) {
      //     console.error('Error opening Twitter in the browser for posting a tweet:', browserError);
      //   }
      // }
    }
  };
  const shareToLinkedin = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    const linkedinUrl = `https://www.linkedin.com/shareArticle?url=${encodeURIComponent(
      getLink,
    )}&title=${encodeURIComponent(message)}`;
    try {
      // Open LinkedIn for sharing content
      await Linking.openURL(linkedinUrl);
    } catch (error) {
      console.error('Error opening LinkedIn for sharing content:', error);
    }
  };
  const shareToInstagram = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;

    try {
      // Open Instagram for sharing a message
      // const instagramUrl = `instagram://msg?text=${message + ' ' + getLink}`;
      const instagramUrl = `instagram://msg?text=${message} ${getLink}`;
      await Linking.openURL(instagramUrl);
    } catch (error) {
      console.error('Error opening Instagram for sharing a message:', error);
      // If the Instagram app is not installed, attempt to open in the browser
      const instagramBrowserUrl = `https://www.instagram.com/direct/inbox/?text=${encodeURIComponent(
        message + ' ' + getLink,
      )}`;
      try {
        await Linking.openURL(instagramBrowserUrl);
      } catch (browserError) {
        console.error(
          'Error opening Instagram in the browser for sharing a message:',
          browserError,
        );
      }
    }
  };
  const copyToClipboard = async () => {
    Alert.alert('Copied to clipboard', referralCode);
    Clipboard.setString(referralCode);
  };
  return (
    <MainComponent bgColor={'#FFF'}>
      <Text allowFontScaling={false} style={styles.header}>
        Refer & Earn
      </Text>
      <ScrollView showsHorizontalScrollIndicator={false}>
        <Image source={IMAGES.ReferalImage} style={styles.referalImage} resizeMode="center" />
        <Text style={styles.textShare}>Refer your friend</Text>
        <Text style={styles.textdesc}>
          Share this code with your friend{'\n'}Your friend gets 100 timespoint on sing up and you
          get 100 timespoints too everytime!
        </Text>
        <View style={styles.codeContainer}>
          <Text style={styles.referalCode} onPress={shareReferralCode}>
            {referralCode}
          </Text>
          <View style={styles.borderline} />
          <TouchableOpacity onPress={copyToClipboard}>
            <Image source={IMAGES.copyIcon} style={styles.copyIconstyle} resizeMode="center" />
          </TouchableOpacity>

          <Text style={{color: '#01D4E8'}} onPress={copyToClipboard}>
            Copy Code
          </Text>
        </View>
        <TouchableOpacity onPress={shareReferralCode} style={styles.invitefrndcontainer}>
          <Text allowFontScaling={false} style={styles.textShareyoucode}>
            Invite Friends
          </Text>
        </TouchableOpacity>

        <View style={styles.socialmediaContainer}>
          <TouchableOpacity //telegram
            style={styles.telegramContainer} //telegram
            onPress={shareToFacebook}>
            <Image source={IMAGES.facebook} style={styles.socialmediaIcon} />
          </TouchableOpacity>
          {/* <TouchableOpacity //twitter
            onPress={shareToTwitter}
            style={[styles.telegramContainer]}>
            <Image source={IMAGES.twitter} style={styles.socialmediaIcon} />
          </TouchableOpacity> */}
          <TouchableOpacity //linkedin
            onPress={shareToLinkedin}
            style={[styles.telegramContainer]}>
            <Image source={IMAGES.linkedin} style={styles.socialmediaIcon} />
          </TouchableOpacity>
          {/* <TouchableOpacity //instagram
                  onPress={shareToInstagram}
                  style={[styles.telegramContainer]}>
                  <Image source={IMAGES.instagram} style={styles.socialmediaIcon} />
                </TouchableOpacity> */}
          <TouchableOpacity //telegram
            onPress={shareToTelegram}
            style={styles.telegramContainer}>
            <Image source={IMAGES.telegram} style={styles.socialmediaIcon} />
          </TouchableOpacity>
          <TouchableOpacity //whatsapp
            onPress={shareToWhatsApp}
            style={[styles.telegramContainer]}>
            <Image source={IMAGES.whatsapp} style={styles.socialmediaIcon} />
          </TouchableOpacity>
        </View>
        <View style={[styles.Countcontainer, {paddingTop: scaleHeight(10)}]}>
          <View style={styleBase.inrowspaceBetween}>
            <View style={styles.ReferCount}>
              <Text style={styles.txtCount}>Total referal count</Text>
              <Text style={styles.countNumber}>
                {isreferalDetailSuccess?.response?.referred_user}
              </Text>
              <Text style={styles.txtCount}>Subscription Count</Text>
              <Text style={styles.countNumber}>
                {isreferalDetailSuccess?.response?.referred_subscribed_user}
              </Text>
            </View>
            <View style={{position: 'relative'}}>
              <Image source={IMAGES.refercountimg} style={styles.referImage} resizeMode="contain" />
            </View>
          </View>
        </View>
      </ScrollView>
    </MainComponent>
  );
};
export default ReferScreen;
