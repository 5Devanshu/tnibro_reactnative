import React, {useState} from 'react';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import {View, ScrollView, TouchableOpacity, Text, StyleSheet, Platform} from 'react-native';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import SwitchToggle from 'react-native-switch-toggle';
import {scaleHeight, scaleWidth} from '../../../Constants/enums';

interface Tab {
  text: string;
  onPress: () => void;
}
interface HorizontalButtonGroupProps {
  Taabs: Tab[];
  isAutoRefreshEnabled: boolean;
  handleToggle: () => void;
}

const HorizontalButtonGroup: React.FC<HorizontalButtonGroupProps> = ({
  Taabs,
  isAutoRefreshEnabled,
  handleToggle,
}) => {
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
      <View style={{}}>
        <Text
          allowFontScaling={false}
          style={{
            color: '#303030',
            // fontFamily: FONTS.OpenSansRegular,
            fontSize: 12,
            // width: 200,
          }}>
          15 Min {CONSTANT_TEXT.AUTO_REFRESH}
        </Text>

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
        <View style={{justifyContent: 'flex-end', marginLeft: scaleWidth(20)}}>
          <TouchableOpacity
            key={index}
            style={[styles.button]}
            onPress={() => handleButtonPress(index)}>
            <Text allowFontScaling={false} style={[styles.buttonText]}>
              {Taabs.text}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {},
  button: {
    backgroundColor: '#DFF1E5',
    paddingHorizontal: scaleWidth(15),
    paddingVertical: scaleHeight(7),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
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
  switch: {
    transform: Platform.OS === 'ios' ? [{scaleX: 0.7}, {scaleY: 0.7}] : [{scaleX: 1}, {scaleY: 1}],
  },
});

export default HorizontalButtonGroup;
