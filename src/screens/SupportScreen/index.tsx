import React, {FC, useCallback, useEffect} from 'react';
import {View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, FlatList} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import {normalizeFont, ROUTE_NAME, scaleHeight, scaleWidth, styleBase} from '../../Constants/enums';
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
  const {isLoad, israiseTicketSuccess} = SupportTicketData;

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
  // console.log('isTicketData', isTicketData);
  const onPressBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handlePress = useCallback(() => {
    navigation.navigate(ROUTE_NAME.CREATE_TICKET);
    console.log('Floating Button Pressed');
  }, [navigation]);
  const isChecked = false;

  const RenderDataList = React.memo(({item}) => {
    // console.log('item', item);
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(ROUTE_NAME.CHAT_BOX, {
            ticketId: item?.id,
          })
        }>
        <View style={styles.listContainer}>
          <View style={[styleBase.inrowspaceBetween, {width: '100%'}]}>
            <Text style={styles.TxtTitle}>{item?.title}</Text>
            <Text style={styles.txtDate}>{formatDate(item?.created_at)}</Text>
          </View>
          <Text style={styles.Description}>{item?.description}</Text>
          <View style={styles.view_currentStatue}>
            <Text style={styles.txtCurrentStatue}>{item?.status}</Text>
          </View>
          <Text  style={{color:'#000'}}>{item?.id}</Text>
          <Text style={{color:'#000'}}>{item?.ticket_id}</Text>
        </View>
      </TouchableOpacity>
    );
  });
  return (
    <MainContainer bgColor="#FFF">
      <TitleWithBackBtnHeader centerTitle="Customer Care" onPressBackArrow={onPressBack} />
      <View style={{flex: 1, backgroundColor: '#fff'}}>
        <ScrollView style={{paddingHorizontal: 30}}>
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
    </MainContainer>
  );
};

export default React.memo(SupportScreen);
