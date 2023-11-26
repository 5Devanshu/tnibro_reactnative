import React, {FC} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import styles from './styles';
import IMAGES from '../../Constants/enums/ImagesEnum';

interface HomeScreenProps {
  navigation: any;
}

const HelpScreen: FC<HomeScreenProps> = ({navigation}) => {
  const HeaderLine = () => {
    return (
      <>
        <Text style={{color: '#575757', fontSize: 24, fontWeight: '700', marginTop: 28}}>Help</Text>
        <Text style={{color: '#5C5C5C', fontSize: 24, fontWeight: '500', marginTop: 22}}>
          we’re here to help you with anything and everyting on stock yaari{' '}
        </Text>
        <Text style={{color: '#5D6166', fontSize: 14, fontWeight: '400', marginTop: 22}}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
          been the industry's standard dummy text ever since the 1500s, when an unknown Lorem Ipsum
          is simply dummy text of the printing and typesetting industry.{' '}
        </Text>
      </>
    );
  };
  return (
    <ScrollView style={styles.flex}>
      <View
        style={{
          backgroundColor: '#E5FFED',
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
        }}>
        <View
          style={{
            paddingBottom: 39,
            marginHorizontal: 28,
          }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            hitSlop={styles.hitSlop}
            style={styles.backIconstyle}>
            <Image source={IMAGES.Back_Icon} style={styles.backIcon} />
          </TouchableOpacity>
          <HeaderLine />
        </View>
      </View>
      <View style={{marginHorizontal: 28}}>
        <Text style={{color: '#6E6D6D', fontSize: 18, fontWeight: '700', marginTop: 39}}>FAQ</Text>
      </View>
    </ScrollView>
  );
};

export default HelpScreen;
