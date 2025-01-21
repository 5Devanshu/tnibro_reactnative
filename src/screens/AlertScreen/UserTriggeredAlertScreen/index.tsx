import React, {useCallback, useEffect} from 'react';
import {View, Text, Image, StyleSheet, FlatList, ActivityIndicator} from 'react-native';
import {
  COLORS,
  CONSTANT_TEXT,
  HEADER_TITLE,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  styleBase,
} from '../../../Constants/enums';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import FONTS from '../../../Constants/enums/Fonts';
import {useralertTriggeredList} from '../../../apis/Onboarding/totalAlertSlice';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import MainContainer from '../../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../../Navigation/NavigationService';

const UserTriggeredAlertScreen: React.FC = () => {
  const [userAlerts, setUserAlert] = React.useState<any[]>([]);
  const totalalertData = useSelector((state: any) => state.totalalert);

  const {isUserTriggeredAlertLoad, isUSerTriggeredAlertSuccess} = totalalertData;

  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      dispatch(useralertTriggeredList());
    }
  }, [isFocused, dispatch]);

  useEffect(() => {
    if (isUSerTriggeredAlertSuccess) {
      setUserAlert(isUSerTriggeredAlertSuccess?.response || []);
    }
  }, [isUSerTriggeredAlertSuccess]);

  const ListHeaderUserAlert = useCallback(
    () => (
      <Text style={styles.headerText} allowFontScaling={false}>
        {CONSTANT_TEXT.TOTAL_TRIGGER_ALERTS} : {isUSerTriggeredAlertSuccess?.total_length}
      </Text>
    ),
    [isUSerTriggeredAlertSuccess],
  );

  const RenderTriggerStock = React.memo(({item}: {item: any}) => (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.icon} />
        <Text style={styles.symbolValue} allowFontScaling={false}>
          {item?.symbol_id?.name}
        </Text>
        <Image source={IMAGES.STAR_ICON} style={styles.starIcon} />
      </View>
      <View style={styles.alertDetails}>
        <View style={styles.alertContainer}>
          <Text style={styles.Alerttitle} allowFontScaling={false}>
            Alert Price
          </Text>
          <Text style={styles.alertvalue} allowFontScaling={false}>
            {item?.price}
          </Text>
        </View>
        <View style={styles.alertContainer}>
          <Text style={styles.Alerttitle} allowFontScaling={false}>
            Alert Type
          </Text>
          <Text style={styles.alertvalue} allowFontScaling={false}>
            {item?.alert_type}
          </Text>
        </View>
      </View>
      <View style={styles.alertTimes}>
        <Text style={styles.alertTriggeron} allowFontScaling={false}>
          ALERT GIVEN ON : {item?.set_alert_time}
        </Text>
        <Text style={styles.alertTriggeron} allowFontScaling={false}>
          ALERT TRIGGERED ON : {item?.triggered_alert_time}
        </Text>
      </View>
    </View>
  ));
  const EmptyList = () => {
    return (
      <View
        style={[
          styleBase.emptyContainer,
          {
            flex: 1,
            marginTop: 300,
          },
        ]}>
        <Text
          style={{
            color: '#2C362C',
            fontFamily: FONTS.RobotoRegular,
            fontSize: normalizeFont(20),
          }}>
          No Alerts Triggered
        </Text>
      </View>
    );
  };
  return (
    <MainContainer bgColor="#fff">
      <TitleWithBackBtnHeader
        centerTitle={HEADER_TITLE.YOUR_STOCK_ALERT}
        onPressBackArrow={() => goBack()}
      />
      {isUserTriggeredAlertLoad ? (
        <View style={styleBase.emptyContainer}>
          <ActivityIndicator color={COLORS.LOADER_COLOR} size={'large'} />
        </View>
      ) : (
        <View style={styles.screenContainer}>
          <FlatList
            data={userAlerts}
            renderItem={({item}) => <RenderTriggerStock item={item} />}
            ListHeaderComponent={<ListHeaderUserAlert />}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<EmptyList />}
          />
        </View>
      )}
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    marginHorizontal: scaleWidth(30),
  },
  headerText: {
    color: '#2C362C',
    fontFamily: FONTS.RobotoRegular,
    marginBottom: scaleHeight(16),
    fontSize: normalizeFont(15),
  },
  container: {
    backgroundColor: '#F8FFEF',
    paddingVertical: scaleHeight(15),
    borderLeftWidth: scaleWidth(4),
    borderLeftColor: '#ADADAD',
    paddingHorizontal: scaleWidth(20),
    marginBottom: scaleHeight(16),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    height: scaleWidth(8),
    width: scaleWidth(8),
    borderRadius: scaleWidth(8),
    backgroundColor: '#ADADAD',
  },
  symbolValue: {
    fontSize: normalizeFont(18),
    color: '#2C362C',
    fontFamily: FONTS.RobotoBold,
    marginLeft: scaleWidth(10),
  },
  starIcon: styleBase.starStyle,
  alertDetails: {
    flexDirection: 'row',
    marginTop: scaleHeight(6),
    marginLeft: scaleWidth(17),
    marginBottom: scaleHeight(12),
  },
  alertContainer: {
    borderWidth: scaleWidth(1),
    borderColor: '#B8B8B8',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(4),
    borderRadius: scaleWidth(5),
    marginRight: scaleWidth(5),
  },
  Alerttitle: {
    color: '#2C362C',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoMedium,
  },
  alertvalue: {
    color: '#4E4E4E',
    fontSize: normalizeFont(11),
    fontFamily: FONTS.RobotoRegular,
    marginTop: scaleHeight(2),
  },
  alertTimes: {
    marginLeft: scaleWidth(17),
  },
  alertTriggeron: {
    color: '#2C362C',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoRegular,
    letterSpacing: 0.8,
  },
});
export default React.memo(UserTriggeredAlertScreen);
