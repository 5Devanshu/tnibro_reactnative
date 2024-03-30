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
  Linking,
} from 'react-native';
import styles from './style';
import IMAGES from '../../Constants/enums/ImagesEnum';
import Share from 'react-native-share';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dynamicLinks, {FirebaseDynamicLinksTypes} from '@react-native-firebase/dynamic-links';
import {useDispatch, useSelector} from 'react-redux';
import {referalDetail} from '../../apis/Onboarding/verifyEmailOtpSlice';
import {useIsFocused} from '@react-navigation/native';
import MainComponent from '../../Components/MainContainer';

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
    } catch (error) {
      console.log('generateLink_Error', error);
    }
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
      console.log('Opened Facebook for sharing');
    } catch (error) {
      console.error('Error opening Facebook for sharing:', error);

      // If the Facebook app is not installed, attempt to open in the browser
      const facebookBrowserUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        getLink,
      )}&quote=${encodeURIComponent(message)}`;
      try {
        await Linking.openURL(facebookBrowserUrl);
        console.log('Opened Facebook in the browser for sharing');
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
      console.log('Opened Twitter for sending a direct message');
    } catch (error) {
      // console.error('Error opening Twitter for sending a direct message:', error);
      // If the Twitter app is not installed, attempt to open in the browser
      const twitterBrowserUrl = `https://twitter.com/messages/compose?text=${encodeURIComponent(
        message + ' ' + getLink,
      )}`;
      try {
        await Linking.openURL(twitterBrowserUrl);
        console.log('Opened Twitter in the browser for sending a direct message');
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
      //   console.log('Opened Twitter for posting a tweet');
      // } catch (error) {
      //   console.error('Error opening Twitter for posting a tweet:', error);

      //   // If the Twitter app is not installed, attempt to open in the browser
      //   const twitterBrowserUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message + ' ' + getLink)}`;
      //   try {
      //     await Linking.openURL(twitterBrowserUrl);
      //     console.log('Opened Twitter in the browser for posting a tweet');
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
      console.log('Opened LinkedIn for sharing content');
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
      console.log('Opened Instagram for sharing a message');
    } catch (error) {
      console.error('Error opening Instagram for sharing a message:', error);
      // If the Instagram app is not installed, attempt to open in the browser
      const instagramBrowserUrl = `https://www.instagram.com/direct/inbox/?text=${encodeURIComponent(
        message + ' ' + getLink,
      )}`;
      try {
        await Linking.openURL(instagramBrowserUrl);
        console.log('Opened Instagram in the browser for sharing a message');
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
          <Text allowFontScaling={false} style={styles.textquestion}>
            {item.question}
          </Text>
          <Image source={item.expanded ? IMAGES.ArrowUP : IMAGES.ArrowDown} />
        </View>
      </TouchableOpacity>
      {item.expanded && (
        <Text allowFontScaling={false} style={styles.textanswer}>
          {item.answer}
        </Text>
      )}
    </View>
  );
  return (
    <MainComponent>
      <ImageBackground source={IMAGES.watcListBackground}>
        {/* <SafeAreaView style={styles.flex}> */}
        <ScrollView>
          <View style={styles.container}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              hitSlop={styles.hitSlop}
              style={styles.backIconstyle}>
              <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
            </TouchableOpacity>
            <Text allowFontScaling={false} style={styles.header}>
              Refer your friends
            </Text>
            <Image source={IMAGES.Referaimage} style={styles.referalImage} resizeMode="contain" />
            <View style={styles.viewContainer}>
              <Text allowFontScaling={false} style={styles.TextRewaed}>
                Your friend gets 100 timespoint on sing up and you get 100 timespoints too
                everytime!
              </Text>
              {/* your referal code CPTY490LMJGN */}
              <TouchableOpacity style={styles.codeContainer} onPress={shareReferralCode}>
                {/* <View>
                  <Text style={styles.referalCode}>{referralCode}</Text>
                <Text style={styles.text_referalCode}>Invite a friend and you each get benefit</Text>

                </View> */}
                {/* <TouchableOpacity
                  style={styles.TouchableShareCode}
                  activeOpacity={1}
                  onPress={copyToClipboard}>
                  <Text style={styles.textShare}>SHARE</Text>
                  <Text style={styles.textCode}>CODE</Text>
                </TouchableOpacity> */}
                <Text allowFontScaling={false} style={styles.referalCode}>
                  SHARE
                </Text>
                <Text allowFontScaling={false} style={styles.text_referalCode}>
                  Invite a friend and you each get benefit
                </Text>
              </TouchableOpacity>
              {/* Shareyour refera code */}
              <TouchableOpacity onPress={shareReferralCode}>
                <Text allowFontScaling={false} style={styles.textShareyoucode}>
                  Share your referral code
                </Text>
              </TouchableOpacity>
              {/* Social media */}
              <View style={styles.socialmediaContainer}>
                <TouchableOpacity //telegram
                  style={styles.telegramContainer} //telegram
                  onPress={shareToFacebook}>
                  <Image source={IMAGES.facebook} style={styles.socialmediaIcon} />
                </TouchableOpacity>
                <TouchableOpacity //twitter
                  onPress={shareToTwitter}
                  style={[styles.telegramContainer]}>
                  <Image source={IMAGES.twitter} style={styles.socialmediaIcon} />
                </TouchableOpacity>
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
            </View>
            <View
              style={{
                borderWidth: 1,
                borderColor: '#DBDBDB',
                marginTop: 54,
                marginHorizontal: 10,
                backgroundColor: '#FFF',
                borderRadius: 12.797,
                shadowColor: 'rgba(0, 0, 0, 0.25)',
                shadowOpacity: 1,
                shadowRadius: 3,
                shadowOffset: {
                  height: 2,
                  width: 2,
                },
                elevation: 3, // Add elevation here
                marginBottom: 50,
              }}>
              <View style={{flexDirection: 'row'}}>
                <View style={{marginTop: 29, marginLeft: 15}}>
                  <Text style={{color: '#8F8F8F', fontSize: 12.18, fontWeight: '600'}}>
                    Total referal count
                  </Text>
                  <Text
                    style={{color: '#5E5E5E', fontSize: 44.96, fontWeight: '900', marginTop: 15}}>
                    {isreferalDetailSuccess?.response}
                  </Text>
                </View>
                <View style={{position: 'relative', marginTop: 10}}>
                  <Image
                    source={IMAGES.refercountimg}
                    style={{height: 160, width: 230, top: 0, right: 60}}
                  />
                </View>
              </View>
            </View>
          </View>
          {/* <View style={styles.bottomContainer}>
            <View style={styles.bottomcontent}>
              <FlatList
                data={faqs}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderFAQItem}
              />
            </View>
          </View> */}
        </ScrollView>
        {/* </SafeAreaView> */}
      </ImageBackground>
    </MainComponent>
  );
};
export default ReferScreen;
