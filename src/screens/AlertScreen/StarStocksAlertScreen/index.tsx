import React, {useCallback, useEffect, useMemo} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Switch,
  StyleSheet,
  Platform,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import {
  COLORS,
  CONSTANT_TEXT,
  ERROR_MESSAGES,
  normalizeFont,
  ROUTE_NAME,
  scaleHeight,
  scaleWidth,
  styleBase,
  TAB_BAR_NAME,
} from '../../../Constants/enums';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import FONTS from '../../../Constants/enums/Fonts';
import {premiumStockAlert, StockAlertToggle} from '../../../apis/Onboarding/totalAlertSlice';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {navigation} from '../../../Navigation/NavigationService';
import GradientButton from '../../../Components/Button/GradientButton';

const StarStocksAlertScreen: React.FC = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const totalalertData = useSelector((state: any) => state.totalalert);
  const {
    isStartAlertSuccess,
    isStartAlertLoading,
    isStartAlertFail,
    isStockAlertToggleSuccess,
    isStockAlertToggleFail,
  } = totalalertData;

  const [starstockData, setStarStockData] = React.useState([]);

  const [autoClose, setAutoClose] = React.useState(
    isStartAlertSuccess && isStartAlertSuccess?.response?.status,
  );

  useEffect(() => {
    dispatch(premiumStockAlert());
  }, []);

  useEffect(() => {
    if (isStockAlertToggleSuccess) {
      try {
        dispatch(premiumStockAlert());
        setStarStockData(isStartAlertSuccess?.response?.stocks);
      } catch (error) {
        //
      }
    }
  }, [isStockAlertToggleSuccess]);

  useEffect(() => {
    if (isStartAlertSuccess?.response) {
      setAutoClose(isStartAlertSuccess?.response?.status);
      setStarStockData(isStartAlertSuccess?.response?.stocks);
    }
  }, [isStartAlertSuccess]);

  const setAutoCloseEnable = useCallback(
    set => {
      console.log('set', set);
      setAutoClose(set);
      dispatch(StockAlertToggle({status: set}));
    },
    [dispatch],
  );
  useEffect(() => {
    if (isStockAlertToggleFail?.response === 'You are not Premium User') {
      setTimeout(() => {
        setAutoClose(false);
      }, 1000);
    }
  }, [isStockAlertToggleFail]);

  const RenderCard = useCallback(({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigation('SearchDetailScreen', {
            symbol: item?.name,
            segment: item?.segment,
          });
        }}>
        <View style={styles.container}>
          <View style={[styleBase.inRow, {}]}>
            <View
              style={{
                height: scaleWidth(8),
                width: scaleWidth(8),
                borderRadius: scaleWidth(8),
                backgroundColor: '#23A047',
              }}
            />
            <Text style={styles.symbolText} allowFontScaling={false}>
              {item?.name}
            </Text>
            <Image source={IMAGES.STAR_ICON} style={styles.starStyle} />
          </View>
        </View>
      </TouchableOpacity>
    );
  }, []);
  const Header = useMemo(() => {
    return (
      <View style={[styleBase.inrowspaceBetween, {marginTop: scaleHeight(20)}]}>
        <TouchableOpacity onPress={() => navigation(ROUTE_NAME.STAR_ALERT_TRIGGER_SCREEN)}>
          <View style={styles.triggeredStocksButton}>
            <Text style={styles.triggeredStocksText} allowFontScaling={false}>
              {CONSTANT_TEXT.TRIGGERED_ALERTS}
            </Text>
          </View>
        </TouchableOpacity>
        <View style={{}}>
          <Text style={styles.headerText} allowFontScaling={false}>
            Alerts On-Off
          </Text>
          <Switch
            style={styles.switch}
            thumbColor={autoClose ? COLORS.white : COLORS.white}
            trackColor={{true: COLORS.PrimaryGreen, false: '#bbbbbb'}}
            ios_backgroundColor={COLORS.white}
            onValueChange={set => setAutoCloseEnable(set)}
            value={autoClose}
          />
        </View>
      </View>
    );
  }, [autoClose, setAutoCloseEnable]);
  const EmptyTxt = useMemo(() => {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle} allowFontScaling={false}>
          Set Alerts On Star Stock ?
        </Text>
        <Text style={styles.emptyDescription} allowFontScaling={false}>
          {CONSTANT_TEXT.SET_GREEN_SIGNAL}
        </Text>
        <Text style={styles.emptyNote} allowFontScaling={false}>
          *Star Rated Stocks - These Are All{'\n'} Nifty 50, PSU, Ratna.
        </Text>
      </View>
    );
  }, []);

  return (
    <View style={styles.mainContainer}>
      {isStartAlertLoading ? (
        <View style={styles.emptyContainer}>
          <ActivityIndicator color={'#197C5D'} size={'large'} />
        </View>
      ) : (
        <View style={styles.innerContainer}>
          {Header}
          {isStartAlertSuccess?.response?.status === false ? (
            EmptyTxt
          ) : isStockAlertToggleFail || isStartAlertFail ? (
            <View style={styles.emptyContainer}>
              {/* <Text style={styles.emptyTitle}>{isStockAlertToggleFail?.response}</Text> */}
              <Text style={styles.emptyTitle} allowFontScaling={false}>
                {isStartAlertFail?.response}
              </Text>
              <Text style={styles.emptyDescription} allowFontScaling={false}>
                {CONSTANT_TEXT.SET_GREEN_SIGNAL}
              </Text>
              <Text style={styles.emptyDescription} allowFontScaling={false}>
                {ERROR_MESSAGES.TO_ACCESS_THIS_FETURE}
              </Text>
              {isStartAlertFail?.response === 'You are not Premium User' && (
                <GradientButton
                  text={`Go To Subscription`}
                  onPress={() => {
                    navigation(TAB_BAR_NAME.SUBSCRIPTION);
                  }}
                />
              )}
            </View>
          ) : (
            <View style={{flex: 1}}>
              <FlatList
                data={starstockData}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={RenderCard}
              />
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default React.memo(StarStocksAlertScreen);
const styles = StyleSheet.create({
  switch: {
    transform:
      Platform.OS === 'ios' ? [{scaleX: 0.7}, {scaleY: 0.7}] : [{scaleX: 1.5}, {scaleY: 1.5}],
    marginRight: scaleWidth(20),
    alignSelf: 'center',
  },
  container: {
    backgroundColor: '#F8FFEF',
    paddingVertical: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#23A047',
    paddingHorizontal: 20,
    marginTop: 13,
  },
  symbolText: {
    fontSize: 18,
    fontFamily: FONTS.RobotoBold,
    color: '#181818',
    marginLeft: 10,
  },
  symbolValue: {
    fontSize: 14,
    color: '#4E4E4E',
    fontFamily: FONTS.RobotoRegular,
    marginLeft: 18,
  },
  starStyle: {
    height: scaleHeight(18),
    width: scaleWidth(18),
    marginLeft: scaleWidth(5),
  },
  headerText: {
    color: '#303030',
    fontSize: normalizeFont(15),
    fontFamily: FONTS.RobotoLight,
  },
  triggeredStocksButton: {
    backgroundColor: '#197C5D',
    padding: 10,
    borderRadius: 4,
  },
  triggeredStocksText: {
    fontSize: normalizeFont(12),
    color: '#fff',
    fontFamily: FONTS.RobotoBold,
    letterSpacing: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: '#2C362C',
    fontSize: normalizeFont(24),
    fontFamily: FONTS.RobotoRegular,
  },
  emptyDescription: {
    color: '#777',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoRegular,
    textAlign: 'center',
    marginTop: scaleHeight(12),
  },
  emptyNote: {
    color: '#2C362C',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoBold,
    textAlign: 'center',
    marginTop: scaleHeight(12),
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  innerContainer: {
    flex: 1,
    marginHorizontal: 25,
  },
});
