import React, {useEffect} from 'react';
import {ActivityIndicator, Text, View} from 'react-native';
import {scaleHeight, scaleWidth} from '../../Constants/enums';
import {styles} from './styles';
import moment from 'moment';
import {useIsFocused} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MainContainer from '../../Components/MainContainer';
import NewListingHeader from '../../Components/Headers/NewListingHeader';
import NewListingList from '../../Components/FlatList/NewListingList';
import {getNewListing} from '../../apis/Onboarding/NewListingApi/NewListingSlice';
import {postSearchDetail} from '../../apis/Onboarding/SearchSlice';
import UserGuideModal from '../../Components/Modal/UserGuideModal';
import {getTinymce} from '../../apis/Onboarding/TinymceApi/TinymceSlice';

const NewListingScreen: React.FC = ({navigation}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [listingData, setListingData] = React.useState([]);

  const {isnewListedSuccess, isnewListedError, isLoading} = useSelector(
    (state: any) => state.NewListingSlice,
  );

  const TinymceData = useSelector((state: any) => state.TinymceSlice);
  const {isTinymceSuccess} = TinymceData;
  const [userGuideModalVisible, setuserGuideModalVisible] = React.useState(false);

  const [tinymcedata, setTinymceData] = React.useState([]);
  const [isclick, setIsClick] = React.useState(true);

  const searchDate = new Date();
  const formattedDate = moment(searchDate).format('YYYY-MM-DDTHH:mm:ss');

  const getNewListingData = async () => {
    let userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getNewListing({userid: userid}));
    }
  };
  React.useEffect(() => {
    if (isFocused) {
      getNewListingData();
    }
  }, [isFocused]);
  useEffect(() => {
    if (isnewListedSuccess) {
      setListingData(isnewListedSuccess);
    }
  }, [isnewListedSuccess]);

  const onPressBack = () => {
    navigation.goBack();
  };

  const getTinymceData = async () => {
    dispatch(getTinymce({screen_name: 'new_listing'}));
  };
  React.useEffect(() => {
    if (isFocused) getTinymceData();
  }, [isFocused]);
  useEffect(() => {
    if (isTinymceSuccess) {
      setTinymceData(isTinymceSuccess?.response);
    }
  }, [isTinymceSuccess]);
  useEffect(() => {
    if (isTinymceSuccess && isclick) {
      const timer = setTimeout(() => {
        setuserGuideModalVisible(true);
      }, 5000); // 5000 milliseconds = 5 seconds
      return () => clearTimeout(timer); // Cleanup function to clear the timer
    }
  }, [isTinymceSuccess]);
  const userGuidCloseModal = () => {
    setuserGuideModalVisible(false);
    setIsClick(false);
  };

  const onSelectStock = item => {
    dispatch(
      postSearchDetail({
        symbol: item?.symbol,
        segment: item?.segment,
        timeframe: formattedDate,
      }),
    );
    navigation.navigate('SearchDetailScreen', {
      symbol: item?.symbol,
      segment: item?.segment,
    });
  };
  return (
    <MainContainer bgColor="#DFFFE8">
      <View style={styles.mainContainer}>
        <NewListingHeader onPressBackArrow={onPressBack} />
        <View style={{flex: 1, marginBottom: scaleHeight(10)}}>
          {isLoading ? (
            <View style={styles.ActivityIndicator}>
              <ActivityIndicator size="large" color={'blue'} />
            </View>
          ) : (
            <NewListingList newlistingList={listingData} onSelectStock={onSelectStock} /> //flatlist
          )}
        </View>
      </View>
      <UserGuideModal
        visible={userGuideModalVisible}
        onClose={userGuidCloseModal}
        text_content={tinymcedata[0]?.screen_content}
      />
    </MainContainer>
  );
};
export default NewListingScreen;
