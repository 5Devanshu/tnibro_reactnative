import React, {FC, useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
  LayoutAnimation,
  FlatList,
} from 'react-native';
import styles from './styles';
import MainContainer from '../../../Components/MainContainer';
import {CONSTANT_TEXT, ROUTE_NAME, styleBase} from '../../../Constants/enums';
import {navigation, push} from '../../../Navigation/NavigationService';
import {Loader} from '../../../Components/Loader';
import {
  subscription_plan,
  Topup_plan,
  user_subscription,
  user_topup_plan,
} from '../../../apis/Onboarding/PaymentApi/CreateSubscSlice';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import UpdateProfileModal from '../../../Components/Modal/UpdateProfileModal';
import {getProfileData} from '../../../apis/Onboarding/authenticationSlice';
import UserplanContainer from './UserplanContainer';
import GradientButton from '../../../Components/Button/GradientButton';
import SubscriptionAgreementText from '../../../Components/DisclamerContainer/PrivacyPolicy';

interface UserPlanDetailScreenProps {
  //   navigation: any;
}
const UserPlanDetailScreen: FC<UserPlanDetailScreenProps> = () => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const paymentData = useSelector(state => state.CreateSubscSlice);
  const {topup_plan_length, issubscription_planSuccess, isLoadingsubscription_plan} = paymentData;
  const authenticationData = useSelector((state: any) => state.authentication);
  const {getProfileSuccess} = authenticationData;
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedPlan, setExpandedPlan] = useState(null);
  const [userPlanList, setUserPlanList] = useState([]);

  const GetSubsPlan = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(user_subscription({userid: userid})); // send id in topup
      dispatch(subscription_plan()); //new changes
      dispatch(user_topup_plan({userid: userid}));
      dispatch(
        getProfileData({
          userId: userid,
        }),
      );
    }
  };
  useEffect(() => {
    if (issubscription_planSuccess?.response) {
      setUserPlanList(issubscription_planSuccess?.response?.users_plan);
    }
  }, [issubscription_planSuccess]);

  useEffect(() => {
    if (isFocused) {
      GetSubsPlan();
    }
  }, [isFocused]);
  useEffect(() => {
    const getDATA = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(Topup_plan({userid: userid}));
      }
    };
    getDATA();
  }, []);

  const showUpdateModal = () => {
    let isShow = false;
    if (getProfileSuccess?.email && getProfileSuccess?.username && getProfileSuccess?.phoneno) {
      return (isShow = true);
    }
    return (isShow = false);
  };
  const handleCloseModal = () => {
    push('Profile');
    setModalVisible(false);
  };

  const onPressNext = () => {
    if (!showUpdateModal()) {
      setModalVisible(true);
    } else {
      navigation(ROUTE_NAME.UPGRADE_PLAN_SCREEN);
    }
  };

  const toggleExpand = index => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedPlan(expandedPlan === index ? null : index);
  };

  return (
    <MainContainer bgColor="#fff">
      {isLoadingsubscription_plan ? (
        <Loader />
      ) : (
        <ImageBackground source={IMAGES.SubsBackground} resizeMode="cover" style={{flex: 1}}>
          <View style={{flex: 1}}>
            <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
              {!showUpdateModal() && (
                <UpdateProfileModal visible={modalVisible} onClose={handleCloseModal} />
              )}
              <View style={[styleBase.inrowspaceBetween]}>
                <Text allowFontScaling={false} style={styles.Header_Text}>
                  {CONSTANT_TEXT.YOUR_PLAN_DETAIL}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    navigation(ROUTE_NAME.SUBSCRIPTION_HISTORY);
                  }}>
                  <Image source={IMAGES.HISTORY_ICON} style={styles.historyicon} />
                </TouchableOpacity>
              </View>
              {/* plan container */}
              <FlatList
                contentContainerStyle={styles.flatlistcontainer}
                data={userPlanList && userPlanList}
                renderItem={({item, index}) => (
                  <UserplanContainer
                    key={index}
                    item={item}
                    onToggle={() => toggleExpand(index)}
                    isExpanded={expandedPlan === index}
                  />
                )}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
              />
            </ScrollView>
            <View style={styles.bottomContainer}>
              <View
                style={{
                  flexDirection: topup_plan_length > 0 ? 'row' : 'column',
                  justifyContent: 'space-between',
                }}>
                {topup_plan_length > 0 && (
                  <GradientButton
                    onPress={onPressNext}
                    text="Alerts Topup"
                    style={{paddingVertical: 11, paddingHorizontal: 30}}
                    mainstyle={styles.mainstyle}
                    textStyle={styles.textStyle}
                  />
                )}
                <GradientButton
                  onPress={() => navigation(ROUTE_NAME.SUBSCRIPTION_SCREEN, {isShowBack: true})}
                  text="Upgrade Plan"
                  style={{
                    paddingVertical: 11,
                    paddingHorizontal: 30,
                  }}
                  mainstyle={styles.mainstyle}
                  textStyle={styles.textStyle}
                />
              </View>
              <SubscriptionAgreementText />
            </View>
          </View>
        </ImageBackground>
      )}
    </MainContainer>
  );
};
export default React.memo(UserPlanDetailScreen);
