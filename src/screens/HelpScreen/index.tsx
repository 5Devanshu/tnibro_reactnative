import React, {FC, useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Image, FlatList} from 'react-native';
import styles from './styles';
import IMAGES from '../../Constants/enums/ImagesEnum';
import DeactivateModal from './DeactivateModal';

interface HomeScreenProps {
  navigation: any;
}

const HelpScreen: FC<HomeScreenProps> = ({navigation}) => {
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [faqs, setFaqs] = useState([
    {
      question: 'What is Stock yaari',
      answer:
        'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since',
    },
    {
      question: 'How to use Stock yaari',
      answer: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since`,
    },
    {
      question: 'How to create your watchlist',
      answer: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since`,
    },
    {
      question: 'Who to use Stock yaari',
      answer: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since`,
    },
    {
      question: 'If you wish to deactivate account',
      answer: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since`,
    },
  ]);
  const HeaderLine = () => {
    return (
      <>
        <Text style={styles.txtHelp}>Help</Text>
        <Text style={styles.txttitle}>
          we’re here to help you with anything and everyting on stock yaari{' '}
        </Text>
        <Text style={styles.txtDescription}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
          been the industry's standard dummy text ever since the 1500s, when an unknown Lorem Ipsum
          is simply dummy text of the printing and typesetting industry.
        </Text>
      </>
    );
  };
  const toggleFAQ = index => {
    setFaqs(prevState => {
      const updatedFaqs = [...prevState];
      updatedFaqs[index].expanded = !updatedFaqs[index].expanded;
      return updatedFaqs;
    });
  };
  const openModal = () => {
    setVisibleModal(true);
  };
  const closeMode = () => {
    setVisibleModal(false);
  };
  const handleOnprss = () => {
    navigation.navigate('DeactivateScreen');
    closeMode();
  };
  const renderFAQItem = ({item, index}) => (
    <View style={styles.FaqContainer}>
      <TouchableOpacity onPress={() => toggleFAQ(index)}>
        <View style={styles.FAQcontainer}>
          <Text style={styles.txtquestion}>{item.question}</Text>
          <Image source={item.expanded ? IMAGES.ArrowUP : IMAGES.ArrowDown} />
        </View>
      </TouchableOpacity>
      {item.expanded && <Text style={styles.textanswer}>{item.answer}</Text>}
      <TouchableOpacity
        onPress={() => {
          openModal();
        }}>
        {item.expanded && index == 4 && <Text style={styles.textanswer2}>Deactive</Text>}
      </TouchableOpacity>
    </View>
  );
  return (
    <ScrollView style={styles.flex}>
      <View style={styles.safeArea}>
        <View style={styles.backbtnView}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            hitSlop={styles.hitSlop}
            style={styles.backIconstyle}>
            <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
          </TouchableOpacity>
          <HeaderLine />
        </View>
      </View>
      <View style={{}}>
        <Text style={styles.faqTxt}>FAQ</Text>
        <View style={styles.bottomContainer}>
          <FlatList
            data={faqs}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderFAQItem}
          />
        </View>
      </View>
      {visibleModal ? (
        <DeactivateModal
          visible={visibleModal}
          data={'Deactivate Account Are you sure '}
          closeModal={closeMode}
          handleOnprss={handleOnprss}
          isshow={true}
        />
      ) : null}
    </ScrollView>
  );
};

export default HelpScreen;
