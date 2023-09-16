import React, {useState} from 'react';
import DropdownComnComponent from '../../../Components/DropdownComponent/DropdownComponent';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import {View, ScrollView, TouchableOpacity, Text, StyleSheet} from 'react-native';

const HorizontalButtonGroup = ({Taabs}) => {
  const [selectedButtonColor, setSelectedButtonColor] = useState(null);

  const handleButtonPress = ( index) => {
    setSelectedButtonColor(index);
    Taabs[index].onPress();
  };
  return (
    <ScrollView
      horizontal
      style={{marginTop: 10}}
      contentContainerStyle={styles.scrollContainer}
      showsHorizontalScrollIndicator={false}>
      {Taabs.map((Taabs, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.button, selectedButtonColor === index && styles.selectedButton]}
          onPress={() => handleButtonPress(index)}>
          <Text style={[styles.buttonText, selectedButtonColor === index && styles.selectedTxt]}>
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
    borderRadius: 5,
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
