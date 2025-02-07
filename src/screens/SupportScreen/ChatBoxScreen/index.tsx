import React, {FC} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  FlatList,
  TextInput,
  Platform,
} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import {normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../../Constants/enums';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import {resetRefund} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import FONTS from '../../../Constants/enums/Fonts';
import {getTicketComment, postTicketComment} from '../../../apis/Onboarding/News_ipo/News_ipoSlice';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

interface SubscriptionScreenProps {
  navigation: any;
  route: any;
}
const ChatBoxScreen: FC<SubscriptionScreenProps> = ({navigation, route}) => {
  const {ticketId} = route.params;

  const [inputText, setInputText] = React.useState('');
  const [isCommentData, setIsCommentData] = React.useState([]);

  const news_ipoData = useSelector((state: any) => state.news_ipoSlice);
  const {isLoadingcomment, isticketCommentSuccess, ispostTicketSuccess} = news_ipoData;

  const dispatch = useDispatch();

  const getTicketCommentDataApi = () => {
    /// dispatch function
    dispatch(
      getTicketComment({
        id: ticketId,
      }),
    );
  };
  React.useEffect(() => {
    //// api hit
    getTicketCommentDataApi();
  }, []);

  React.useEffect(() => {
    if (isticketCommentSuccess) {
      setIsCommentData(isticketCommentSuccess?.response?.[0]?.comments || []);
    }
  }, [isticketCommentSuccess]);

  React.useEffect(() => {
    if (ispostTicketSuccess) {
      getTicketCommentDataApi();
    }
  }, [ispostTicketSuccess]);

  const sendMessage = sender => {
    if (inputText.trim()) {
      dispatch(postTicketComment({id: ticketId, comments: inputText}));
      setInputText('');
    }
  };
  const RenderMessage = React.memo(({item}) => {
    const isUser = item.commenter_type === 'Premium';
    const isAdmin = item.commenter_type === 'Admin';
    return (
      <View style={[styles.messageContainer, isAdmin ? styles.adminMessage : styles.userMessage]}>
        <Text
          style={[styles.messageText, isAdmin ? styles.txtadmin : styles.txtMessage]}
          allowFontScaling={false}>
          {item?.comments}
        </Text>
      </View>
    );
  });

  const onPressBack = () => {
    navigation.goBack();
  };
  return (
    <MainContainer bgColor="#FFF">
      <TitleWithBackBtnHeader centerTitle="Customer Care" onPressBackArrow={onPressBack} />
      {/* <KeyboardAvoidingView
        // behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}> */}
      <KeyboardAwareScrollView
        contentContainerStyle={{flex: 1}}
        extraHeight={100}
        enableOnAndroid={true}
        keyboardShouldPersistTaps="handled">
        <FlatList
          data={isCommentData}
          renderItem={({item, index}) => <RenderMessage item={item} index={index} />}
          keyExtractor={item => item.id.toString()}
          style={styles.messageList}
          contentContainerStyle={{marginBottom: 20, paddingBottom: 40}}
          showsVerticalScrollIndicator={false}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type a message"
          />
          <TouchableOpacity style={styles.sendButton} onPress={() => sendMessage('user')}>
            <Text style={styles.sendButtonText} allowFontScaling={false}>
              Send
            </Text>
          </TouchableOpacity>
        </View>
        {/* </KeyboardAvoidingView> */}
      </KeyboardAwareScrollView>
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  messageList: {
    flex: 1,
    padding: 10,
  },
  messageContainer: {
    marginVertical: scaleHeight(5),
    padding: 10,
    borderRadius: scaleWidth(10),
    maxWidth: '90%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#20A25C',
  },
  adminMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEE',
  },
  messageText: {
    color: '#fff',
  },
  txtMessage: {
    color: '#fff',
  },
  txtadmin: {
    color: '#656565',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    height: scaleHeight(40),
    borderColor: '#ccc',
    borderWidth: scaleWidth(1),
    borderRadius: scaleWidth(20),
    paddingHorizontal: scaleWidth(10),
  },
  sendButton: {
    marginLeft: scaleWidth(10),
    backgroundColor: '#4bd874',
    borderRadius: scaleWidth(20),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(15),
  },
  sendButtonText: {
    color: '#fff',
    fontSize: normalizeFont(16),
  },
});
export default React.memo(ChatBoxScreen);
