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

const NewListingScreen: React.FC = ({navigation}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const [listingData, setListingData] = React.useState([]);

  const {isnewListedSuccess, isnewListedError, isLoading} = useSelector(
    (state: any) => state.NewListingSlice,
  );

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
    </MainContainer>
  );
};
export default NewListingScreen;
