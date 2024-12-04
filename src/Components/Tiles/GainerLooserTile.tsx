import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../Constants/enums';
import FONTS from '../../Constants/enums/Fonts';
import {navigation} from '../..//Navigation/NavigationService';
import IMAGES from '../../Constants/enums/ImagesEnum';

const GainerLooserTile: React.FC = (props: any) => {
  const {item, ishowGainer, index} = props;
  return (
    <View
      style={[
        styles.viewContainer,
        {
          backgroundColor: index % 2 === 0 ? '#fff' : COLORS.PrimaryBackGround,
        },
      ]}>
      <TouchableOpacity
        onPress={() => {
          navigation('SearchDetailScreen', {
            symbol: item?.symbol,
            segment: item?.segment,
          });
        }}
        activeOpacity={1}>
        <View style={[styleBase.inRow, styleBase.spaceBetween]}>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.Symbolname} allowFontScaling={false}>
              {item.symbol}
            </Text>
            {item?.isStar === true && <Image source={IMAGES.STAR_ICON} style={styles.starStyle} />}
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={styles.currentPrice} allowFontScaling={false}>
              ₹{item.close}
            </Text>
          </View>
        </View>
        <View style={[styleBase.inRow, styleBase.spaceBetween]}>
          <Text style={styles.companyname} allowFontScaling={false}>
            {item?.company_name}
          </Text>
          <Text
            style={[styles.valuePct, {color: ishowGainer === 'gain' ? '#228B22' : '#FD3730'}]}
            allowFontScaling={false}>
            {item.valueChange}
            {' '}
            <Text style={{fontFamily: FONTS.RobotoBold}} allowFontScaling={false}>
              ({item?.pChange})
            </Text>
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  viewContainer: {
    borderWidth: 1,
    // marginBottom: 22,
    borderColor: '#D6D6D6',
    paddingHorizontal: scaleWidth(25),
    paddingVertical: scaleHeight(13),
  },
  Symbolname: {
    color: '#2C362C',
    fontSize: normalizeFont(18),
    fontFamily: FONTS.RobotoMedium,
  },
  starStyle: {
    height: scaleHeight(18),
    width: scaleWidth(18),
    marginLeft: scaleWidth(5),
  },
  currentPrice: {
    color: '#2C362C',
    fontSize: normalizeFont(22),
    fontFamily: FONTS.RobotoMedium,
  },
  valuePct: {
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoRegular,
    alignSelf: 'flex-end',
  },
  companyname: {
    fontSize: normalizeFont(10),
    fontFamily: FONTS.RobotoRegular,
    color: '#878787',
  },
});
export default React.memo(GainerLooserTile);
