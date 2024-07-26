import React, {useEffect, useRef} from 'react';
import {View, TextInput, StyleSheet, Image, TouchableOpacity, Platform, Text} from 'react-native';
import {COLORS} from '../../Constants/enums/colorsEnum';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums/Dimensions';
import FONTS from '../../Constants/enums/Fonts';

type SearchInputWithBackBtnProps = {
  value: string;
  onChangeText: (text: string) => void;
  onPressBackArrow: () => void;
  onPressCross: () => void;
  onSortPress: () => void;
  ascendingOrder: boolean;
};
const styles = StyleSheet.create({
  mainContainer: {},
  searchIcon: {
    height: scaleHeight(15),
    width: scaleWidth(15),
    marginRight: scaleWidth(5),
  },
  TextInput: {
    color: COLORS.RGB_46_46_46,
    flex: 1,
  },
  hitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  backIconstyle: {
    alignSelf: 'flex-start',
  },
  backIcon: {
    height: scaleHeight(30),
    width: scaleWidth(30),
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: scaleWidth(30),
    borderTopLeftRadius: scaleWidth(30),
    marginTop: scaleHeight(20),
    paddingHorizontal: scaleWidth(30),
    paddingBottom: scaleHeight(20),
  },
  searchinputcontainer: {
    width: '70%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(8),
    paddingVertical: Platform.OS === 'ios' ? scaleHeight(12) : scaleHeight(0),
    borderWidth: 1,
    borderColor: '#E5E6ED',
  },
  sorting_container: {
    // width: '25%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: scaleWidth(8),
    borderColor: '#E5E6ED',
    borderWidth: 1,
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(8),
    backgroundColor: '#fff',
    // flexWrap: 'wrap',
  },
  sortIcon: {
    width: scaleWidth(30),
    height: scaleHeight(30),
  },
});

const SearchInputWithBackBtn: React.FC<SearchInputWithBackBtnProps> = ({
  value,
  onChangeText,
  onPressBackArrow,
  onPressCross,
  onSortPress, // New prop for handling sorting
  ascendingOrder,
}) => {
  const textInputRef = useRef<TextInput | null>(null); // Specify the type of ref
  useEffect(() => {
    if (textInputRef.current) {
      textInputRef.current.focus();
    }
  }, []);
  return (
    <View style={styles.mainContainer}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: scaleWidth(20),
          alignItems: 'center',
        }}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={onPressBackArrow}
          hitSlop={styles.hitSlop}
          style={styles.backIconstyle}>
          <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: normalizeFont(20),
            fontFamily: FONTS.RobotoRegular,
            color:COLORS.Black
          }}
          allowFontScaling={false}>
          Sector/Categories
        </Text>
        <View style={{width: 20, height: 10}} />
      </View>
      {/* backbutton closing */}
      <View style={styles.container}>
        <View
          style={{
            flexDirection: 'row',
            marginTop: scaleHeight(25),
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={styles.searchinputcontainer}>
            <Image
              alt=""
              resizeMode="contain"
              style={styles.searchIcon}
              source={IMAGES.SearchIcon}
            />
            <TextInput
              ref={textInputRef}
              value={value}
              onChangeText={onChangeText}
              style={[styles.TextInput, {fontSize: value ? normalizeFont(16) : normalizeFont(12)}]}
              // underlineColorAndroid={COLORS.CLEAR}
              keyboardType="default"
              autoCorrect={false}
              placeholder="Search any Categories..."
              placeholderTextColor={COLORS.RGB_173_177_180}
            />
            {/* closing search and textfilel */}
            {value.length > 0 && (
              <TouchableOpacity activeOpacity={1} onPress={onPressCross} hitSlop={styles.hitSlop}>
                <Image
                  alt=""
                  resizeMode="contain"
                  style={styles.searchIcon}
                  source={IMAGES.ErrorSign}
                />
              </TouchableOpacity>
            )}
          </View>
          {/* closing search container */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={onSortPress}
            style={styles.sorting_container}>
            <Image
              source={ascendingOrder ? IMAGES.Sorting_Down : IMAGES.Sorting_Up}
              style={styles.sortIcon}
              resizeMode="contain"
            />
            <Text style={{color: '#000', fontSize: normalizeFont(10)}} allowFontScaling={false}>
              SORT
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* colsing backgrond white container having top radius*/}
    </View>
  );
};

export default React.memo(SearchInputWithBackBtn);
