import React, {useEffect} from 'react';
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
import {alertTriggeredList} from '../../../apis/Onboarding/totalAlertSlice';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import MainContainer from '../../../Components/MainContainer';
import TitleWithBackBtnHeader from '../../../Components/BackButton/TitleWithBackBtnHeader';
import {goBack} from '../../../Navigation/NavigationService';

const StarTriggeredAlertScreen: React.FC = () => {
  const [triggeredAlert, setTriggeredAlert] = React.useState([]); // set star stocks triger

  const totalalertData = useSelector((state: any) => state.totalalert);
  const {isTriggeredAlertLoad, isTriggeredAlertSuccess, isTriggeredAlertFail} = totalalertData; // get star stock

  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  useEffect(() => {
    dispatch(alertTriggeredList());
  }, []);

  useEffect(() => {
    if (isTriggeredAlertSuccess) {
      setTriggeredAlert(isTriggeredAlertSuccess?.response);
    }
  }, [isTriggeredAlertSuccess]);

  const RenderCard = ({item}) => {
    return (
      <View style={styles.container}>
        <View style={styleBase.inRow}>
          <View
            style={{
              height: scaleWidth(8),
              width: scaleWidth(8),
              borderRadius: scaleWidth(8),
              backgroundColor: '#ADADAD',
            }}
          />
          <Text style={styles.symbolValue} allowFontScaling={false}>
            {item?.symbol}
          </Text>
          <Image source={IMAGES.STAR_ICON} style={styleBase.starStyle} />
        </View>
        <View style={{marginLeft: scaleWidth(15)}}>
          <Text style={styles.alertType} allowFontScaling={false}>
            ALERT TYPE : <Text style={styles.alertTriggeron}>{item?.alert_type}</Text>
          </Text>
          <Text style={styles.alertTriggeron} allowFontScaling={false}>
            ALERT TRIGGERED ON : {item?.alert_time}
          </Text>
        </View>
      </View>
    );
  };
  const ListHeader = () => {
    return (
      <View>
        <Text
          style={{
            color: '#2C362C',
            fontFamily: FONTS.RobotoRegular,
            marginBottom: 16,
            fontSize: normalizeFont(15),
          }}
          allowFontScaling={false}>
          {/* {CONSTANT_TEXT.TOTAL_TRIGGER_ALERTS} : {isTriggeredAlertSuccess?.count} */}
          {'Total Star Stocks Triggered Alerts'} : {isTriggeredAlertSuccess?.count}
        </Text>
      </View>
    );
  };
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
        centerTitle={HEADER_TITLE.STAR_STOCK}
        onPressBackArrow={() => goBack()}
      />
      {isTriggeredAlertLoad ? (
        <View style={styleBase.emptyContainer}>
          <ActivityIndicator color={COLORS.LOADER_COLOR} size={'large'} />
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            marginHorizontal: 30,
          }}>
          <FlatList
            data={triggeredAlert}
            renderItem={({item}) => <RenderCard item={item} />}
            ListHeaderComponent={() => <ListHeader />}
            ListEmptyComponent={<EmptyList />}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
    </MainContainer>
  );
};

export default React.memo(StarTriggeredAlertScreen);

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8FFEF',
    paddingVertical: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#ADADAD',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  symbolValue: {
    fontSize: normalizeFont(18),
    color: '#2C362C',
    fontFamily: FONTS.RobotoBold,
    marginLeft: 10,
  },
  alertType: {
    color: '#2C362C',
    fontSize: normalizeFont(12),
    marginBottom: 3,
    fontFamily: FONTS.RobotoBold,
  },
  alertTriggeron: {
    color: '#2C362C',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoRegular,
    letterSpacing: 0.8,
  },
  alertContainer: {
    borderWidth: 1,
    borderColor: '#B8B8B8',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 5,
    marginRight: 5,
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
    marginTop: 2,
  },
});
