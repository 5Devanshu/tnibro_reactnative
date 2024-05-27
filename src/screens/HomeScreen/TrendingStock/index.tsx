import React, {memo} from 'react';
import {View, Text, Image, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import IMAGES from '../../../Constants/enums/ImagesEnum';

interface IndexData {
  name: string;
  value: string;
  //   imageSource: string; // Use appropriate type for your image source
}

const indicesData: IndexData[] = [
  {name: 'tata invest', value: '16,000'},
  {name: 'Irctc', value: '35,000'},
  {name: 'NHPC', value: '17,500'},
  // Add more indices as needed
];

const TrendingStockCard: React.FC<IndexData> = ({name, value}) => {
  return (
    <View style={styles.cardContainer}>
      <View style={{paddingHorizontal: 18}}>
        <Text>tata invest</Text>
      </View>
      <View style={{paddingHorizontal: 18}}>
        <Text>₹523.55 (+5.1%)</Text>
      </View>
      <Text style={{paddingHorizontal: 18}}>current market price</Text>
      <View style={{borderWidth: 0.5, borderColor: '#777', marginVertical: 8}} />
      <View style={styles.volumecontainer}>
        <Text>Volume</Text>
        <Text>4342</Text>
      </View>
      <View style={styles.weekcontainer}>
        <Text>Volume</Text>
        <Text>4342</Text>
      </View>
    </View>
  );
};

const TrendingStock: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.inrows}>
        <Text style={styles.headerText}>Top Trending Stock</Text>
        <TouchableOpacity>
          <Text style={styles.txtSeeall}>See all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.docsScrollView}>
        <ScrollView horizontal style={styles.scrollView} showsHorizontalScrollIndicator={false}>
          {indicesData.map((val, key) => (
            <TrendingStockCard key={val.name} {...val} />
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {marginTop: scaleHeight(43)},
  inrows: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
  },
  headerText: {
    color: '#2C362C',
    fontSize: normalizeFont(16),
    fontWeight: '600',
  },
  txtSeeall: {
    color: '#C2C2C2',
    fontSize: normalizeFont(13),
    fontWeight: '600',
  },

  docsScrollView: {
    marginLeft: scaleWidth(10),
  },
  scrollView: {
    paddingVertical: 25,
    backgroundColor: COLORS.PrimaryWhite,
  },
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginHorizontal: scaleWidth(15),
    paddingVertical: 13,
    // paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#BEBEBE',
    borderRadius: 6,
    width: 260,
  },
  volumecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F0F2FF',
    paddingHorizontal: 18,
  },
  weekcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFEEE4',
    paddingHorizontal: 18,
    marginTop: 5,
  },
});

export default memo(TrendingStock);
