import React, {memo} from 'react';
import {View, Text, Image, StyleSheet, ScrollView} from 'react-native';
import styles from './styles';

interface IndexData {
  name: string;
  value: string;
  //   imageSource: string; // Use appropriate type for your image source
}

const indicesData: IndexData[] = [
  {name: 'Nifty 50', value: '16,000'},
  {name: 'Bank Nifty', value: '35,000'},
  {name: 'Finnifty', value: '17,500'},
  // Add more indices as needed
];

const IndexCard: React.FC<IndexData> = ({name, value}) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.inrow}>
        <Text style={styles.indexName}>
          {name}
          {'   '}
        </Text>
        <Text>(0.08%)</Text>
      </View>
      <View style={styles.inrow}>
        <Text style={styles.indexValue}>
          {value}
          {'  '}
        </Text>
        <Text>22,200.55</Text>
      </View>
    </View>
  );
};

const IndicesList: React.FC = () => {
  return (
    <>
      <ScrollView horizontal={true} style={styles.marginTop} showsHorizontalScrollIndicator={false}>
        <View style={styles.docsScrollView}>
          {indicesData.map((val, key) => (
            <IndexCard key={val.name} {...val} />
          ))}
        </View>
      </ScrollView>
    </>
  );
};


export default memo(IndicesList);
