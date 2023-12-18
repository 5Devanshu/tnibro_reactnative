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
  Platform,
  SafeAreaView
} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {normalizeFont} from '../../Constants/enums/Dimensions';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import {useDispatch, useSelector} from 'react-redux';
import {setSearchText, getSearch, postSearchDetail} from '../../apis/Onboarding/SearchSlice';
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
    <SafeAreaView style={{flex: 1, backgroundColor: '#E5FFED'}}>
      <View style={{marginHorizontal: 37, flex: 1}}>
        <StatusBar backgroundColor="white" barStyle="dark-content" />
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{top: 20, bottom: 20, left: 50, right: 50}}
          style={{marginTop: Platform.OS === 'ios' ? 0 : 30}}>
          <Image source={IMAGES.Back_Icon} style={{height: 30, width: 30, tintColor: '#339502'}} />
        </TouchableOpacity>
        <View style={styles.searchBox}>
          <Image
            alt=""
            resizeMode="contain"
            style={{height: 15, width: 15, marginRight: 16, tintColor: '#6D7985'}}
            source={IMAGES.SearchIcon}
          />
          <TextInput
            allowFontScaling={false}
            style={[styles.input, {fontSize: searchText ? normalizeFont(16) : normalizeFont(12)}]}
            onChangeText={text => dispatch(setSearchText(text.toUpperCase()))}
            value={searchText}
            placeholder="Search any stock,MF(E.g:AXIS BANK)"
            placeholderTextColor="gray"
            keyboardType="default"
          />
        </View>
        <View style={{backgroundColor: '#FFFFFF', marginTop: 16, borderRadius: 16, height: '85%'}}>
          {loader ? (
            <View style={{alignItems: 'center', justifyContent: 'center', height: '100%'}}>
              <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
            </View>
          ) : searchResults?.response && searchResults?.response.length > 0 ? (
            <FlatList
              // contentContainerStyle={{backgroundColor: 'pink'}}
              style={{marginTop: 21, marginBottom: 30}}
              data={searchResults?.response}
              keyExtractor={item => item?.id}
              renderItem={({item}) => (
                <View>
                  <TouchableOpacity
                    style={{
                      marginVertical: 2,
                      padding: 15,
                    }}
                    onPress={() => {
                      handleOnPress(item);
                    }}>
                    <Text allowFontScaling={false}
                      style={{
                        color: '#333333',
                        marginLeft: 15,
                        fontSize: normalizeFont(14),
                      }}>
                      {item?.name}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          ) : (
            <View style={{alignItems: 'center', justifyContent: 'center', height: '100%'}}>
              <Text allowFontScaling={false} style={{color: 'black'}}>No results found...</Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  input: {
    // borderColor: 'black',
    // backgroundColor: 'lightgray',
    // height: 40,
    flex: 1,
    // fontSize: 16,
    color: 'black',
    // borderWidth:3
    // backgroundColor: 'red',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 8,
    // marginHorizontal: 4,
    marginTop: Platform.OS === 'ios' ? 22 : 26,
    paddingVertical: Platform.OS === 'ios' ? 12 : 0,
    borderWidth: 1,
    borderColor: '#E5E6ED',
  },
});

export default SearchScreen;
