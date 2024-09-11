import React, {useEffect} from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {COLORS, scaleHeight, scaleWidth, styleBase} from '../../Constants/enums';

import {useIsFocused} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MainContainer from '../../Components/MainContainer';
import {OpenTrade, OpenTradeRedAlert} from '../../apis/Onboarding/HomeScreenApi/HomeScreenSlice';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../Navigation/NavigationService';
import {FlatList} from 'react-native-gesture-handler';
import TabBarComponent from './TabBarComponent';
import GreenSignalTrade from './GreenSignalTrade';
import RedAlertTrade from './RedAlertTrade';

const OpenTradeScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [activeTab, setActiveTab] = React.useState('GREEN_SIGNAL');

  const getOpenTradeLData = async () => {
    await dispatch(OpenTrade());
    dispatch(OpenTradeRedAlert());
  };
  React.useEffect(() => {
    if (isFocused) {
      getOpenTradeLData();
    }
  }, [isFocused]);

  return (
    <MainContainer bgColor="#FFF">
      <TitleWithBackBtnHeader
        centerTitle="Open Trades Till Yesterday"
        onPressBackArrow={() => goBack()}
      />
      <TabBarComponent activeTab={activeTab} setActiveTab={setActiveTab} />
      <View style={styles.content}>
        {activeTab === 'GREEN_SIGNAL' ? <GreenSignalTrade /> : <RedAlertTrade />}
      </View>
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});
export default OpenTradeScreen;
