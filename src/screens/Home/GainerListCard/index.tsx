import React, {memo} from 'react';
import {View, Text, Image, ScrollView, TouchableOpacity} from 'react-native';
import {COLORS} from '../../../Constants/enums';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import styles from './styles';

interface IndexData {
  item: any; // Replace 'any' with the actual type of item
  index: number;
}
interface MyComponentProps {
  ishowGainer?: boolean;
  topperData: any; // Use the appropriate type for topperData instead of 'any'
}
const GainerListCard: React.FC<MyComponentProps> = props => {
  const {ishowGainer = false, topperData} = props;

  const GainerCard: React.FC<IndexData> = props => {
    const {item, index} = props;
    return (
      <View style={styles.cardContainer} key={index.toString()}>
        <View style={styles.inrow}>
          {/* <View style={styles.imageContainer}></View> */}
          <Text style={styles.headerTxt}>{item?.symbol}</Text>
          <Image
            source={
              ishowGainer
                ? IMAGES.HOME_SCREEN_ICON.GAINER_GRAPH
                : IMAGES.HOME_SCREEN_ICON.LOOSER_GRAPH
            }
            style={styles.graphIcon}
          />
        </View>
        <View style={styles.inrow2}>
          <Text style={styles.txtPrice}>₹{item?.close}</Text>
          <Text
            style={[
              styles.txtPercentage,
              {color: ishowGainer ? COLORS.PrimaryGreen : COLORS.Binance_red},
            ]}>
            {'   '}
            {item?.valueChange}({item?.pChange})
          </Text>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.inrows}>
        <Text style={styles.headerText}>{ishowGainer ? 'Gainers' : 'Looser'}</Text>
        <TouchableOpacity>
          <Text style={styles.txtSeeall}>See all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.docsScrollView}>
        <ScrollView horizontal style={styles.scrollView} showsHorizontalScrollIndicator={false}>
          {topperData &&
            topperData.map((item: any, index: number) => <GainerCard item={item} index={index} />)}
        </ScrollView>
      </View>
    </View>
  );
};

export default memo(GainerListCard);
