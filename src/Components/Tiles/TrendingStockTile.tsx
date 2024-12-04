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
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          {/* left side */}
          <View style={styleBase.inRow}>
            <Image
              source={
                item?.recommendation === 'Buy'
                  ? IMAGES.HOME_SCREEN_ICON.GREEN_FLAG
                  : IMAGES.HOME_SCREEN_ICON.RED_FLAG
              }
              style={{
                height: scaleWidth(33),
                width: scaleWidth(33),
              }}
            />
            <View>
              <View style={styleBase.inRow}>
                <Text style={styles.stockname} allowFontScaling={false}>
                  {item?.symbol}
                </Text>
                {item?.isStar === true && (
                  <Image source={IMAGES.STAR_ICON} style={styles.starStyle} />
                )}
              </View>
              <Text
                style={[
                  styles.stocksignal,
                  {color: item?.recommendation === 'Buy' ? '#228B22' : '#FF4D4F'},
                ]}>
                {item?.recommendation === 'Buy' ? 'GREEN SIGNAL' : 'RED ALERT'}
              </Text>
            </View>
          </View>
          {/* right side */}
          <View>
            <Text
              style={[
                styles.closePrice,
                {color: item?.pChange >= 0 ? COLORS.PrimaryGreen : COLORS.Binance_red},
              ]}
              allowFontScaling={false}>
              ₹{item?.close}{' '}
              <Text
                style={{fontSize: normalizeFont(12), fontFamily: FONTS.RobotoRegular}}
                allowFontScaling={false}>
                ({item?.pChange}%)
              </Text>
            </Text>
            <Text style={styles.txtCMP} allowFontScaling={false}>
              Current Market Price
            </Text>
          </View>
        </View>
        <View
          style={{
            marginTop: scaleHeight(15),
            paddingHorizontal: 20,
          }}>
          <View style={styleBase.inrowspaceBetween}>
            <Text style={styles.Txtvolume} allowFontScaling={false}>
              VOLUME
            </Text>
            <Text style={styles.volumeValue} allowFontScaling={false}>
              {item?.volumne}
            </Text>
          </View>
          <View style={styleBase.inrowspaceBetween}>
            <Text style={styles.Txtvolume} allowFontScaling={false}>
              52W HIGH
            </Text>
            <Text style={styles.volumeValue} allowFontScaling={false}>
              {item?.year_high}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.PrimaryBackGround,
    paddingVertical: scaleHeight(20),
    paddingHorizontal: scaleWidth(10),
    borderWidth: 0.2,
    borderColor: COLORS.BorderColor,
    // flex: 1,
    // justifyContent: 'center',
    marginBottom: scaleHeight(20),
    marginHorizontal: scaleWidth(20),
    borderRadius: scaleWidth(12),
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
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoBold,
    marginLeft: scaleWidth(8),
  },
  stocksignal: {
    fontSize: normalizeFont(10),
    fontFamily: FONTS.RobotoRegular,
    marginLeft: scaleWidth(8),
  },
  starStyle: {
    height: scaleHeight(18),
    width: scaleWidth(18),
    marginLeft: scaleWidth(5),
  },
  closePrice: {
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoMedium,
  },
  txtCMP: {
    color: COLORS.BorderColor,
    fontSize: normalizeFont(10),
    fontFamily: FONTS.RobotoRegular,
    textAlign: 'right',
  },
  Txtvolume: {
    color: COLORS.BorderColor,
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoRegular,
    textAlign: 'right',
  },
  volumeValue: {
    color: COLORS.PrimaryBlack,
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoMedium,
    textAlign: 'right',
    letterSpacing: 0.042,
    marginTop: scaleHeight(2),
  },
});
export default React.memo(TrendingStockTile);
