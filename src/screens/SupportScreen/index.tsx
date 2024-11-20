import React, {FC, useCallback} from 'react';
import {View, Text, ScrollView, TouchableOpacity, FlatList, ActivityIndicator} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import {COLORS, HEADER_TITLE, ROUTE_NAME, scaleWidth, styleBase} from '../../Constants/enums';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';
import {useDispatch, useSelector} from 'react-redux';
import FloatingButton from './RaiseTicketButton';
import styles from './style';
import {getraise_ticket} from '../../apis/Onboarding/News_ipo/News_ipoSlice';
import {formatDate} from '../Dashboard/TableComponent/utils';
import {useIsFocused} from '@react-navigation/native';

interface SubscriptionScreenProps {
  navigation: any;
}
const SupportScreen: FC<SubscriptionScreenProps> = ({navigation}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [isTicketData, setTicketData] = React.useState([]);

  const SupportTicketData = useSelector((state: any) => state.news_ipoSlice);
  const {isLoad, israiseTicketSuccess, isticketLength} = SupportTicketData;

  const getRaiseTicketDataApi = useCallback(() => {
    dispatch(getraise_ticket());
  }, [dispatch]);

  React.useEffect(() => {
    if (isFocused) {
      getRaiseTicketDataApi();
    }
  }, [isFocused]);

  React.useEffect(() => {
    if (israiseTicketSuccess) {
      setTicketData(israiseTicketSuccess?.response);
    }
  }, [israiseTicketSuccess]);

  const onPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handlePress = useCallback(() => {
    navigation.navigate(ROUTE_NAME.CREATE_TICKET);
  }, [navigation]);

  const isChecked = isticketLength > 0 ? true : false;

  const RenderDataList = React.memo(({item}) => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(ROUTE_NAME.CHAT_BOX, {
            ticketId: item?.id,
          })
        }>
        <View style={styles.listContainer}>
          <Text style={styles.TxtTitle} allowFontScaling={false}>
            {item?.ticket_id}
          </Text>
          <View style={[styleBase.inrowspaceBetween, {width: '100%'}]}>
            <Text style={styles.TxtTitle2} numberOfLines={2} allowFontScaling={false}>
              {item?.title}
            </Text>
            <Text style={styles.txtDate} allowFontScaling={false}>
              {formatDate(item?.created_at)}
            </Text>
          </View>
          <Text style={styles.Description} numberOfLines={4} allowFontScaling={false}>
            {item?.description}
          </Text>
          <View style={styles.view_currentStatue}>
            <Text style={styles.txtCurrentStatue} allowFontScaling={false}>
              {item?.status}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  });
  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader
        centerTitle={HEADER_TITLE.CUSTOMER_CARE}
        onPressBackArrow={onPressBack}
      />
      {isLoad ? (
        <View style={styleBase.emptyContainer}>
          <ActivityIndicator color={COLORS.LOADER_COLOR} size={'large'} />
        </View>
      ) : (
        <View style={{flex: 1, backgroundColor: COLORS.PrimaryBackGround}}>
          <ScrollView
            style={{paddingHorizontal: scaleWidth(30)}}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <FlatList
              data={isTicketData}
              renderItem={({item, index}) => <RenderDataList item={item} index={index} />}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
            />
          </ScrollView>
          <FloatingButton onPress={handlePress} isChecked={isChecked} />
        </View>
      )}
    </MainContainer>
  );
};

export default React.memo(SupportScreen);
