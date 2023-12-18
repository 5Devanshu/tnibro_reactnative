import React, {useState} from 'react';
import DropdownComnComponent from '../../../Components/DropdownComponent/DropdownComponent';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import {View, ScrollView, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import SwitchToggle from 'react-native-switch-toggle';

const HorizontalButtonGroup = ({Taabs, isAutoRefreshEnabled, handleToggle}) => {
  const [selectedButtonColor, setSelectedButtonColor] = useState(null);

  const handleButtonPress = index => {
    setSelectedButtonColor(index);
    Taabs[index].onPress();
  };
  return (
    <ScrollView
      horizontal
      style={{marginTop: 10}}
      contentContainerStyle={styles.scrollContainer}
      showsHorizontalScrollIndicator={false}>
      <View
        style={{
          alignSelf: 'flex-end',
          flexDirection: 'column',
          width: 80,
        }}>
        <View style={{position: 'absolute', top: -15}}>
          <Text
           allowFontScaling={false}
            style={{
              color: '#303030',
              // fontFamily: FONTS.OpenSansRegular,
              fontSize: 12,
              width: 200,
            }}>
            1 Min {CONSTANT_TEXT.AUTO_REFRESH}
          </Text>
        </View>
        <SwitchToggle
          switchOn={isAutoRefreshEnabled}
          onPress={handleToggle}
          circleColorOn="white"
          circleColorOff="white"
          backgroundColorOn={COLORS.PrimaryGreen}
          backgroundColorOff="lightgray"
          containerStyle={{
            width: 47,
            height: 23,
            borderRadius: 25,
            padding: 5,
          }}
          circleStyle={{
            width: 16,
            height: 16,
            borderRadius: 10,
          }}
        />
      </View>
      {Taabs.map((Taabs, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.button,
            // selectedButtonColor === index && styles.selectedButton
          ]}
          onPress={() => handleButtonPress(index)}>
          <Text
           allowFontScaling={false}
            style={[
              styles.buttonText,
              // selectedButtonColor === index && styles.selectedTxt
            ]}>
            {Taabs.text}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: '#DFF1E5',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginRight: 10,
  },
  selectedButton: {
    backgroundColor: COLORS.PrimaryGreen, // Change background color for selected button
  },
  selectedTxt: {
    color: COLORS.PrimaryWhite, // Change background color for selected button
  },
  buttonText: {
    color: '#525151',
    fontWeight: 'bold',
  },
});

export default HorizontalButtonGroup;
