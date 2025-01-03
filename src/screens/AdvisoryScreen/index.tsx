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
import {COLORS, scaleHeight, scaleWidth} from '../../Constants/enums';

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
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader centerTitle="Trades/Investment" onPressBackArrow={() => goBack()} />
      <View style={styles.container}>
        <TabBarCompo activeTab={activeTab} setActiveTab={setActiveTab} />

        <View style={styles.content}>
          {activeTab === 'OPEN_TRADE' ? <OpenTradeAdvisory /> : <CloseTradesAdvisory />}
        </View>
      </View>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  container: {
    backgroundColor: COLORS.PrimaryWhite,
    flex: 1,
    paddingTop: scaleHeight(14),
    borderTopLeftRadius: scaleWidth(30),
    borderTopRightRadius: scaleWidth(30),
  },
});

export default AdvisoryScreen;
