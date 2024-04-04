import React, {useState, useEffect} from 'react';
import {View, Text, Image, ActivityIndicator} from 'react-native';
import {FlatList, ScrollView} from 'react-native-gesture-handler';
import MainContainer from '../../Components/MainContainer';
import BackWithoutSafeArea from '../../Components/BackButton/BackWithoutSafeArea';
import IMAGES from '../../Constants/enums/ImagesEnum';
import styles from './styles';
import {useDispatch, useSelector} from 'react-redux';
import {getTradedata, getclearDate} from '../../apis/Onboarding/TradeApi/TradeSlice';
import {useIsFocused} from '@react-navigation/native';
import {Loader} from '../../Components/Loader';
import {formatDate} from '../Dashboard/TableComponent/utils';
import {COLORS} from '../../Constants/enums';
import TradesEmpty from '../../Components/EmptyListView/TradesEmpty';

interface Trace {
  id: number;
  timestamp: string;
}
interface TradeItem {
  symbol: string;
  timeframe: string;
  recommendation: string;
  price: string;
}
interface RenderItemProps {
  item: [TradeItem, TradeItem, {'profit/loss': number}]; // Assuming this is the structure of your data
}
const RecentTradeScreen: React.FC = ({route}) => {
  const {symbol, trade_timeframe} = route.params;
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const TradeSliceData = useSelector((state: any) => state.TradeSlice);
  const {isTradeDataSuccess, isTradeDataFail, isloader} = TradeSliceData;

  const [tradeData, setTradeData] = useState([]);

  const gettotaltradeData = () => {
    dispatch(
      getTradedata({
        trade_timeframe: trade_timeframe,
        symbol: symbol?.value,
      }),
    );
  };
  useEffect(() => {
    if (isFocused) {
      gettotaltradeData();
    }
  }, [isFocused]);

  useEffect(() => {
    if (isTradeDataSuccess) {
      setTradeData(isTradeDataSuccess);
    }
  }, [isTradeDataSuccess]);
  const clearAllData = () => {
    dispatch(getclearDate());
  };
  const time = tradeData && tradeData[0]?.[0]?.timeframe.split('T');
  console.log('time', time && time[0]);
  const Header = () => {
    return (
      <View style={styles.headerContainer}>
        <Text style={styles.title} allowFontScaling={false}>
          Recent Trades
        </Text>
        <View style={styles.tradeView}>
          <Text style={styles.tradename} allowFontScaling={false}>
            {symbol?.symbol}
          </Text>
        </View>
        <View style={styles.tradeDetailcontainer}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View style={styles.containerdivide}>
              <View style={styles.Datecontainer}>
                <Image source={IMAGES.Dateicon} style={styles.icondetail} />
                <Text style={styles.Datetext} allowFontScaling={false}>
                  Date {formatDate(tradeData[0]?.[0]?.timeframe)}
                </Text>
              </View>
            </View>
            <View style={styles.containerdivide}>
              <View style={styles.Datecontainer}>
                <Image source={IMAGES.Timeicon} style={styles.icondetail} />
                <Text style={styles.Datetext} allowFontScaling={false}>
                  Time {time ? time[1] : '...'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.buycontainer}>
            <Image source={IMAGES.Tradeicon} style={styles.icondetail} />
            <Text style={styles.Datetext} allowFontScaling={false}>
              {tradeData[0]?.[0]?.recommendation === 'Buy' ? 'Green Signal' : 'Red alert'}
              <Text style={{fontWeight: '400'}}>
                {' '}
                {tradeData[0]?.[0]?.price}
              </Text>
            </Text>
          </View>
        </View>

        <Text style={styles.traceContainer} allowFontScaling={false}>
          Previous Trades
        </Text>
      </View>
    );
  };
  const RenderItem: React.FC<RenderItemProps> = item => {
    const REDALERT = () => {
      return (
        <View style={styles.Redalertbox}>
          <Text style={styles.boxtext} allowFontScaling={false}>
            Red{'\n'}ALERT
          </Text>
        </View>
      );
    };
    const GREENSIGNAL = () => {
      return (
        <View
          style={[
            styles.Redalertbox,
            {
              backgroundColor: '#06C767',
            },
          ]}>
          <Text style={styles.boxtext} allowFontScaling={false}>
            GREEN{'\n'}SIGNAL
          </Text>
        </View>
      );
    };
    const SHORTSELL = () => {
      return (
        <View
          style={[
            styles.Redalertbox,
            {
              backgroundColor: '#008C8A',
            },
          ]}>
          <Text style={styles.boxtext} allowFontScaling={false}>
            SHORT{'\n'}SELL
          </Text>
        </View>
      );
    };
    return (
      <View style={styles.PrevTradecontainer}>
        <View
          style={[
            styles.profit_lossContainer,
            {
              borderColor:
                item?.item[2]?.['profit/loss'] > 0 ? COLORS.PrimaryGreen : COLORS.Binance_red,
            },
          ]}>
          <Text style={[styles.txt_point]} allowFontScaling={false}>
            <Text
              style={[
                {
                  color:
                    item?.item[2]?.['profit/loss'] > 0 ? COLORS.PrimaryGreen : COLORS.Binance_red,
                },
              ]}>
              {item?.item[2]?.['profit/loss'] > 0 ? 'profit' : 'Loss'}{' '}
            </Text>
            {item?.item[2]?.['profit/loss']} point
          </Text>
        </View>

        <View style={styles.RedContainer}>
          {item?.item[0]?.recommendation === 'Buy' ? <GREENSIGNAL /> : <REDALERT />}
          <Text style={[styles.redtextdetail]} allowFontScaling={false}>
            <Text
              style={{
                color:
                  item?.item[0]?.recommendation === 'Buy'
                    ? COLORS.PrimaryGreen
                    : COLORS.Binance_red,
              }}>
              {item?.item[0]?.recommendation === 'Buy' ? 'Green Signal' : 'Red Alert'}
            </Text>
             was given on {formatDate(item?.item[0]?.timeframe)} at 
            <Text style={{fontWeight: '600'}}>{item?.item[0]?.price}</Text>
          </Text>
        </View>

        <View style={styles.GreenContainer}>
          {item?.item[0]?.recommendation === 'Buy' ? <SHORTSELL /> : <GREENSIGNAL />}
          <Text style={styles.redtextdetail} allowFontScaling={false}>
            <Text
              style={{
                color:
                  item?.item[1]?.recommendation === 'Buy'
                    ? COLORS.PrimaryGreen
                    : COLORS.Binance_red,
              }}>
              {item?.item[1]?.recommendation === 'Buy' ? 'Green Signal' : 'Red Alert'}
            </Text>
             was given on {formatDate(item?.item[1]?.timeframe)}
             at <Text style={{fontWeight: '600'}}>{item?.item[1]?.price}</Text>
          </Text>
        </View>
      </View>
    );
  };
  return (
    <MainContainer>
      <BackWithoutSafeArea additionalAction={clearAllData} />
      {isloader ? (
        <Loader />
      ) : (
        <View style={styles.flexarea}>
          <View style={styles.container}>
            <FlatList
              data={tradeData}
              ListHeaderComponent={<Header />}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={() => <TradesEmpty />}
              renderItem={({item}) => <RenderItem item={item} />}
              keyExtractor={(item, index) => index.toString()} // Use index as key for each item
            />
          </View>
        </View>
      )}
    </MainContainer>
  );
};

export default React.memo(RecentTradeScreen);
//373
