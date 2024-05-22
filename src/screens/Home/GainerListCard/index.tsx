import React, {memo} from 'react';
import {View, Text, Image, ScrollView, TouchableOpacity} from 'react-native';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import styles from './styles';

interface IndexData {
  name: string;
  value: string;
  //   imageSource: string; // Use appropriate type for your image source
}

const indicesData: IndexData[] = [
  {name: 'Railway', value: '16,000'},
  {name: 'Irctc', value: '35,000'},
  {name: 'NHPC', value: '17,500'},
  // Add more indices as needed
];

const GainerCard: React.FC<IndexData> = ({name, value}) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.inrow}>
        <View style={styles.imageContainer}></View>
        <Text style={styles.headerTxt}>railway</Text>
        <Image source={IMAGES.HOME_SCREEN_ICON.GAINER_GRAPH} style={styles.graphIcon} />
      </View>
      <View style={styles.inrow2}>
        <Text style={styles.txtPrice}>₹523.55</Text>
        <Text style={styles.txtPercentage}>(5.1%)</Text>
      </View>
    </View>
  );
};

const GainerListCard: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.inrows}>
        <Text style={styles.headerText}>Gainers</Text>
        <TouchableOpacity>
          <Text style={styles.txtSeeall}>See all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.docsScrollView}>
        <ScrollView horizontal style={styles.scrollView} showsHorizontalScrollIndicator={false}>
          {indicesData.map((val, key) => (
            <GainerCard key={val.name} {...val} />
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default memo(GainerListCard);
