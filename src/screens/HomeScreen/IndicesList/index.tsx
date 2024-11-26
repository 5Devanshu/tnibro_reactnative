//no use right now
import React, {memo} from 'react';
import {View, Text, Image, StyleSheet, ScrollView} from 'react-native';
import styles from './styles';

interface indicesDataProps {
  indicesData: any;
}
interface IndexData {
  item: any;
  index: string;
}

const IndexCard: React.FC<IndexData> = props => {
  const {item, index} = props;

  return (
    <View style={styles.cardContainer} key={index.toString()}>
      <View style={styles.inrow}>
        <Text style={styles.indexName} allowFontScaling={false}>
          {item?.symbol}
          {'   '}
        </Text>
        <Text>({item?.pChange})</Text>
      </View>
      <View style={styles.inrow}>
        <Text style={styles.indexValue}>
          {item?.valueChange}
          {'  '}
        </Text>
        <Text>{item?.close}</Text>
      </View>
    </View>
  );
};

const IndicesList: React.FC<indicesDataProps> = props => {
  const {indicesData} = props;
  return (
    <>
      <ScrollView horizontal={true} style={styles.marginTop} showsHorizontalScrollIndicator={false}>
        <View style={styles.docsScrollView}>
          {indicesData &&
            indicesData.map((item: any, index: number) => <IndexCard item={item} index={index} />)}
        </View>
      </ScrollView>
    </>
  );
};

export default memo(IndicesList);
