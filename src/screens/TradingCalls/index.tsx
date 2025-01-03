import React, {useEffect} from 'react';
import {StyleSheet, View, Text, SafeAreaView, ScrollView} from 'react-native';
import {Image, Pressable, TouchableOpacity} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import MainContainer from '../../Components/MainContainer';
import {COLORS, HEADER_TITLE, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import TitleWithBackBtnHeader from '../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../Navigation/NavigationService';
import TradingCallsTabBar from './TradingCallsTabBar';
import styles from './styles';
import FONTS from '../../Constants/enums/Fonts';
import OpenTradesCalls from './OpenTradesCalls';
import CloseTradesCalls from './CloseTradesCalls';
import {
  TradingCallsCloseCash,
  TradingCallsCloseFutures,
  TradingCallsOpenCash,
  TradingCallsOpenFutures,
} from '../../apis/Onboarding/AdvisoryTradeApi/AdvisoryTradeSlice';
import {useDispatch} from 'react-redux';

const TradingCallsScreen: React.FC = () => {
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = React.useState('OPEN_TRADE');
  const [activeCash, setActiveCash] = React.useState('CASH');
  const onPressBack = () => {
    goBack();
  };

  useEffect(() => {
    dispatch(TradingCallsOpenCash());
    dispatch(TradingCallsOpenFutures());
    dispatch(TradingCallsCloseCash());
    dispatch(TradingCallsCloseFutures());
  }, []);
  return (
    <MainContainer bgColor={COLORS.PrimaryBackGround}>
      <TitleWithBackBtnHeader
        centerTitle={HEADER_TITLE.TRADING_CALLS}
        onPressBackArrow={onPressBack}
      />
      <TradingCallsTabBar activeTab={activeTab} setActiveTab={setActiveTab} />
      <View style={styles.content}>
        <View style={styles.container}>
          <TouchableOpacity
            style={[
              styles.innerContainer,
              activeCash === 'CASH' ? styles.activeBackground : styles.inActiveBackground,
            ]}
            onPress={() => setActiveCash('CASH')}>
            <Text
              style={[
                styles.txtTitle,
                activeCash === 'CASH' ? styles.activeTxt : styles.inactiveTxt,
              ]}
              allowFontScaling={false}>
              Cash
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.innerContainer,
              activeCash === 'FUTURES' ? styles.activeBackground : styles.inActiveBackground,
            ]}
            onPress={() => setActiveCash('FUTURES')}>
            <Text
              style={[
                styles.txtTitle,
                activeCash === 'FUTURES' ? styles.activeTxt : styles.inactiveTxt,
              ]}
              allowFontScaling={false}>
              Futures
            </Text>
          </TouchableOpacity>
        </View>
        {activeTab === 'OPEN_TRADE' ? (
          <OpenTradesCalls activeOption={activeCash} />
        ) : (
          <CloseTradesCalls activeOption={activeCash} />
        )}
      </View>
    </MainContainer>
  );
};

export default TradingCallsScreen;
