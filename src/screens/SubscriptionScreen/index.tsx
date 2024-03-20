import React, {FC, useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
  FlatList,
  Image,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import {RAZORPAY_KEY_ID} from '@env';
import MainContainer from '../../Components/MainContainer';
import RazorpayCheckout from 'react-native-razorpay';
import BackWithoutSafeArea from '../../Components/BackButton/BackWithoutSafeArea';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import styles from './styles';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import CommonButton from '../../Components/Button/CommonButton';
import LinearGradient from 'react-native-linear-gradient';
import {navigation} from '../../Navigation/NavigationService';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getSubscriptionPlan} from '../../apis/Onboarding/PaymentApi/CreateSubscSlice';

interface SubscriptionScreenProps {
  //   navigation: any;
}
const data = [
  {id: '1', title: 'Item 1'},
  {id: '2', title: 'Item 2'},
  {id: '3', title: 'Item 3'},
  // Add more items as needed
];
const SubscriptionScreen: FC<SubscriptionScreenProps> = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  
  const [selectPlan, setSelectPlan] = useState('plan_1');

  const renderItem = ({item}) => (
    <View style={styles.planContainer}>
      <Image source={IMAGES.tickicon_Image} style={styles.tickIcon} />
      <Text style={styles.PremiumPlan}>{item.title}</Text>
    </View>
  );
  const onPress = (item: string) => {
    console.log('item', item);

    setSelectPlan(item);
  };
  const onPressNext = () => {
    navigation('PlanDetainScreen');
  };
  useEffect(() => {
    const GetSubsPlan = async () => {
      let userid = await AsyncStorage.getItem('userId');
      if (userid) {
        dispatch(getSubscriptionPlan({userid: userid}));
      }
    };
    GetSubsPlan();
  }, []);

  return (
    <MainContainer>
      <BackWithoutSafeArea />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollviewDe}>
        <Text style={styles.Header_Text}>Choose your plan</Text>
        <Image
          source={selectPlan === 'plan_1' ? IMAGES.jetImage : IMAGES.Aeroplane_Image}
          style={selectPlan === 'plan_1' ? styles.jetImage : styles.planeImage}
        />
        <Text style={styles.Text_TryPrem}>
          Try <Text style={{color: COLORS.PrimaryGreen}}>Stockyaari</Text> Premium plan
        </Text>
        <FlatList data={data} renderItem={renderItem} keyExtractor={item => item.id} />
        <TouchableOpacity
          style={[
            styles.Plan_1View,
            {
              backgroundColor: selectPlan === 'plan_1' ? '#D0FFDD' : COLORS.white,
              borderColor: selectPlan === 'plan_1' ? '#059D38' : '',
              borderWidth: selectPlan === 'plan_1' ? 1 : 0,
            },
          ]}
          onPress={() => {
            onPress('plan_1');
          }}>
          <View style={styles.monthView}>
            <Text style={styles.Text_month}>12 months</Text>
            <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.lineaGradient}>
              <View style={styles.lineaGradientView}>
                <Text style={styles.txt_bestvalue}>Best value</Text>
              </View>
            </LinearGradient>
          </View>
          <View style={styles.plan2_container}>
            <Text style={styles.txt_Firstday}>First 14 days free</Text>
            <Text style={styles.text_12month}>Then ₹500/12month</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.container_2plan,
            {
              backgroundColor: selectPlan === 'plan_1' ? COLORS.white : '#D0FFDD',
              borderColor: selectPlan === 'plan_1' ? '' : '#059D38',
              borderWidth: selectPlan === 'plan_1' ? 0 : 1,
            },
          ]}
          onPress={() => {
            onPress('plan_2');
          }}>
          <Text style={styles.Text12}>6 months</Text>
          <View style={styles.container2}>
            <Text style={styles.plan2_Text}>First 14 days free</Text>
            <Text style={styles.plan2_Text2}>Then ₹500/12month</Text>
          </View>
        </TouchableOpacity>
        <LinearGradient colors={['#4BD874', '#2E8447']} style={styles.graidentView}>
          <TouchableOpacity style={styles.gradientStyle} onPress={onPressNext}>
            <Text allowFontScaling={false} style={[styles.buttonText]}>
              Next
            </Text>
          </TouchableOpacity>
        </LinearGradient>
        <Text style={styles.textDesc}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
          been the industry's standard dummy text ever since the 1500s, when anspecimen book.
        </Text>
        <Text style={styles.textTermsCon}>Terms And Conditions / Privacy Policy</Text>
      </ScrollView>
    </MainContainer>
  );
};
export default SubscriptionScreen;
