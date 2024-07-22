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

interface SubscriptionScreenProps {
  navigation: any;
  route: any;
}
const ChatBoxScreen: FC<SubscriptionScreenProps> = ({navigation, route}) => {
  const {ticketId} = route.params;

  // const [messages, setMessages] = React.useState([]);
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
      console.log(' api refresh');
      getTicketCommentDataApi();
    }
  }, [ispostTicketSuccess]);

  const sendMessage = sender => {
    if (inputText.trim()) {
      // const newMessage = {
      //   id: Math.random().toString(),
      //   text: inputText,
      //   sender: sender,
      // };
      // setMessages(prevMessages => [...prevMessages, newMessage]);
      dispatch(postTicketComment({id: ticketId, comments: inputText}));
      setInputText('');
    }
  };
  const RenderMessage = React.memo(({item}) => {
    const isUser = item.commenter_type === 'Refund';
    const isAdmin = item.commenter_type === 'Admin';
    // const isUser = item?.sender === 'user';
    return (
      <View style={[styles.messageContainer, isUser ? styles.userMessage : styles.adminMessage]}>
        <Text style={[styles.messageText, isUser ? styles.txtMessage : styles.txtadmin]}>
          {item?.comments}
        </Text>
      </View>
    );
  });

  const onPressBack = () => {
    navigation.goBack();
  };
  // const OnpressSendMsg = () => {
  //   sendMessage('user');
  //   dispatch(
  //     postTicketComment({
  //       id: ticketId,
  //       comments: inputText,
  //     }),
  //   );
  // };
  return (
    <MainContainer bgColor="#FFF">
      <TitleWithBackBtnHeader centerTitle="Customer Care" onPressBackArrow={onPressBack} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}>
        <FlatList
          data={isCommentData}
          // renderItem={renderMessage}
          renderItem={({item, index}) => <RenderMessage item={item} index={index} />}
          keyExtractor={item => item.id.toString()}
          style={styles.messageList}
          contentContainerStyle={{marginBottom:20,paddingBottom:40}}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type a message"
            
          />
          <TouchableOpacity style={styles.sendButton} onPress={() => sendMessage('user')}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* <View style={{flex: 1}}>
        <Text>ChatBoxScreen</Text>
      </View> */}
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
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#20A25C',
    // backgroundColor:'red'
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
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#4bd874',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
export default React.memo(ChatBoxScreen);
