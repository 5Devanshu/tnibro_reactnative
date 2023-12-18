import React from 'react';
import {StyleSheet, TextInput, Image, View, TouchableWithoutFeedback} from 'react-native';

const InputBox: React.FC = (props: any) => {
  const {optionIcon = null, onOptionClick, isDisabled = false} = props;
  return (
    <View style={styles.inputContainer}>
      <TextInput
       allowFontScaling={false}
        {...props}
        style={[styles.textInput, {color: isDisabled ? 'silver' : '#000'}]}
        editable={isDisabled ? false: true}
        selectTextOnFocus={isDisabled ? false: true}
      />
      {optionIcon ? (
        <TouchableWithoutFeedback onPress={onOptionClick}>
          <Image alt="" resizeMode="contain" style={styles.settingIcon} source={optionIcon} />
        </TouchableWithoutFeedback>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    height: 50,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: 'green',
    borderBottomWidth: 2,
  },
  textInput: {
    width: '90%',
    color: '#000',
    fontFamily: 'Montreal-Light',
    fontSize: 20,
  },
  settingIcon: {
    width: 20,
    height: 20,
  },
});

const FormInput = React.memo(InputBox);
export default FormInput;
