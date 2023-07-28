import React, {useState} from 'react';
import {
  View,
  Text,
  Modal,
  KeyboardAvoidingView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
interface WatchListModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: () => void;
}
const WatchListModal = ({isVisible, onClose, onSave}) => {
  const [inputValue, setInputValue] = useState('');
  const [descriptionValue, setDescriptionValue] = useState('');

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
    setDescriptionValue(txt);
  };

  return (
    <Modal visible={isVisible} transparent animationType="slide">
      <View style={styles.modalContainer}>
        <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidingView}>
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
            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onClose}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  keyboardAvoidingView: {
    backgroundColor: 'transparent',
    height: '60%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalContent: {
    backgroundColor: '#F6EEE0',
    borderRadius: 20,
    padding: 20,
    height: '100%',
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
    marginBottom: 15,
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
