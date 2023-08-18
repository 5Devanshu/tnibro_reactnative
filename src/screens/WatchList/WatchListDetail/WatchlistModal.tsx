import React, {useState} from 'react';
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
} from 'react-native';
interface WatchListModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: () => void;
}
const WatchListModal = ({isVisible, onClose, onSave}) => {
  const [inputValue, setInputValue] = useState('');
  const [descriptionValue, setDescriptionValue] = useState('');
  const [characterCount, setCharacterCount] = useState(0);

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

  return (
    <Modal visible={isVisible} transparent={true} animationType="none">
      <KeyboardAvoidingView
        style={styles.modalContainer}
        behavior={Platform.OS === 'ios' ? '' : ''}
        enabled
        keyboardVerticalOffset={Platform.OS === 'ios' ? 30 : 30}>
        <ScrollView
          style={{flex: 1, alignContent: 'center', width: '100%'}}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create New WatchList</Text>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              value={inputValue}
              onChangeText={handleInputChange}
              placeholder="Enter watchlist name"
            />
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={styles.textArea}
              multiline
              placeholder="Description..."
              value={descriptionValue}
              onChangeText={handleDescriptionChange}
            />
            <Text style={{alignSelf: 'flex-end', color: 'black', marginBottom: 15}}>
              {characterCount} / 200
            </Text>
            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onClose}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#F6EEE0',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    flex: 1,
    marginTop: 100,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#007BFF',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 15,
    marginBottom: 15,
    fontSize: 18,
    color: '#333',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    height: 100,
    fontSize: 18,
    color: '#333',
    textAlignVertical: 'top', // Vertical alignment of text in TextInput
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginLeft: 10,
  },
  saveButton: {
    backgroundColor: '#007BFF',
  },
  cancelButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default WatchListModal;
