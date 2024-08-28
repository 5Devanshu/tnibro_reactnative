import React, {memo} from 'react';
import {View, Text, Image, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {
  COLORS,
  CONSTANT_TEXT,
  normalizeFont,
  scaleHeight,
  scaleWidth,
  styleBase,
} from '../../../Constants/enums';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import FONTS from '../../../Constants/enums/Fonts';
import {navigation} from '../../../Navigation/NavigationService';

interface IndexData {
  item: any;
  index: number;
}
interface MyComponentProps {
  topTrending: any;
}
const TrendingStockCard: React.FC<IndexData> = props => {
  const {item, index} = props;
  return (
    <View style={styles.cardContainer} key={index.toString()}>
      <TouchableOpacity
        onPress={() => {
          navigation('SearchDetailScreen', {
            symbol: item?.symbol,
            segment: item?.segment,
          });
        }}
        activeOpacity={1}>
        <View style={{}}>
          <View style={[styleBase.inrowspaceBetween, {paddingLeft: scaleWidth(18)}]}>
            <View style={styleBase.inRow}>
              <Text style={styles.stockname} allowFontScaling={false}>
                {item?.symbol}
              </Text>
              {item?.isStar === true && (
                <Image
                  source={IMAGES.STAR_ICON}
                  style={{
                    height: scaleHeight(18),
                    width: scaleWidth(18),
                    marginLeft: scaleWidth(5),
                  }}
                />
              )}
            </View>
            <Image
              source={
                item?.recommendation === 'Buy'
                  ? IMAGES.HOME_SCREEN_ICON.GREEN_FLAG
                  : IMAGES.HOME_SCREEN_ICON.RED_FLAG
              }
              style={{height: scaleHeight(24.69), width: scaleWidth(54)}}
            />
          </View>
          <View style={{paddingHorizontal: scaleWidth(18)}}>
            <Text
              style={[
                styles.closePrice,
                {color: item?.pChange >= 0 ? COLORS.PrimaryGreen : COLORS.Binance_red},
              ]}
              allowFontScaling={false}>
              ₹{item?.close}
              {' '}
              <Text
                style={{fontSize: normalizeFont(10), fontFamily: FONTS.RobotoBlack}}
                allowFontScaling={false}>
                ({item?.pChange}%)
              </Text>
            </Text>
            <Text style={styles.txtCMP} allowFontScaling={false}>
              Current Market Price
            </Text>
          </View>
        </View>
        <View style={styles.straightline} />
        <View style={styles.volumecontainer}>
          <Text style={styles.Txtvolume} allowFontScaling={false}>
            Volume
          </Text>
          <Text style={styles.volumeValue}>{item?.volumne}</Text>
        </View>
        <View style={styles.weekcontainer}>
          <Text style={styles.Txtvolume} allowFontScaling={false}>
            52 Week High
          </Text>
          <Text style={styles.volumeValue} allowFontScaling={false}>
            {item?.year_high}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const TrendingStock: React.FC<MyComponentProps> = props => {
  const {topTrending} = props;
  const handlePress = () => {
    navigation('AllTrendingStockList', {ishowGainer: 'trending'});
  };
  return (
    <View style={styles.container}>
      <View style={styles.inrows}>
        <Text style={styles.headerText} allowFontScaling={false}>
          Trending Stock
        </Text>
        <TouchableOpacity onPress={handlePress}>
          <Text style={styles.txtSeeall} allowFontScaling={false}>
            {CONSTANT_TEXT.SEE_ALL}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.docsScrollView}>
        <ScrollView horizontal style={styles.scrollView} showsHorizontalScrollIndicator={false}>
          {topTrending &&
            topTrending.map((item: any, index: number) => (
              <TrendingStockCard item={item} index={index} key={index.toString()} />
            ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: scaleHeight(43),
  },
  inrows: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: scaleWidth(25),
  },
  headerText: {
    color: '#2C362C',
    fontSize: normalizeFont(16),
    // fontWeight: '600',
    fontFamily: FONTS.RobotoBold,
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
    paddingVertical: scaleHeight(25),
    backgroundColor: COLORS.PrimaryWhite,
  },
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    marginHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(13),
    borderWidth: 1,
    borderColor: '#BEBEBE',
    borderRadius: scaleWidth(6),
    width: scaleWidth(240),
  },
  straightline: {
    borderWidth: 0.5,
    borderColor: '#777',
    marginVertical: scaleHeight(8),
  },
  volumecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F0F2FF',
    paddingHorizontal: scaleWidth(18),
    paddingVertical: scaleHeight(10),
  },
  weekcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F0FAFF',
    paddingHorizontal: scaleWidth(18),
    marginTop: scaleHeight(5),
    paddingVertical: scaleHeight(10),
  },
  stockname: {
    color: '#2C362C',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoBold,
  },
  closePrice: {
    // color: '#339502',
    fontSize: normalizeFont(20),
    fontFamily: FONTS.RobotoRegular,
    marginVertical: scaleHeight(4),
  },
  txtCMP: {
    color: '#777',
    fontSize: normalizeFont(9),
    fontFamily: FONTS.RobotoMedium,
  },
  Txtvolume: {
    color: '#2C362C',
    fontSize: normalizeFont(10),
    fontFamily: FONTS.RobotoRegular,
  },
  volumeValue: {
    color: '#2C362C',
    fontSize: normalizeFont(10),
    fontFamily: FONTS.RobotoMedium,
  },
});

export default memo(TrendingStock);
