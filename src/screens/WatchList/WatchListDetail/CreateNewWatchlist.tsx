import React, {useState, useEffect, memo} from 'react';
import {
  View,
  Text,
  Modal,
  KeyboardAvoidingView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import CommonButton from '../../../Components/Button/CommonButton';
import {useIsFocused} from '@react-navigation/native';
import { scaleHeight, scaleWidth } from '../../../Constants/enums/Dimensions';
interface WatchListModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: () => void;
}
const CreateNewWatchlist = React.memo(
  ({isVisible, onClose, onSave, textHeader = 'Create New Watchlist', watchlistdetail}) => {
    const [inputValue, setInputValue] = useState(watchlistdetail?.Name || '');
    const [descriptionValue, setDescriptionValue] = useState(watchlistdetail?.Desc || '');
    const [characterCount, setCharacterCount] = useState(0);
    const isFocused = useIsFocused();

    const handleInputChange = (txt: string) => {
      setInputValue(txt);
    };
    const handleSave = () => {
      onSave(inputValue, descriptionValue);
      setInputValue(''); // Clear the input field after saving
      setDescriptionValue(''); // Clear the description field afte
      onClose();
    };
    const handleDescriptionChange = (txt: string) => {
      if (txt.length <= 200) {
        setDescriptionValue(txt);
        setCharacterCount(txt.length);
      }
    };
    const handleonClose = () => {
      setInputValue(''); // Clear the input field after saving
      setDescriptionValue('');
      onClose();
    };
    useEffect(() => {
      if (isFocused) {
        setInputValue(watchlistdetail?.Name || '');
        setDescriptionValue(watchlistdetail?.Desc || '');
      }
    }, [isFocused, isVisible]);

    return (
      <Modal visible={isVisible} transparent={true} animationType="none">
        <KeyboardAvoidingView
          style={styles.modalContainer} /// change name
          behavior={Platform.OS === 'ios' ? '' : undefined}
          enabled
          keyboardVerticalOffset={Platform.OS === 'ios' ? 30 : 30}>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View style={styles.modalContent}>
              <View
                style={{
                  position: 'relative',
                  backgroundColor: '#FFF',
                  margin: 50,
                  borderRadius: 15,
                  shadowColor: '#000',
                  shadowOffset: {
                    width: 0,
                    height: 7,
                  },
                  shadowOpacity: 0.41,
                  shadowRadius: 9.11,
                  elevation: 14,
                }}>
                <View style={styles.closeContainer}>
                  <TouchableOpacity onPress={handleonClose}>
                    <Image //add cut icon
                      alt=""
                      resizeMode="contain"
                      style={styles.sortIcon}
                      source={IMAGES.Rejected}
                    />
                  </TouchableOpacity>
                </View>
                <Text allowFontScaling={false} style={styles.textHeader}>
                  {textHeader}
                </Text>
                <View
                  style={{
                    marginTop: 22,
                    position: 'relative',
                    backgroundColor: '#FFF',
                    borderRadius: 15,
                    shadowColor: '#000',
                    shadowOffset: {
                      width: 0,
                      height: 7,
                    },
                    shadowOpacity: 0.41,
                    shadowRadius: 9.11,
                    elevation: 14,
                    paddingHorizontal: scaleWidth(37),
                  }}>
                  <Text allowFontScaling={false} style={styles.nameLabel}>
                    Name
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    placeholderTextColor={'#959595'}
                    style={styles.input}
                    value={inputValue}
                    onChangeText={handleInputChange}
                    placeholder="Enter watchlist name"
                  />
                  <Text allowFontScaling={false} style={styles.nameLabel}>
                    Description
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    placeholderTextColor={'#959595'}
                    style={styles.textArea}
                    multiline
                    placeholder="Description..."
                    value={descriptionValue}
                    onChangeText={handleDescriptionChange}
                  />
                  <Text
                    allowFontScaling={false}
                    style={{alignSelf: 'flex-end', color: 'black', fontSize: 10}}>
                    {characterCount} / 200
                  </Text>
                  <View style={styles.mainView}>
                    <TouchableOpacity
                      style={[
                        {
                          alignSelf: 'center',
                          marginHorizontal: 5,
                          marginVertical: 5,
                          backgroundColor: inputValue && descriptionValue ? '#46B6F5' : '#CCCCCC', // Change the color when disabled
                          paddingHorizontal: scaleWidth(14),
                          paddingVertical: scaleHeight(7),
                          borderRadius: 7,
                        },
                      ]}
                      onPress={handleSave}
                      disabled={!inputValue || !descriptionValue} // Disable the button if either input field is empty
                    >
                      <Text
                        allowFontScaling={false}
                        style={[
                          {color: '#FFF', fontWeight: '500', textAlign: 'center', fontSize: 10},
                        ]}>
                        Save
                      </Text>
                    </TouchableOpacity>
                    <CommonButton
                      text={'Cancel'}
                      onPress={onClose}
                      marginHorizontal={7}
                      backgroundColor="#FF3B2F"
                    />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    );
  },
);
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    marginTop: 100,
  },
  closeContainer: {
    position: 'absolute',
    right: -10,
    top: -10,
  },
  sortIcon: {
    height: 30,
    width: 30,
  },

  textHeader: {
    color: '#181818',
    fontSize: 14,
    fontWeight: '300',
    lineHeight: 27,
    textAlign: 'center',
    marginTop: 31,
  },
  nameLabel: {
    marginTop: 25,
    color: '#181818',
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 28,
  },
  input: {
    height: 34,
    fontSize: 9,
    color: '#000',
    paddingLeft: scaleWidth(10),
    borderWidth: 1,
    backgroundColor: '#F2F2F2',
    borderColor: '#C9C9C9',
  },
  textArea: {
    height: 67,
    fontSize: 10,
    color: '#000',
    paddingLeft: scaleWidth(10),
    borderWidth: 1,
    borderColor: '#C9C9C9',
    backgroundColor: '#F2F2F2',
    textAlignVertical: 'top',
  },
  mainView: {
    alignSelf: 'flex-start',
    marginTop: 27,
    flexDirection: 'row',
    marginBottom: 35,
  },
});

export default memo(CreateNewWatchlist);
