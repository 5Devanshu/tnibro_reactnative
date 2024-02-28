import React, {FC, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, Image, ScrollView} from 'react-native';
import MainContainer from '../../../Components/MainContainer';
import BackWithoutSafeArea from '../../../Components/BackButton/BackWithoutSafeArea';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';

interface SubscriptionScreenProps {
  //   navigation: any;
}
const data = [
  {id: '1', title: 'Item 1'},
  {id: '2', title: 'Item 2'},
  {id: '3', title: 'Item 3'},
  // Add more items as needed
];
const PlanDetainScreen: FC<SubscriptionScreenProps> = () => {
  const insets = useSafeAreaInsets();
  // const [selectPlan, setSelectPlan] = useState('plan_1');

  const renderItem = ({item}) => (
    <View style={styles.container_plan}>
      <Image source={IMAGES.tickicon_Image} style={styles.tickIcon} />
      <Text style={styles.PremiumPlan}>{item.title}</Text>
    </View>
  );
  const onPress = (item: string) => {
    // setSelectPlan(item);
  };
  return (
    <MainContainer>
      <BackWithoutSafeArea />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
        <Text style={styles.Header}>Buy stockyaari plan </Text>
        <TouchableOpacity style={[styles.Plan_1View]}>
          <View style={styles.monthView}>
            <Text style={styles.Text_month}>₹500/12month</Text>
            <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.lineaGradient}>
              <View style={styles.lineaGradientView}>
                <Text style={styles.txt_bestvalue}>Best value</Text>
              </View>
            </LinearGradient>
          </View>
          <Text style={styles.txt_Firstday}>First 14 days free</Text>
        </TouchableOpacity>
        <Text style={styles.yourPlan}>Your Plan</Text>
        <FlatList data={data} renderItem={renderItem} keyExtractor={item => item.id} />
        <Text style={styles.yourPlan}>Bill Details</Text>
        <View style={styles.billDetailContainer}>
          <View style={styles.itemContainer}>
            <Text style={styles.txtItemTotal}>item total:</Text>
            <Text style={styles.textAmount}>$500</Text>
          </View>
          <Text ellipsizeMode="clip" numberOfLines={1} style={styles.dash}>
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
          </Text>
          <View style={styles.itemContainer}>
            <Text style={styles.TextPay}>To pay</Text>
            <Text style={styles.textAmount}>$500</Text>
          </View>
        </View>
        <View style={styles.applyCouponContaine}>
          <Image source={IMAGES.couponIcon} style={styles.couponIcon} />
          <Text style={styles.textApplyCoupon}>Apply coupon code</Text>
        </View>
        <View style={styles.payContainer}>
          <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
            <TouchableOpacity
              style={styles.gradientStyle}
              // onPress={onPress}
            >
              <Text allowFontScaling={false} style={[styles.buttonText]}>
                Pay $500
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </ScrollView>
    </MainContainer>
  );
};
export default PlanDetainScreen;
