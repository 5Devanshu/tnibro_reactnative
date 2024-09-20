import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import MainContainer from '../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../Navigation/NavigationService';
import TabBarCompo from './TabBarCompo';
import OpenTradeAdvisory from './OpenTradeAdvisory';
import {
  AdvisoryCloseTrade,
  AdvisoryOpenTrade,
} from '../../apis/Onboarding/AdvisoryTradeApi/AdvisoryTradeSlice';
import CloseTradesAdvisory from './CloseTradesAdvisory';

const AdvisoryScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [activeTab, setActiveTab] = React.useState('OPEN_TRADE');

  const getOpenTradeLData = () => {
    dispatch(AdvisoryOpenTrade({status: 'm'}));
    dispatch(AdvisoryCloseTrade({status: 'm'}));
  };

  React.useEffect(() => {
    if (isFocused) {
      getOpenTradeLData();
    }
  }, [isFocused]);

  return (
    <MainContainer bgColor="#FFF">
      <TitleWithBackBtnHeader
        centerTitle="Trades / Investment"
        onPressBackArrow={() => goBack()}
      />
      <TabBarCompo activeTab={activeTab} setActiveTab={setActiveTab} />

      <View style={styles.content}>
        {activeTab === 'OPEN_TRADE' ? <OpenTradeAdvisory /> : <CloseTradesAdvisory />}
      </View>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});

export default AdvisoryScreen;
