import React, {FC, useEffect, useState} from 'react';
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
  Platform,
} from 'react-native';
import styles from './style';
import IMAGES from '../../Constants/enums/ImagesEnum';
import Share from 'react-native-share';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dynamicLinks, {FirebaseDynamicLinksTypes} from '@react-native-firebase/dynamic-links';

interface ReferScreenProps {
  navigation: any;
}
const ReferScreen: FC<ReferScreenProps> = ({navigation}) => {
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

  // Function to share the referral code and link
  const shareReferralCode = async () => {
    const referralCode = await generateReferralCode();
    try {
      const link = await generateLink();
      const message = `Join our app using my referral code: ${referralCode}`;
      const options = {
        title: 'Share Referral Code',
        message: message,
        url: link, // Share the link with the referral code
        failOnCancel: false,
      };

      const result = await Share.open(options);
      console.log('Referral code shared successfully:', result);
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
          link: `https://tnibro.page.link/mVFa${referralCode}`,
          domainUriPrefix: 'https://tnibro.page.link',
          android: {
            packageName: 'com.tnibro',
          },
          ios: {
            appStoreId: '12345678',
            bundleId: 'org.reactjs.native.example.tnibro',
          },
        },
        dynamicLinks.ShortLinkType.DEFAULT,
      );
      return Link;
    } catch (error) {
      console.log('generateLink_Error', error);
    }
  };
  const shareToWhatsApp = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    try {
      const options = {
        title: 'Share Referral Code via whatsapp',
        message: message,
        // url: `whatsapp://send?text=${encodeURIComponent(message + ' ' + getLink)}`, // Format the URL for WhatsApp
        url: getLink,
        failOnCancel: false,
        social: Share.Social.WHATSAPP,
      };
      const result = await Share.shareSingle(options);
      console.log(`Stock Yaari Referral code shared successfully',${result}`);
    } catch (error) {
      console.error('Error sharing referral code:', error);
    }
  };

  const shareToFacebook = async () => {
    const getLink = await generateLink();
    const message = `Join our app using my referral code: ${referralCode}`;
    try {
      const options = {
        title: 'Share Referral Code via whatsapp',
        message: message,
        // url: `whatsapp://send?text=${encodeURIComponent(message + ' ' + getLink)}`, // Format the URL for WhatsApp
        url: getLink,
        failOnCancel: false,
        social: Share.Social.FACEBOOK,
      };
      const result = await Share.shareSingle(options);
      console.log(`Stock Yaari Referral code shared successfully',${result}`);
    } catch (error) {
      console.error('Error sharing referral code:', error);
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
