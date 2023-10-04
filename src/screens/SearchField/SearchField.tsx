import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {useDispatch, useSelector} from 'react-redux';
import {setSearchText, getSearch, postSearchDetail} from '../../apis/Onboarding/SearchSlice';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import moment from 'moment';

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen: React.FC<SearchScreenProps> = ({navigation}) => {
  const dispatch = useDispatch();
  const searchResultsData = useSelector(state => state.searchfield);
  const {searchText, searchResults, loader} = searchResultsData;
  const searchDate = new Date();
  const formattedDate = moment(searchDate).format('YYYY-MM-DDTHH:mm:ss');

    useEffect(() => {
      dispatch(getSearch(searchText));
    }, [dispatch, searchText]);

  const handleOnPress = item => {
    dispatch(
      postSearchDetail({symbol: item?.name, segment: item?.segment, timeframe: formattedDate}),
    );
    navigation.navigate('SearchDetailScreen', {
      symbol: item?.name,
      segment: item?.segment,
    });
  };

  return (
    <View style={{flex: 1}}>
      <View style={{marginHorizontal: 30, marginTop: 40}}>
        <StatusBar backgroundColor="white" barStyle="dark-content" />
        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30}} />
          </TouchableOpacity>
          <View style={styles.searchBox}>
            <Image
              alt=""
              resizeMode="contain"
              style={{height: 20, width: 20, marginRight: 8}}
              source={IMAGES.SearchIcon}
            />
            <TextInput
              style={styles.input}
              onChangeText={text => dispatch(setSearchText(text.toUpperCase()))}
              value={searchText}
              placeholder="Enter search term"
              placeholderTextColor="gray"
              keyboardType='default'
            />
          </View>
        </View>
        <View>
          {loader ? (
            <View style={{alignItems: 'center', justifyContent: 'center', height: '100%'}}>
              <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
            </View>
          ) : searchResults?.response && searchResults?.response.length > 0 ? (
            <FlatList
              style={{marginTop: 10}}
              data={searchResults?.response}
              keyExtractor={item => item?.id}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={{
                    marginVertical: 10,
                    backgroundColor: item?.id % 2 === 0 ? 'lightgray' : 'lightgray',
                    padding: 15,
                  }}
                  onPress={() => {
                    handleOnPress(item);
                  }}>
                  <Text style={{color: 'black', fontWeight: '600'}}>{item?.name}</Text>
                </TouchableOpacity>
              )}
            />
          ) : (
            <View style={{alignItems: 'center', justifyContent: 'center', height: '100%'}}>
              <Text style={{color: 'black'}}>No results found...</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  input: {
    borderColor: 'black',
    backgroundColor: 'lightgray',
    height: 40,
    flex: 1,
    fontSize: 16,
    color: 'black',
  },
  searchBox: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'lightgray',
    borderRadius: 8,
    paddingHorizontal: 8,
    marginHorizontal: 4,
  },
});

export default SearchScreen;
