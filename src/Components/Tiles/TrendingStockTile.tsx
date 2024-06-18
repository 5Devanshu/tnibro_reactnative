import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../Constants/enums';
import FONTS from '../../Constants/enums/Fonts';
import {navigation} from '../../Navigation/NavigationService';
import IMAGES from '../../Constants/enums/ImagesEnum';
interface IndexData {
  item: any;
  index: number;
}
const TrendingStockTile: React.FC<IndexData> = props => {
  const {item, index} = props;
  return (
    <View style={styles.cardContainer}>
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
                <Image source={IMAGES.STAR_ICON} style={styles.starStyle} />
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
          <Text style={styles.volumeValue} allowFontScaling={false}>
            {item?.volumne}
          </Text>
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
const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.PrimaryWhite,
    paddingVertical: scaleHeight(13),
    borderWidth: 1,
    borderColor: '#BEBEBE',
    borderRadius: scaleWidth(6),
    flex: 1,
    justifyContent: 'center',
    marginBottom: scaleHeight(24),
    marginHorizontal: scaleWidth(42),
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
  starStyle: {
    height: scaleHeight(18),
    width: scaleWidth(18),
    marginLeft: scaleWidth(5),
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
export default React.memo(TrendingStockTile);
