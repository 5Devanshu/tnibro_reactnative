import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  Alert,
  Clipboard,
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import styles from './style';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import Share from 'react-native-share';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dynamicLinks, {FirebaseDynamicLinksTypes} from '@react-native-firebase/dynamic-links';

import {ReactNativeFirebase} from '@react-native-firebase/app';

const ReferScreen = ({navigation}) => {
  const [referralCode, setReferralCode] = useState('');
  console.log('referralCode-', referralCode);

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

  const authenticationData = useSelector(state => state.authentication);
  const {
    isSignupSuccess,
    isLoginWithPhoneSuccess,
    countrySelected,
    isOtpVerifySuccess,
    isLoginWithEmail,
  } = authenticationData;

  // const handleSession = async () => {
  //   let userid = await AsyncStorage.getItem('userId');
  //   let oneSignal_userId = await AsyncStorage.getItem('oneSignal_userId');
  //   let referralcode = await AsyncStorage.getItem('referralcode');
  //   try {
  //     console.log('referralcode-', referralcode);
  //   } catch (error) {
  //     console.log('HSERR::', error);
  //   }
  // };
  // handleSession();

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

  const shareReferralCode = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    const options = {
      title: 'Share Referral Code',
      message: message,
      url: getLink,
      failOnCancel: false,
    };
    try {
      const result = await Share.open(options);
      console.log(`Stock Yaari Referral code shared successfully',${result}`);
    } catch (error) {
      console.error('Error sharing referral code:', error);
    }
  };
  const generateLink = async () => {
    try {
      const referralCode = await AsyncStorage.getItem('referralcode');
      const Link = await dynamicLinks().buildShortLink(
        {
          link: `https://tnibro.page.link/mVFa${referralCode}`,
          domainUriPrefix: 'https://tnibro.page.link',
          android: {
            packageName: 'com.tnibro',
          },
        },
        dynamicLinks.ShortLinkType.DEFAULT,
      );
      console.log('LINKK', Link);
      return Link;
    } catch (error) {
      console.log('Error', error);
    }
  };
  const shareToWhatsApp = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    try {
      const options = {
        social: Share.Social.WHATSAPP,
        title: 'Share Referral Code',
        message: message,
        url: `whatsapp://send?text=${encodeURIComponent(message + ' ' + getLink)}`, // Format the URL for WhatsApp
        failOnCancel: false,
      };
      const result = await Share.shareSingle(options);
      console.log(`Stock Yaari Referral code shared successfully',${result}`);
    } catch (error) {
      console.error('Error sharing referral code:', error);
    }
  };

  ///
  // const shareToWhatsApp = async () => {
  //   const getLink = await generateLink();
  //   const message = `Join our app using my referral code: ${referralCode}`;
  //   const whatsappMessage = `${message} ${getLink}`;

  //   const url = `whatsapp://send?text=${encodeURIComponent(whatsappMessage)}`;

  //   Linking.canOpenURL(url)
  //     .then((supported) => {
  //       if (supported) {
  //         return Linking.openURL(url);
  //       } else {
  //         console.log("WhatsApp is not installed on your device.");
  //       }
  //     })
  //     .catch((error) => console.error('Error opening WhatsApp:', error));
  // };
  ////
  // const generateLink = async () => {
  //   try {
  //     const referralCode = await AsyncStorage.getItem('referralcode');
  //     const link = new DynamicLink('https://tnibro.page.link').android
  //       .setPackageName('com.tnibro.android')
  //       .ios.setBundleId('com.yourapp.ios')
  //       .setDomainUriPrefix('https://yourapp.page.link')
  //       .social.setImageUrl('https://example.com/image.png')
  //       .analytics.setCampaign('referral')
  //       .android.setFallbackUrl('https://play.google.com/store/apps/details?id=com.yourapp.android')
  //       .ios.setFallbackUrl('https://apps.apple.com/app/id123456789')
  //       .parameter('referralCode', referralCode);
  //     const dynamicLink = await Firebase.dynamicLinks().buildShortLink(
  //       ShortDynamicLinkType.UNGUESSABLE,
  //       link,
  //     );
  //     console.log('Generated Dynamic Link: ', dynamicLink);
  //     return dynamicLink;
  //   } catch (error) {
  //     console.log('Error generating dynamic link: ', error);
  //     return null;
  //   }
  // };

  // const shareToWhatsApp = async () => { /// share whatsapp
  //   const getLink = await generateLink();
  //   const shareMessage = 'Download our app with referral code: your-referral-code'; // Replace with your referral code

  //   try {
  //     const shareOptions = {
  //       social: Share.Social.WHATSAPP,
  //       url: getLink,
  //       message: shareMessage,
  //     };
  //     await Share.shareSingle(shareOptions);
  //   } catch (error) {
  //     console.error('WHATSAPP_ERRORR', error);
  //   }
  // };

  // const shareToWhatsApp = async () => {
  //   // const message = 'Hello, this i÷s a WhatsApp message!';
  //   const referralCode = await AsyncStorage.getItem('referralcode');
  //   const message = `Join our app using my referral code: ${referralCode}`;
  //   const whatsappURL = `whatsapp://send?text=${encodeURIComponent(message)}`;
  //   const getLink = await generateLink();

  //   const options = {
  //     title: 'Share Referral Code',
  //     message: message,
  //     url: getLink,
  //     failOnCancel: false,
  //   };

  //   try {
  //     // Check if WhatsApp is installed on the device
  //     const isWhatsAppInstalled = await Linking.canOpenURL(whatsappURL);
  //     if (isWhatsAppInstalled) {
  //       await Share.open(options);
  //     } else {
  //       const playStoreLink = 'https://play.google.com/store/apps/details?id=com.whatsapp';
  //       Linking.openURL(playStoreLink);
  //     }
  //   } catch (error) {
  //     console.error('Error sharing referral code:', error);
  //   }
  // };

  const shareToFacebook = async () => {
    const shareMessage = 'Download our app with referral code: your-referral-code'; // Replace with your referral code
    try {
      const shareOptions = {
        social: Share.Social.FACEBOOK,
        message: shareMessage,
      };
      await Share.shareSingle(shareOptions);
    } catch (error) {
      console.error('FACEBOOK_ERROR', error);
    }
  };

  const shareToTelegram = async () => {
    const shareMessage = 'Download our app with referral code: your-referral-code'; // Replace with your referral code

    try {
      const shareOptions = {
        social: Share.Social.TELEGRAM,
        message: shareMessage,
      };
      await Share.shareSingle(shareOptions);
    } catch (error) {
      console.error('TELEGRAM_ERROR', error);
    }
  };
  const copyToClipboard = async () => {
    Alert.alert('Copied to clipboard', referralCode);
    Clipboard.setString(referralCode);
  };
  const toggleFAQ = index => {
    setFaqs(prevFaqs => {
      const updatedFaqs = [...prevFaqs];
      updatedFaqs[index].expanded = !updatedFaqs[index].expanded;
      return updatedFaqs;
    });
  };
  const renderFAQItem = ({item, index}) => (
    <View>
      <TouchableOpacity onPress={() => toggleFAQ(index)}>
        <View style={styles.FAQcontainer}>
          <Text style={styles.textquestion}>{item.question}</Text>
          <Image source={item.expanded ? IMAGES.ArrowUP : IMAGES.ArrowDown} />
        </View>
      </TouchableOpacity>
      {item.expanded && <Text style={styles.textanswer}>{item.answer}</Text>}
    </View>
  );
  return (
    <ImageBackground source={IMAGES.watcListBackground} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <ScrollView>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              hitSlop={styles.hitSlop}
              style={styles.backIconstyle}>
              <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
            </TouchableOpacity>
            <Text style={styles.header}>Refer your friends & earn</Text>
            <Image source={IMAGES.Referaimage} style={styles.referalImage} />
            <View style={styles.viewContainer}>
              <Text style={styles.TextRewaed}>
                Your friend gets 100 timespoint on sing up and you get 100 timespoints too
                everytime!
              </Text>
              {/* your referal code CPTY490LMJGN */}
              <View style={styles.codeContainer}>
                <View>
                  <Text style={styles.text_referalCode}>Your referral code</Text>
                  <Text style={styles.referalCode}>{referralCode}</Text>
                </View>
                <TouchableOpacity
                  style={styles.TouchableShareCode}
                  activeOpacity={1}
                  onPress={copyToClipboard}>
                  <Text style={styles.textShare}>SHARE</Text>
                  <Text style={styles.textCode}>CODE</Text>
                </TouchableOpacity>
              </View>
              {/* Shareyour refera code */}
              <TouchableOpacity onPress={shareReferralCode}>
                <Text style={styles.textShareyoucode}>Share your referral code</Text>
              </TouchableOpacity>
              {/* Social media */}
              <View style={styles.socialmediaContainer}>
                <TouchableOpacity //telegram
                  style={styles.telegramContainer} //telegram
                  onPress={shareToTelegram}>
                  <Image source={IMAGES.telegram} style={styles.socialmediaIcon} />
                  <Text style={styles.textstyle}>Telegram</Text>
                </TouchableOpacity>
                <TouchableOpacity //facebook
                  onPress={shareToFacebook}
                  style={[
                    styles.telegramContainer,
                    {
                      backgroundColor: '#0773F5',
                      marginHorizontal: 10,
                    },
                  ]}>
                  <Image source={IMAGES.facebook} style={styles.socialmediaIcon} />
                  <Text style={styles.textstyle}>Facebook</Text>
                </TouchableOpacity>
                <TouchableOpacity //whatsapp
                  onPress={shareToWhatsApp}
                  style={[
                    styles.telegramContainer,
                    {
                      backgroundColor: '#1FA900',
                    },
                  ]}>
                  <Image source={IMAGES.whatsapp} style={styles.socialmediaIcon} />
                  <Text style={styles.textstyle}>Whatsapp</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={styles.bottomContainer}>
            <View style={styles.bottomcontent}>
              <FlatList
                data={faqs}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderFAQItem}
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};
export default ReferScreen;
