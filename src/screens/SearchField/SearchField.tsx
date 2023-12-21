import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StatusBar,
  SafeAreaView,
  TouchableHighlight,
} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {normalizeFont} from '../../Constants/enums/Dimensions';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import {useDispatch, useSelector} from 'react-redux';
import {setSearchText, getSearch, postSearchDetail} from '../../apis/Onboarding/SearchSlice';
import moment from 'moment';
import styles from './style';

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen: React.FC<SearchScreenProps> = ({navigation}) => {
  const textInputRef = useRef<TextInput | null>(null); // Specify the type of ref
  const dispatch = useDispatch();
  const searchResultsData = useSelector(state => state.searchfield);
  const {searchText, searchResults, loader} = searchResultsData;
  const searchDate = new Date();
  const formattedDate = moment(searchDate).format('YYYY-MM-DDTHH:mm:ss');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(getSearch(searchText));
  }, [dispatch, searchText]);

  useEffect(() => {
    if (textInputRef.current) {
      textInputRef.current.focus();
    }
  }, []);
  const handleOnPress = item => {
    dispatch(
      postSearchDetail({symbol: item?.name, segment: item?.segment, timeframe: formattedDate}),
    );
    navigation.navigate('SearchDetailScreen', {
      symbol: item?.name,
      segment: item?.segment,
    });
  };
  useEffect(() => {
    const handleonChange = () => {
      dispatch(setSearchText(searchQuery));
    };
    handleonChange();
  }, [searchQuery]);

  const clearText = () => {
    setSearchQuery('');
    // Focus on the text input after clearing
    textInputRef.current.focus();
  };
  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.mainView}>
        <StatusBar backgroundColor="white" barStyle="dark-content" />
        <TouchableOpacity //backbutton
          onPress={() => navigation.goBack()}
          hitSlop={styles.hitSlop}
          style={styles.backButtonContainer}>
          <Image source={IMAGES.Back_Icon} style={styles.backButton} />
        </TouchableOpacity>
        <View style={styles.searchBox}>
          <Image alt="" resizeMode="contain" style={styles.searchIcon} source={IMAGES.SearchIcon} />
          <TextInput
            ref={textInputRef}
            allowFontScaling={false}
            style={[styles.input, {fontSize: searchText ? normalizeFont(16) : normalizeFont(12)}]}
            // onChangeText={text => dispatch(setSearchText(text.toUpperCase()))}
            onChangeText={text => setSearchQuery(text)}
            value={searchText}
            placeholder="Search any stock,MF(E.g:AXIS BANK)"
            placeholderTextColor="gray"
            keyboardType="default"
            autoCorrect={false}
          />
          <TouchableOpacity onPress={clearText} hitSlop={styles.hitSlop}>
            <Image
              alt=""
              resizeMode="contain"
              style={styles.searchIcon}
              source={IMAGES.ErrorSign}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.container}>
          {loader ? (
            <View style={styles.ActivityIndicatorView}>
              <ActivityIndicator size={CONSTANT_TEXT.LARGE} color="blue" />
            </View>
          ) : searchResults?.response && searchResults?.response.length > 0 ? (
            <FlatList
              style={styles.FlatlistStyle}
              data={searchResults?.response}
              keyExtractor={item => item?.id}
              renderItem={({item}) => (
                <View>
                  <TouchableHighlight
                    style={styles.touchableView}
                    onPress={() => {
                      handleOnPress(item);
                    }}
                    underlayColor="#BFF1B2" // Highlight color
                  >
                    <Text allowFontScaling={false} style={styles.symbolName}>
                      {item?.name}
                    </Text>
                  </TouchableHighlight>
                </View>
              )}
            />
          ) : (
            <View style={styles.noResultView}>
              <Text allowFontScaling={false} style={{color: 'black'}}>
                No results found...
              </Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SearchScreen;
