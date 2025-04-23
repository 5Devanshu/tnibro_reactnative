import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import { scaleHeight, scaleWidth } from '../../../Constants/enums';

const UserRatingModal = ({
  visible,
  onClose,
  onSubmit,
  text_content = 'How would you rate your experience?',
  buttonText = 'Submit'
}) => {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (!visible) setRating(0);
  }, [visible]);

  const handleRating = useCallback((star) => {
    setRating(star);
  }, []);

  const handleSubmit = useCallback(() => {
    onSubmit?.(rating);
    onClose();
  }, [rating, onSubmit, onClose]);

  const renderStars = useMemo(() => (
    [...Array(5)].map((_, index) => (
      <TouchableOpacity
        key={index}
        onPress={() => handleRating(index + 1)}
        activeOpacity={0.7}
        accessibilityLabel={`Rate ${index + 1} stars`}
      >
        <Text style={[styles.star, rating > index ? styles.filledStar : styles.emptyStar]}>
          ★
        </Text>
      </TouchableOpacity>
    ))
  ), [rating, handleRating]);

  return (
    <Modal
      style={styles.modal}
      isVisible={visible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      onSwipeComplete={onClose}
      swipeDirection="down"
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={400}
      animationOutTiming={400}
      backdropTransitionOutTiming={0.5}
    >
      <View style={styles.modalContent}>
        <View style={styles.closeIndicator} />
        <Text style={styles.heading}>{text_content}</Text>
        <View style={styles.starsRow}>{renderStars}</View>

        {rating > 0 && (
          <TouchableOpacity
            style={[styles.submitButton]}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <Text style={styles.submitText}>{buttonText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: scaleWidth(20),
    borderTopRightRadius: scaleWidth(20),
    width: '100%',
    alignSelf: 'center',
    maxHeight: scaleHeight(750),
    paddingTop: scaleHeight(10),
    paddingBottom: scaleHeight(30),
  },
  closeIndicator: {
    height: scaleHeight(5),
    width: scaleWidth(50),
    alignSelf: 'center',
    backgroundColor: '#000',
    borderRadius: scaleWidth(10),
    marginBottom: scaleHeight(10),
  },
  heading: {
    fontSize: scaleWidth(20),
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: scaleHeight(24),
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: scaleHeight(24),
  },
  star: {
    fontSize: scaleWidth(34),
    marginHorizontal: scaleWidth(6),
  },
  filledStar: {
    color: '#FFD700',
    textShadowColor: '#00000040',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  emptyStar: {
    color: '#E0E0E0',
  },
  submitButton: {
    backgroundColor: '#228B22',
    paddingVertical: scaleHeight(14),
    paddingHorizontal: scaleWidth(70),
    borderRadius: scaleWidth(12),
    shadowColor: '#DFFFE8B2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    alignSelf: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: scaleWidth(16),
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default UserRatingModal;
