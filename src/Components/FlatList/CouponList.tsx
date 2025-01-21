import React from 'react';
import {
  FlatList,
  View,
  Text,
  TouchableOpacity,
  Platform,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
} from 'react-native';
import {COLORS, dynamicSize, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import FONTS from '../../Constants/enums/Fonts';

interface CouponListProps {
  data: [];
  onPressCoupon: (index: number) => void;
}
const CouponList: React.FC<CouponListProps> = ({data, onPressCoupon}) => {
  
  const RenderData: React.FC = (props: any) => {
    const {item, onPressCoupon} = props;
    return (
      <View style={[styles.container]}>
        <View style={styles.contentcontainer}>
          <Text allowFontScaling={false} style={styles.couponcode}>
            {item?.coupon_code}
          </Text>
          <TouchableWithoutFeedback onPress={() => onPressCoupon(item)}>
            <Text style={styles.applycopoun}>Apply Coupon</Text>
          </TouchableWithoutFeedback>
        </View>
        <Text ellipsizeMode="clip" numberOfLines={1} style={styles.dash}>
          - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        </Text>
        {item?.description && <Text style={styles.descriptiontxt}>{item?.description}</Text>}
        {item?.discount && <Text style={styles.descriptiontxt}>{item?.discount}</Text>}
      </View>
    );
  };
  const CouponListEmpty: React.FC = () => {
    return (
      <View style={styles.noDataView}>
        <Text style={styles.noDataTitle}>you dont have any coupons</Text>
      </View>
    );
  };
  return (
    <View style={{flex: 1}}>
      <FlatList
        data={data}
        renderItem={({item}) => <RenderData item={item} onPressCoupon={onPressCoupon} />}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={() => <CouponListEmpty />}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginBottom: scaleHeight(10),
    backgroundColor: COLORS.white,
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(22),
    borderRadius: scaleWidth(11),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 1,
        shadowOffset: {
          height: 4,
          width: -2,
        },
      },
      android: {
        elevation: 5,
        shadowColor: '#000',
      },
    }),
  },
  noDataView: {
    alignItems: 'center',
    marginTop: dynamicSize(30),
    paddingHorizontal: dynamicSize(20),
  },
  noDataTitle: {
    marginTop: dynamicSize(35),
    fontSize: normalizeFont(22),
    color: COLORS.Black,
    fontFamily: FONTS.RobotoRegular,
  },
  contentcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dash: {
    marginVertical: scaleHeight(5),
    color: '#8B8B8B',
  },
  couponcode: {
    color: '#2B2B2B',
    fontSize: normalizeFont(12),
    fontWeight: '600',
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(11),
    backgroundColor: '#DFFFE8',
    borderWidth: 2,
    borderColor: '#CDF1BD',
  },
  applycopoun: {
    color: COLORS.Black,
    fontSize: normalizeFont(16),
    fontWeight: '700',
  },
  descriptiontxt: {
    color: '#4E4E4E',
    fontSize: normalizeFont(10),
    fontWeight: '400',
    lineHeight: 18,
  },
});
export default React.memo(CouponList);
