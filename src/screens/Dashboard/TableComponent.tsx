import React, {useEffect, useRef, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableWithoutFeedback,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Button,
} from 'react-native';
import {Table} from 'react-native-table-component';
import {useSelector} from 'react-redux';
import {deleteAlert, getAlert} from '../../apis/Onboarding/authenticationSlice';
import {filterData, sortData} from '../../apis/Onboarding/dashboardScreenerSlice';
import Spinner from 'react-native-loading-spinner-overlay';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PriceAlertPopup from '../../Components/PriceAlertModal';
import {COLORS} from '../../Constants/enums/colorsEnum';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {CONSTANT_TEXT} from '../../Constants/enums/constantText';
import moment from 'moment';
import DropDownElement from './DropDownElement';
import {FixedValue} from '../../Constants/enums/numberEnum';

const borderColor = '#C1C0B9';

const tableHeaders = [
  // 'recommended',
  'recommended',
  'recommended',
  'close',
  'pChange',
  'pvolumeChange',
  'week_volume_compare',
  'week_volume_compare',
  'volume_greatest',
  'previous_pattern',
  'pattern',
  'open',
  'high',
  'low',
  'close',
  'year_high',
  'year_low',
];

const candlestick_patterns_arr = [
  {id: 0, label: 'select any', value: 'all'},
  {id: 27, label: 'abandoned baby bullish', value: 'abandoned baby bullish'},
  {id: 1, label: 'bearish', value: 'bearish'},
  {id: 30, label: 'bearish doji', value: 'bearish doji'},
  {id: 29, label: 'belt hold bullish', value: 'belt hold bullish'},
  {id: 2, label: 'bullish', value: 'bullish'},
  {id: 31, label: 'bullish doji', value: 'bullish doji'},
  {id: 28, label: 'bullish doji star pattern', value: 'bullish doji star pattern'}, // not in new list
  {id: 18, label: 'darkcloud ever pattern', value: 'darkcloud ever pattern'},
  {id: 21, label: 'deliberation bearish', value: 'deliberation bearish'},
  {id: 14, label: 'dojistar', value: 'dojistar'}, // not in new list
  {id: 20, label: 'down', value: 'down'}, // not in new list
  {id: 8, label: 'DragonFly Doji', value: 'DragonFly Doji'},
  {id: 3, label: 'engulfing_bearish', value: 'engulfing_bearish'},
  {id: 4, label: 'engulfing_bullish', value: 'engulfing_bullish'},
  {id: 24, label: 'falling three method', value: 'falling three method'},
  {id: 10, label: 'gravestone doji', value: 'gravestone doji'},
  {id: 11, label: 'hammer', value: 'hammer'}, // not in new list
  {id: 12, label: 'hanging man', value: 'hanging man'},
  {id: 5, label: 'harami bearish', value: 'harami bearish'},
  {id: 6, label: 'harami bullish', value: 'harami bullish'},
  {id: 7, label: 'Inverted Hammer', value: 'Inverted Hammer'},
  {id: 13, label: 'morning star', value: 'morning star'},
  {id: 9, label: 'morning star doji', value: 'morning star doji'},
  {id: 15, label: 'piercing pattern', value: 'piercing pattern'},
  {id: 16, label: 'raindrop pattern', value: 'raindrop pattern'}, // not in new list
  {id: 17, label: 'shooting star', value: 'shooting star'},
  {id: 26, label: 'tri-star bullish', value: 'tri-star bullish'}, // not in new list
  {id: 23, label: 'three inside down', value: 'three inside down'},
  {id: 25, label: 'three outside down', value: 'three outside down'},
  {id: 19, label: 'up', value: 'up'}, // not in new list
  {id: 22, label: 'upside gap method', value: 'upside gap method'}, // not in new list
];
const candlestick_Prev_patterns_arr = [
  {id: 0, label: 'select any', value: 'all'},
  {id: 27, label: 'abandoned baby bullish', value: 'abandoned baby bullish'},
  {id: 1, label: 'bearish', value: 'bearish'},
  {id: 30, label: 'bearish doji', value: 'bearish doji'},
  {id: 29, label: 'belt hold bullish', value: 'belt hold bullish'},
  {id: 2, label: 'bullish', value: 'bullish'},
  {id: 31, label: 'bullish doji', value: 'bullish doji'},
  {id: 28, label: 'bullish doji star pattern', value: 'bullish doji star pattern'}, // not in new list
  {id: 18, label: 'darkcloud ever pattern', value: 'darkcloud ever pattern'},
  {id: 21, label: 'deliberation bearish', value: 'deliberation bearish'},
  {id: 14, label: 'dojistar', value: 'dojistar'}, // not in new list
  {id: 20, label: 'down', value: 'down'}, // not in new list
  {id: 8, label: 'DragonFly Doji', value: 'DragonFly Doji'},
  {id: 3, label: 'engulfing_bearish', value: 'engulfing_bearish'},
  {id: 4, label: 'engulfing_bullish', value: 'engulfing_bullish'},
  {id: 24, label: 'falling three method', value: 'falling three method'},
  {id: 10, label: 'gravestone doji', value: 'gravestone doji'},
  {id: 11, label: 'hammer', value: 'hammer'}, // not in new list
  {id: 12, label: 'hanging man', value: 'hanging man'},
  {id: 5, label: 'harami bearish', value: 'harami bearish'},
  {id: 6, label: 'harami bullish', value: 'harami bullish'},
  {id: 7, label: 'Inverted Hammer', value: 'Inverted Hammer'},
  {id: 13, label: 'morning star', value: 'morning star'},
  {id: 9, label: 'morning star doji', value: 'morning star doji'},
  {id: 15, label: 'piercing pattern', value: 'piercing pattern'},
  {id: 16, label: 'raindrop pattern', value: 'raindrop pattern'}, // not in new list
  {id: 17, label: 'shooting star', value: 'shooting star'},
  {id: 26, label: 'tri-star bullish', value: 'tri-star bullish'}, // not in new list
  {id: 23, label: 'three inside down', value: 'three inside down'},
  {id: 25, label: 'three outside down', value: 'three outside down'},
  {id: 19, label: 'up', value: 'up'}, // not in new list
  {id: 22, label: 'upside gap method', value: 'upside gap method'}, // not in new list
];
const operatorsArray = [
  {id: 6, value: '', label: ''},
  {id: 1, value: 'gt', label: '>'},
  {id: 2, value: 'lt', label: '<'},
  {id: 3, value: 'gte', label: '>='},
  {id: 4, value: 'lte', label: '<='},
  {id: 5, value: 'eq', label: '='},
];
export default function TableComponent() {
  const leftRef = useRef<ScrollView>(null);
  const rightRef = useRef<ScrollView>(null);
  const [stocksDict, setStocksDict] = useState<any>([]);
  const [activePage, setActivePage] = useState<any>(1);
  const [stockTableData, setStockTableData] = useState<any>([]);
  const [paginationFaceSet, setPaginationFaceSet] = useState<any>([]);
  const [sorteeCol, setSorteeCol] = useState<any>('');
  const [paginationSet, setPaginationSet] = useState<any>([]);
  const [rowsPerPage, setRowsPerPage] = useState<any>(8);
  const [sortDirection, setSortDirection] = useState<any>('asc');
  const [showPriceDialog, setShowPriceDialog] = useState<boolean>(false);
  const [activeSymbol, setActiveSymbol] = useState<string>('');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('');
  const [assetList, setAssetList] = useState<any>([]);
  const [assetDict, setAssetDict] = useState<any>([]);
  const [defaultData, setDefaultData] = useState<any>(null);
  const [activePrice, setActivePrice] = useState<any>('');
  const authenticationData = useSelector((state: any) => state.authentication);
  const [candlestickPatterns, setCandlestickPatterns] = useState({
    prev_pattern: 'all',
    curr_pattern: 'all',
  });
  const isDashboardTabData = useSelector((state: any) => state.dashboardscreener);
  const {isdashboardScreenerSuccess, isScreenerSaveData, newFilterDataLength} = isDashboardTabData;

  const {isGetAlertSuccess, isdeleteAlertSuccess} = authenticationData;

  console.log('isScreenerSaveData', isScreenerSaveData);

  const [selected, setSelected] = useState('Curr_All'); // use for dropdown placeholder CurrentCandlestick
  const [isClicked, setisClicked] = useState(false); // use for down and up arrow in current pattern
  const [modalVisible, setModalVisible] = useState(false);
  const [data, setData] = useState(candlestick_patterns_arr);
  const [filteredData, setFilteredData] = useState(data);
  const [searchTerm, setSearchTerm] = useState('');
  //Previous pattern
  const [prevSelected, setPrevSelected] = useState('Prev_All'); // use for dropdown placeholder previousCandlestick
  const [isPrevClicked, setisPrevClicked] = useState(false); /// use for down arrow in previous pattern
  const [isprevPatternModal, setIsPrevPatternModal] = useState(false);
  const [isPrevData, setPrevData] = useState(candlestick_Prev_patterns_arr);
  ///search and filer or previous pattern
  const [patternFilteredData, setPatternFilteredData] = useState(isPrevData);
  const [prevSearchTerm, setPrevSearchTerm] = useState('');
  ///// for increment and decement for open
  const [counter, setCounter] = useState(0);

  ///// for filter all dropdown data state
  const local_filters = {};
  const initialSelectedFiltersState = {
    previous_pattern: local_filters?.previous_pattern || '',
    current_pattern: local_filters?.current_pattern || '',
    close_open_pct_operator: local_filters?.close_open_pct_operator || '',
    close_open_pct_value: local_filters?.close_open_pct_value || '',
    fiftytwo_weeks_high_operator: local_filters?.fiftytwo_weeks_high_operator || '',
    fiftytwo_weeks_high_value: local_filters?.fiftytwo_weeks_high_value || '',
    fiftytwo_weeks_low_operator: local_filters?.fiftytwo_weeks_low_operator || '',
    fiftytwo_weeks_low_value: local_filters?.fiftytwo_weeks_low_value || '',
    recommendation_filter: local_filters?.recommendation_filter || 'All', // should be either 'Buy' or 'Sell' or 'All'
  };
  const [selectedFilters, setSelectedFilters] = useState(initialSelectedFiltersState);
  console.log('=======___________', selectedFilters);
  const {
    previous_pattern,
    current_pattern,
    close_open_pct_operator,
    close_open_pct_value,
    fiftytwo_weeks_high_operator,
    fiftytwo_weeks_high_value,
    fiftytwo_weeks_low_operator,
    fiftytwo_weeks_low_value,
    recommendation_filter,
  } = selectedFilters;
  function calcOperatorValues(value1, optr, value2) {
    switch (optr) {
      case 'gt':
        return value1 > value2;
      case 'lt':
        return value1 < value2;
      case 'gte':
        return value1 >= value2;
      case 'lte':
        return value1 <= value2;
      case 'eq':
        return value1 === value2;
      default:
        return true;
    }
  }

  const stockTable = {
    tableHead: [
      // {
      //   label: 'Buy',
      //   col: 'buy_date',
      // },
      {
        label: 'All',
        col: 'All',
      },
      {
        label: 'High/low \n %gain',
        col: 'hi_low_gain_pct',
      },
      {
        label: 'Current Price',
        col: 'curr_price',
      },
      {
        label: 'Price % Change',
        col: 'price_pct_change',
      },
      {
        label: 'Volume %',
        col: 'vol_pct',
      },
      {
        label: '7 days Avg \n Volume %',
        col: 'seven_days_vol_total',
      },
      {
        label: '10 days Avg \n Volume %',
        col: 'seven_days_avg_vol',
      },
      {
        label: 'Vol Greatest \n Open days',
        col: 'vol_greatest_open',
      },
      {
        label: 'Previous Candlestick pattern',
        col: 'prev_candlestick',
      },
      {
        label: 'Current Candlestick pattern',
        col: 'curr_candlestick',
      },
      {
        label: 'Open',
        col: 'open',
      },
      {
        label: 'High',
        col: 'high',
      },
      {
        label: 'Low',
        col: 'low',
      },
      {
        label: 'Close',
        col: 'close',
      },
      {
        label: '52 weeks high',
        col: 'fiftytwo_week_high',
      },
      {
        label: '52 weeks low',
        col: 'fiftytwo_week_low',
      },
    ],
    widthArr: [120, 80, 120, 140, 120, 140, 140, 120, 200, 200, 150, 80, 80, 80, 150, 150],
  };
  const dispatch = useDispatch();

  useEffect(() => {
    if (isdeleteAlertSuccess === 'alert successfully deleted') {
      updateAlerts();
      setDefaultData(null);
    }
  }, [isdeleteAlertSuccess]);

  useEffect(() => {
    if (isdashboardScreenerSuccess && isdashboardScreenerSuccess.length > 0) {
      formatTableData();
      let paginationArr = [];
      let i = 1;
      let totalPages = isdashboardScreenerSuccess.length / rowsPerPage;
      while (i <= totalPages) {
        paginationArr.push(i);
        i++;
      }
      setPaginationSet(paginationArr);
      setPaginationFaceSet(paginationArr.slice(0, 5));
    }
  }, [isdashboardScreenerSuccess]);

  function formatDate(date: string): string {
    return moment(date).format('MMMM D,YYYY');
  }

  const formatTableData = () => {
    try {
      setActivePage(1);
      const headers = [
        // 'recommended',
        'recommended',
        'recommended',
        'close',
        'pChange',
        'pvolumeChange',
        'week_volume_compare',
        'week_volume_compare',
        'volume_greatest',
        'previous_pattern',
        'pattern',
        'open',
        'high',
        'low',
        'close',
        'year_high',
        'year_low',
      ];

      const tableData = [];

      const recordData = isdashboardScreenerSuccess.map((item: any) => {
        return [item.symbol];
      });
      setAssetDict(recordData);
      setAssetList(recordData.slice(0, rowsPerPage));

      for (let i = 0; i < isdashboardScreenerSuccess.length; i++) {
        let testArr = [];
        for (let j = 0; j < headers.length; j++) {
          if (j === 0) {
            if (isdashboardScreenerSuccess[i].recommended.buyprice) {
              testArr.push(isdashboardScreenerSuccess[i][headers[j]].date);
            } else {
              testArr.push('--');
            }
          } else if (j === 1) {
            if (isdashboardScreenerSuccess[i].recommended.sellprice) {
              testArr.push(isdashboardScreenerSuccess[i][headers[j]].date);
            } else {
              testArr.push('--');
            }
          } else if (j === 2) {
            testArr.push(isdashboardScreenerSuccess[i][headers[j]].pct);
          } else if (j === 6) {
            console.log('');
          } else if (j === 7) {
            console.log('');
          } else if (j === 9 || j === 10) {
            console.log('');
          } else if (j === 14) {
            console.log('');
          } else if (j === 15) {
            let temp = JSON.parse(isdashboardScreenerSuccess[i][headers[j]]);
            testArr.push(temp?.year_low || '--');
          } else {
            testArr.push(isdashboardScreenerSuccess[i][headers[j]]);
          }
        }
        tableData.push(testArr);
      }
      setStocksDict(tableData);
      setStockTableData(tableData.slice(0, rowsPerPage));
    } catch (error) {
      console.log({error});
    }
  };

  const handleSortColumn = (data: string) => {
    console.log('DATA', data);
    if (!['prev_candlestick', 'curr_candlestick'].includes(data)) {
      setSorteeCol(data);
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else {
        setSortDirection('asc');
      }
      dispatch(
        sortData({
          response: isdashboardScreenerSuccess,
          column: data,
          direction: sortDirection,
          screenerData: isScreenerSaveData,
        }),
      );
    }
  };
  const handleFilterColumn = (value: string, type: string) => {
    setIsPrevPatternModal(false);
    setisClicked(false);
    setisPrevClicked(false);
    setModalVisible(false);
    setFilteredData(data);
    setPatternFilteredData(isPrevData);
    setSearchTerm('');
    setPrevSearchTerm('');
    setCandlestickPatterns(prevState => {
      return {
        ...prevState,
        [type]: value,
      };
    });

    dispatch(
      filterData({
        response: isScreenerSaveData,
        // pattern: candlestickPatterns,
        pattern: {...candlestickPatterns, [type]: value},
      }),
    );
  };
  const handleAlertSubscribe = async (data: any) => {
    const temp = isdashboardScreenerSuccess.findIndex((item: any) => item?.symbol === data[0]);
    await setActivePrice(isdashboardScreenerSuccess[temp]?.CMP);
    setActiveSymbol(data);
    setShowPriceDialog(true);
  }; 
  const Getdropdown = ({setSelectedFilters, oper_type, value_type, open_value}) => {
    return (
      <View
        style={{
          width: '80%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'white',
        }}>
        <View style={{width: '60%'}}>
          <DropDownElement
            data={operatorsArray}
            height={350}
            onSelect={value => {
              setSelectedFilters(prev => {
                return {
                  ...prev,
                  [value_type]: value.value,
                };
              });
            }}
          />
        </View>
        <View
          style={{
            width: '30%',
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: 'white',
            padding: 5,
          }}>
          <TouchableOpacity>
            <TextInput
              style={{
                backgroundColor: 'white',
                fontSize: 15,
                fontWeight: '500',
                color: 'black',
              }}
              placeholder="0"
              value={open_value}
              onChangeText={value =>
                setSelectedFilters(prev => {
                  return {
                    ...prev,
                    [value_type]: value.value,
                  };
                })
              }
            />
          </TouchableOpacity>
          <View style={{marginLeft: 10}}>
            <TouchableOpacity onPress={incrementCounter}>
              <Text>+</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={decrementCounter}>
              <Text>-</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };
  const getCellContent = (rowIndex: number, rowData: any, item: string) => {
    if (rowIndex === 0) {
      return (
        <>
          {rowData[item]?.buyprice ? (
            <>
              <Text style={[styles.text, {textAlign: 'right', color: COLORS.Binance_green}]}>
                {rowData[item]?.recommendation}
              </Text>
              <Text style={[styles.text, {textAlign: 'right', color: COLORS.Binance_green}]}>
                {rowData[item]?.buyprice || '---'}
              </Text>
              <Text style={[styles.text, {textAlign: 'right'}]}>
                {formatDate(rowData[item]?.date)}
              </Text>
            </>
          ) : (
            <>
              {rowData[item]?.sellprice ? (
                <>
                  <Text style={[styles.text, {textAlign: 'right', color: COLORS.Binance_red}]}>
                    {rowData[item]?.recommendation}
                  </Text>
                  <Text style={[styles.text, {textAlign: 'right', color: COLORS.Binance_red}]}>
                    {rowData[item]?.sellprice || '---'}
                  </Text>
                  <Text style={[styles.text, {textAlign: 'right'}]}>
                    {formatDate(rowData[item]?.date)}
                  </Text>
                </>
              ) : null}
            </>
          )}
        </>
      );
    } else if (rowIndex === 1) {
      return (
        <>
          <Text style={[styles.text, {textAlign: 'right'}]}>
            {rowData[item]?.high || rowData[item]?.low}
          </Text>
          <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
            <Image
              source={rowData[item]?.color === 'red' ? IMAGES.Down_Arrow : IMAGES.Up_Arrow}
              style={[styles.ArrowIcon, {tintColor: rowData[item]?.color}]}
            />
            <Text style={[styles.text, {textAlign: 'right', color: COLORS.Binance_green}]}>
              {rowData[item]?.pct}
            </Text>
          </View>
        </>
      );
    } else if (rowIndex === 3) {
      return (
        <>
          <Text
            style={[
              styles.text,
              {
                textAlign: [9, 10].includes(rowIndex) ? 'left' : 'center',
                color: rowData?.pChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
              },
            ]}>
            {rowData?.pChange || '---'}
            {rowData?.pChange && '%'}
          </Text>
        </>
      );
    } else if (rowIndex === 4) {
      return (
        <>
          <Text style={[styles.text]}>{rowData?.volume}</Text>
          <Text
            style={[
              styles.text,
              {
                textAlign: [9, 10].includes(rowIndex) ? 'left' : 'center',
                color: rowData?.pvolumeChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
              },
            ]}>
            {parseFloat(rowData?.pvolumeChange) || '---'}
            {rowData?.pvolumeChange && '%'}
          </Text>
        </>
      );
    } else if (rowIndex === 5) {
      let volObject = JSON.parse(rowData[item]);
      return (
        <>
          <Text style={[styles.text]}>{volObject?.volume}</Text>
          <Text
            style={[
              styles.text,
              {
                textAlign: [9, 10].includes(rowIndex) ? 'left' : 'center',
                color: volObject?.volume_pcnt >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
              },
            ]}>
            {volObject?.volume_pcnt?.toString() || '---'}
            {volObject?.volume_pcnt && '%'}
          </Text>
        </>
      );
    } else if (rowIndex === 6) {
      let volObject = JSON.parse(rowData[item]);
      return (
        <>
          <Text style={[styles.text]}>{rowData?.ten_days_avgVolume}</Text>
          <Text
            style={[
              styles.text,
              {
                textAlign: [9, 10].includes(rowIndex) ? 'left' : 'center',
                color:
                  rowData?.ten_days_avg_pChange >= 0 ? COLORS.Binance_green : COLORS.Binance_red,
              },
            ]}>
            {rowData?.ten_days_avg_pChange || CONSTANT_TEXT.BLANK_FIELD}
            {rowData?.ten_days_avg_pChange && '%'}
          </Text>
        </>
      );
    } else if (rowIndex === 7) {
      return (
        <>
          <Text style={[styles.text, {textAlign: [9, 10].includes(rowIndex) ? 'left' : 'center'}]}>
            {rowData?.volume_greatest}
            {rowData?.volume_greatest > 0 ? CONSTANT_TEXT.DAYS_AGO : CONSTANT_TEXT.DAY_AGO}
          </Text>
        </>
      );
    } else if (rowIndex === 10) {
      return (
        <>
          <Text style={[styles.text]}>{rowData?.open}</Text>
          <Text
            style={[
              styles.text,
              {color: rowData?.open_gap_pcnt >= 0 ? COLORS.Binance_green : COLORS.Binance_red},
            ]}>
            {rowData?.open_gap_pcnt}
            {'%'}
          </Text>
        </>
      );
    } else if (rowIndex === 14) {
      let temp = JSON.parse(rowData[item]);
      return (
        <>
          <Text style={[styles.text, {textAlign: [9, 10].includes(rowIndex) ? 'left' : 'center'}]}>
            {temp?.year_high || CONSTANT_TEXT.BLANK_FIELD}
          </Text>
          <Text style={[styles.text]}>
            {temp?.year_high_gap_pcnt || CONSTANT_TEXT.BLANK_FIELD}
            {temp?.year_high_gap_pcnt > 0 && '%'}
          </Text>
          <Text style={[styles.text]}>
            {temp?.year_high_day_ago}
            {temp?.year_high_day_ago >= 0 ? CONSTANT_TEXT.DAYS_AGO : CONSTANT_TEXT.BLANK_FIELD}
          </Text>
        </>
      );
    } else if (rowIndex === 15) {
      let temp = JSON.parse(rowData[item]);
      return (
        <>
          <Text style={[styles.text, {textAlign: [9, 10].includes(rowIndex) ? 'left' : 'center'}]}>
            {temp?.year_low || '---'}
          </Text>
          <Text style={[styles.text]}>
            {temp?.year_low_gap_pcnt || CONSTANT_TEXT.BLANK_FIELD}
            {temp?.year_low_gap_pcnt && '%'}
          </Text>
          <Text style={[styles.text]}>
            {temp?.year_low_day_ago}
            {temp?.year_low_day_ago >= 0 ? CONSTANT_TEXT.DAYS_AGO : CONSTANT_TEXT.BLANK_FIELD}
          </Text>
        </>
      );
    } else {
      return (
        <Text style={[styles.text, {textAlign: [8, 9].includes(rowIndex) ? 'center' : 'center'}]}>
          {rowData[item]}
        </Text>
      );
    }
  };

  const onCancelAlert = () => {
    setShowPriceDialog(false);
  };

  const updateAlerts = () => {
    AsyncStorage.getItem('userId').then(userId => {
      dispatch(getAlert({userId}));
    });
  };

  const handleAlertDelete = (symbol: any) => {
    const alertIndex = isGetAlertSuccess.findIndex((item: any) => item.symbol === symbol[0]);
    setActiveSymbol(symbol);
    if (alertIndex > -1) {
      dispatch(deleteAlert({id: isGetAlertSuccess[alertIndex]?.id}));
    }
  };

  const handleAlertEdit = async (symbol: any) => {
    const alertIndex = isGetAlertSuccess.findIndex((item: any) => item.symbol === symbol[0]);
    setActiveSymbol(symbol);
    if (alertIndex > -1) {
      await setDefaultData(isGetAlertSuccess[alertIndex]);
      setShowPriceDialog(true);
    }
  };

  const isAlerted = (symbol: string[]) => {
    const alertIndex = isGetAlertSuccess.findIndex((item: any) => item.symbol === symbol);
    if (alertIndex > -1) {
      return true;
    }
    return false;
  };
  const openModal = () => {
    setisClicked(!isClicked);
    setModalVisible(true);
  };
  const openPrev_Pattern_Modal = () => {
    setisPrevClicked(!isPrevClicked);
    setIsPrevPatternModal(true);
  };
  const ItemComponent = ({item, index}) => {
    console.log('ITEMMM', item);
    return (
      <View>
        <TouchableOpacity
          style={[styles.ItemContainer, {backgroundColor: item.id % 2 === 0 ? '#fff' : '#f5f5f5'}]}
          onPress={value => {
            setSelected(item.value);
            console.log('setSelected0000000', item.value);
            handleFilterColumn(item.value, 'curr_pattern');
          }}>
          <Text style={{color: 'black'}}>{item.label}</Text>
        </TouchableOpacity>
      </View>
    );
  };
  const RenderComponent = ({item}) => {
    console.log('ITEMMM', item);
    return (
      <View>
        <TouchableOpacity
          style={styles.ItemContainer}
          onPress={value => {
            setPrevSelected(item.value);
            console.log('setSelected0000000', item.value);
            handleFilterColumn(item.value, 'prev_pattern');
          }}>
          <Text style={{color: 'black'}}>{item.label}</Text>
        </TouchableOpacity>
      </View>
    );
  };
  useEffect(() => {
    if (searchTerm === '') {
      setFilteredData(data);
    } else {
      const filtered = data.filter(item =>
        item.label.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [data, searchTerm]);
  /////
  useEffect(() => {
    if (prevSearchTerm === '') {
      setPatternFilteredData(isPrevData);
    } else {
      const filtered = data.filter(item =>
        item.label.toLocaleLowerCase().includes(prevSearchTerm.toLocaleLowerCase()),
      );
      setPatternFilteredData(filtered);
    }
  }, [isPrevData, prevSearchTerm]);

  const handleSearch = text => {
    setSearchTerm(text);
  };
  const prev_pattern_Search = text => {
    setPrevSearchTerm(text);
  };
  const handleInputChange = txt => {
    console.log(txt, '=============');
    // setSelectedFilters(prev => {
    //   return {
    //     ...prev,
    //     close_open_pct_operator: '',
    //     close_open_pct_value: '',
    //   };
    // });
    // setCounter(txt);
  };
  const decrementCounter = () => {
    console.log('counter');
    setCounter(counter - 1);
  };
  const incrementCounter = () => {
    setCounter(counter + 1);
  };

  // const filteredTableFeed = isScreenerSaveData?.filter(item => {
  //   // if (!item?.open_gap_pcnt || !item?.year_high) {
  //   //   return true;
  //   // }
  //   // the below toggle values would be either true or false, it will be true by default.
  //   // calcOperatorValues takes 3 arguments (value1, operator, value2)
  //   const closeOpenPct_Toggle = calcOperatorValues(
  //     item?.open_gap_pcnt,
  //     close_open_pct_operator,
  //     close_open_pct_value,
  //   );
  //   const fiftyTwoWeeksHighPcnt = JSON.parse(item?.year_high)?.year_high_gap_pcnt;
  //   const fiftyTwoWeeksHighToggle = calcOperatorValues(
  //     fiftyTwoWeeksHighPcnt,
  //     fiftytwo_weeks_high_operator,
  //     fiftytwo_weeks_high_value,
  //   );
  //   const fiftyTwoWeeksLowPcnt = JSON.parse(item?.year_low)?.year_low_gap_pcnt;
  //   const fiftyTwoWeeksLowToggle = calcOperatorValues(
  //     fiftyTwoWeeksLowPcnt,
  //     fiftytwo_weeks_low_operator,
  //     fiftytwo_weeks_low_value,
  //   );
  //   // ALLPRICE, BUYPRICE & SELL PRICE FILTERING
  //   const date_toggle =
  //     recommendation_filter === 'All'
  //       ? true
  //       : item.recommended?.recommendation === recommendation_filter;
  //   return (
  //     (item?.previous_pattern === previous_pattern ||
  //       !previous_pattern ||
  //       previous_pattern === '') &&
  //     (item.pattern === current_pattern || !current_pattern || current_pattern === '') &&
  //     closeOpenPct_Toggle &&
  //     fiftyTwoWeeksHighToggle &&
  //     fiftyTwoWeeksLowToggle &&
  //     date_toggle
  //   );
  // });

  return (
    <View style={styles.container}>
      {/* Left Column */}
      {showPriceDialog ? (
        <PriceAlertPopup
          isVisible={showPriceDialog}
          onCancel={onCancelAlert}
          symbol={activeSymbol}
          defaultPrice={activePrice}
          defaultData={defaultData}
        />
      ) : null}
      {0 == 1 ? (
        <Spinner
          visible={true}
          textContent={'Loading...'}
          textStyle={styles.spinnerTextStyle}
          overlayColor="red"
        />
      ) : (
        <>
          <View style={styles.tableContainer}>
            <View style={styles.leftCol}>
              {/* Blank Cell */}
              <TouchableWithoutFeedback onPress={() => handleSortColumn('symbol')}>
                <View style={styles.blankCell}>
                  <Text style={{color: '#000', fontFamily: 'Montreal-Light'}}>Symbol</Text>
                  <Image
                    resizeMode="contain"
                    style={[styles.sortIcon, {tintColor: '#000'}]}
                    source={
                      sortDirection === 'asc' && sorteeCol === 'symbol'
                        ? IMAGES.Down_Arrow
                        : IMAGES.Up_Arrow
                    }
                  />
                </View>
              </TouchableWithoutFeedback>
              {/* Left Container : scroll synced */}
              <ScrollView
                ref={leftRef}
                style={styles.mainScroll}
                scrollEnabled={false}
                showsVerticalScrollIndicator={false}>
                {isdashboardScreenerSuccess.length === 0 ? (
                  <View style={{width: '100%', alignItems: 'center'}}>
                    <Text style={styles.noDataLabel}>{''}</Text>
                  </View>
                ) : (
                  <Table>
                    {assetDict.map((rowData: any, index: number) => (
                      <View
                        key={index}
                        style={[
                          styles.row,
                          {backgroundColor: index % 2 === 0 ? '#fff' : '#f5f5f5'},
                        ]}>
                        <View
                          style={[
                            styles.cell,
                            {
                              width: 100,
                              position: 'relative',
                              flexDirection: 'row',
                            },
                          ]}>
                          <Text
                            style={[
                              styles.text,
                              {
                                textAlign: 'left',
                                marginLeft: 5,
                                marginTop: 30,
                                flex: 1,
                                flexWrap: 'wrap',
                              },
                            ]}>
                            {rowData[0]}
                          </Text>
                          <View
                            style={{
                              position: 'absolute',
                              bottom: 0,
                              width: '85%',
                              flexDirection: 'row',
                              justifyContent: 'flex-end',
                              alignItems: 'center',
                              left: 0,
                            }}>
                            {isAlerted(rowData[0]) ? (
                              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                <TouchableWithoutFeedback onPress={() => handleAlertEdit(rowData)}>
                                  <Image
                                    alt=""
                                    resizeMode="contain"
                                    style={[styles.alertIcon, {margin: 5, width: 25, height: 25}]}
                                    source={require('../../assets/edit-notification.png')}
                                  />
                                </TouchableWithoutFeedback>
                                <TouchableWithoutFeedback
                                  onPress={() => handleAlertDelete(rowData)}>
                                  <Image
                                    alt=""
                                    resizeMode="contain"
                                    style={[styles.alertIcon, {margin: 5, tintColor: 'red'}]}
                                    source={require('../../assets/kill-notification.png')}
                                  />
                                </TouchableWithoutFeedback>
                              </View>
                            ) : (
                              <TouchableWithoutFeedback
                                onPress={() => handleAlertSubscribe(rowData)}>
                                <Image
                                  alt=""
                                  resizeMode="contain"
                                  style={[styles.alertIcon, {margin: 5}]}
                                  source={
                                    selectedSymbol === rowData[0]
                                      ? require('../../assets/bell-ring.png')
                                      : require('../../assets/bell.png')
                                  }
                                />
                              </TouchableWithoutFeedback>
                            )}
                          </View>
                        </View>
                      </View>
                    ))}
                  </Table>
                )}
              </ScrollView>
            </View>
            {/* Right Column */}
            <View style={styles.rightCol}>
              <ScrollView horizontal={true} bounces={false}>
                {stocksDict.length > 0 ? (
                  <View>
                    {/* Right Column Tabs -> sell/buy */}
                    <ScrollView horizontal>
                      {stockTable.tableHead.map((item, index) => (
                        <TouchableWithoutFeedback
                          key={`stock${index}`}
                          onPress={() => handleSortColumn(item.col)}>
                          <View
                            style={[
                              styles.head,
                              styles.tableHeader,
                              {
                                width: stockTable.widthArr[index],
                                backgroundColor: [0, 1, 2].includes(index) ? '#f5f5f5' : '#CCCCCC',
                                borderTopRightRadius: item.label === '52 weeks low' ? 10 : 0,
                              },
                            ]}>
                            <View style={{flexDirection: 'row'}}>
                              <Text
                                style={[
                                  styles.text,
                                  {
                                    color: [0, 1, 2].includes(index) ? '#000' : '#000',
                                    fontSize: 14,
                                  },
                                ]}>
                                {item.label}
                              </Text>

                              {index == 0 && (
                                <TouchableOpacity
                                  onPress={() => handleSortColumn('sell_date')}
                                  style={{
                                    backgroundColor: COLORS.gray,
                                    alignSelf: 'center',
                                    padding: 2,
                                    borderRadius: 5,
                                    marginHorizontal: 5,
                                  }}>
                                  <Text>Sell</Text>
                                </TouchableOpacity>
                              )}

                              {index == 0 && (
                                <TouchableOpacity
                                  onPress={() => handleSortColumn('buy_date')}
                                  style={{
                                    backgroundColor: COLORS.gray,
                                    alignSelf: 'center',
                                    padding: 2,
                                    borderRadius: 5,
                                  }}>
                                  <Text>Buy</Text>
                                </TouchableOpacity>
                              )}
                              {index !== 0 && index !== 8 && index !== 9 && (
                                <Image
                                  alt=""
                                  resizeMode="contain"
                                  style={[
                                    styles.sortIcon,
                                    // {tintColor: [0, 1, 2].includes(index) ? '#000' : '#000'},
                                    {
                                      tintColor:
                                        sortDirection === 'asc' && sorteeCol === item.col
                                          ? COLORS.Binance_red
                                          : COLORS.Binance_green,
                                    },
                                  ]}
                                  source={
                                    sortDirection === 'asc' && sorteeCol === item.col
                                      ? IMAGES.Down_Arrow
                                      : IMAGES.Up_Arrow
                                  }
                                />
                              )}
                            </View>
                            {index == 8 && (
                              <View style={{width: '90%'}}>
                                <View
                                  style={{
                                    width: '100%',
                                    backgroundColor: COLORS.White,
                                    padding: FixedValue.CONSTANT_VALUE_7,
                                  }}>
                                  <TouchableOpacity
                                    style={{
                                      height: FixedValue.CONSTANT_VALUE_20,
                                      borderColor: COLORS.gray,
                                      borderWidth: FixedValue.CONSTANT_VALUE_1,
                                      paddingLeft: FixedValue.CONSTANT_VALUE_8,
                                      backgroundColor: COLORS.White,
                                      flexDirection: 'row',
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                    }}
                                    activeOpacity={0.8}
                                    onPress={openPrev_Pattern_Modal}>
                                    <Text style={{color: 'black'}}>{prevSelected}</Text>
                                    <View>
                                      <Image
                                        alt=""
                                        resizeMode="contain"
                                        style={[
                                          styles.sortIcon,
                                          {
                                            tintColor: 'black',
                                          },
                                        ]}
                                        source={isPrevClicked ? IMAGES.Down_Arrow : IMAGES.Up_Arrow}
                                      />
                                    </View>
                                  </TouchableOpacity>
                                  <Modal
                                    visible={isprevPatternModal}
                                    animationType="slide"
                                    transparent>
                                    <TouchableOpacity
                                      onPress={() => {
                                        setIsPrevPatternModal(false);
                                      }}
                                      style={{
                                        flex: 1,
                                        backgroundColor: 'rgba(0,0,0,0.5)',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                      }}>
                                      <View
                                        style={{
                                          width: '70%',
                                          height: '50%',
                                          backgroundColor: '#fff',
                                          borderRadius: 10,
                                          // justifyContent: 'center',
                                          //  alignItems: 'center',
                                        }}>
                                        <TextInput
                                          placeholder="search"
                                          style={styles.searchInputs}
                                          onChangeText={prev_pattern_Search}
                                          value={prevSearchTerm}
                                        />
                                        <FlatList
                                          style={{backgroundColor: '#fff', width: '100%'}}
                                          data={patternFilteredData}
                                          renderItem={({item}) => <RenderComponent item={item} />}
                                          keyExtractor={item => item.id.toString()}
                                        />
                                      </View>
                                    </TouchableOpacity>
                                  </Modal>
                                </View>
                                {/* <DropDownElement
                                  data={candlestick_patterns_arr}
                                  height={400}
                                  onSelect={value => handleFilterColumn(value, 'prev_pattern')}
                                /> */}
                              </View>
                            )}
                            {index == 9 && (
                              <View
                                style={{
                                  width: '90%',
                                  //height: '20%',
                                  backgroundColor: COLORS.White,
                                  padding: FixedValue.CONSTANT_VALUE_7,
                                }}>
                                <TouchableOpacity
                                  style={{
                                    height: FixedValue.CONSTANT_VALUE_20,
                                    borderColor: COLORS.gray,
                                    borderWidth: FixedValue.CONSTANT_VALUE_1,
                                    paddingLeft: FixedValue.CONSTANT_VALUE_8,
                                    backgroundColor: COLORS.White,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                  }}
                                  activeOpacity={0.8}
                                  onPress={openModal}>
                                  <Text style={{color: 'black'}}>{selected}</Text>
                                  <View>
                                    <Image
                                      alt=""
                                      resizeMode="contain"
                                      style={[
                                        styles.sortIcon,
                                        {
                                          tintColor: 'black',
                                        },
                                      ]}
                                      source={isClicked ? IMAGES.Down_Arrow : IMAGES.Up_Arrow}
                                    />
                                  </View>
                                </TouchableOpacity>
                                <Modal visible={modalVisible} animationType="slide" transparent>
                                  <TouchableOpacity
                                    onPress={() => {
                                      setModalVisible(false);
                                    }}
                                    style={{
                                      flex: 1,
                                      backgroundColor: 'rgba(0,0,0,0.5)',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                    }}>
                                    <View
                                      style={{
                                        width: '70%',
                                        height: '50%',
                                        backgroundColor: '#fff',
                                        borderRadius: 10,
                                        // justifyContent: 'center',
                                        //  alignItems: 'center',
                                      }}>
                                      <TextInput
                                        placeholder="search"
                                        style={styles.searchInputs}
                                        onChangeText={handleSearch}
                                        value={searchTerm}
                                      />
                                      <FlatList
                                        style={{backgroundColor: '#fff', width: '100%'}}
                                        data={filteredData}
                                        renderItem={({item}) => (
                                          <ItemComponent item={item} index={index} />
                                        )}
                                        keyExtractor={item => item.id.toString()}
                                      />
                                    </View>
                                  </TouchableOpacity>
                                </Modal>
                              </View>
                            )}
                            {index == 10 && (
                              <View>
                                <Getdropdown
                                  setSelectedFilters={setSelectedFilters}
                                  oper_type="close_open_pct_operator"
                                  value_type="close_open_pct_value"
                                  open_value={selectedFilters.close_open_pct_value}
                                />
                              </View>
                            )}
                            {index == 14 && (
                              <View>
                                <Getdropdown />
                              </View>
                            )}
                            {index == 15 && (
                              <View>
                                <Getdropdown />
                              </View>
                            )}
                            {/* {index == 14 && (
                              <View
                                style={{
                                  width: '90%',
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  backgroundColor: 'white',
                                }}>
                                <View style={{width: '60%'}}>
                                  <DropDownElement
                                    data={operatorsArray}
                                    height={350}
                                    // onSelect={()=>{}}
                                  />
                                </View>
                                <View
                                  style={{
                                    width: '30%',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    backgroundColor: 'white',
                                    padding: 5,
                                  }}>
                                  <TouchableOpacity>
                                    <TextInput
                                      style={{
                                        backgroundColor: 'white',
                                        fontSize: 15,
                                        fontWeight: '500',
                                        color: 'black',
                                      }}
                                      placeholder="0"
                                      value={counter.toString()}
                                      onChangeText={handleInputChange}
                                    />
                                  </TouchableOpacity>

                                  <View style={{marginLeft: 10}}>
                                    <TouchableOpacity onPress={incrementCounter}>
                                      <Text>+</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={decrementCounter}>
                                      <Text>-</Text>
                                    </TouchableOpacity>
                                  </View>
                                </View>
                              </View>
                            )}
                            {index == 15 && (
                              <View
                                style={{
                                  width: '90%',
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  backgroundColor: 'white',
                                }}>
                                <View style={{width: '60%'}}>
                                  <DropDownElement
                                    data={operatorsArray}
                                    height={350}
                                    // onSelect={()=>{}}
                                  />
                                </View>
                                <View
                                  style={{
                                    width: '30%',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    backgroundColor: 'white',
                                    padding: 5,
                                  }}>
                                  <TouchableOpacity>
                                    <TextInput
                                      style={{
                                        backgroundColor: 'white',
                                        fontSize: 15,
                                        fontWeight: '500',
                                        color: 'black',
                                      }}
                                      placeholder="0"
                                      value={counter.toString()}
                                      onChangeText={handleInputChange}
                                    />
                                  </TouchableOpacity>

                                  <View style={{marginLeft: 10}}>
                                    <TouchableOpacity onPress={incrementCounter}>
                                      <Text>+</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={decrementCounter}>
                                      <Text>-</Text>
                                    </TouchableOpacity>
                                  </View>
                                </View>
                              </View>
                            )} */}
                          </View>
                        </TouchableWithoutFeedback>
                      ))}
                    </ScrollView>
                    <ScrollView
                      ref={rightRef}
                      style={styles.dataWrapper}
                      scrollEventThrottle={16}
                      bounces={false}
                      onScroll={e => {
                        const {y} = e.nativeEvent.contentOffset;
                        leftRef.current?.scrollTo({y, animated: false});
                      }}>
                      {isdashboardScreenerSuccess.length === 0 ? (
                        <View style={{width: '100%', alignItems: 'center', height: '100%'}}>
                          <Image
                            source={IMAGES.Alert}
                            style={styles.rightIcon}
                            resizeMode="contain"
                          />
                          <Text style={styles.noDataLabel}>{CONSTANT_TEXT.NO_DATA_FOUNG}</Text>
                        </View>
                      ) : (
                        <Table>
                          {isdashboardScreenerSuccess.map((rowData: any, index: number) => (
                            <View
                              key={`stockTab${index}`}
                              style={[
                                styles.row,
                                {backgroundColor: index % 2 === 0 ? '#fff' : '#f5f5f5'},
                              ]}>
                              {tableHeaders.map((item: any, rowIndex: number) => (
                                <View
                                  key={`tableHead${rowIndex}`}
                                  style={[
                                    styles.cell,
                                    {
                                      width: stockTable.widthArr[rowIndex],
                                      paddingRight: 15,
                                      backgroundColor: [0, 1, 2].includes(rowIndex)
                                        ? '#f5f5f5'
                                        : 'transparent',
                                    },
                                  ]}>
                                  {getCellContent(rowIndex, rowData, item)}
                                </View>
                              ))}
                            </View>
                          ))}
                        </Table>
                      )}
                    </ScrollView>
                  </View>
                ) : null}
              </ScrollView>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    elevation: 10,
  },
  cell: {
    height: '100%',
    justifyContent: 'center',
  },
  tableContainer: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    borderRadius: 10,
  },
  sortIcon: {
    width: 10,
    height: 20,
    marginHorizontal: 5,
  },
  paginationNavIcon: {
    width: 20,
    height: 20,
    tintColor: 'blue',
  },
  leftCol: {
    width: 90,
  },
  rightCol: {
    flex: 1,
    backgroundColor: 'white',
  },
  blankCell: {
    height: 57,
    backgroundColor: '#CCCCCC',
    borderBottomColor: borderColor,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderTopLeftRadius: 10,
  },
  tableStyle: {
    borderWidth: 1,
    borderColor,
  },
  slidingTable: {borderWidth: 1, borderColor},
  head: {height: 60, textAlign: 'center', fontWeight: '400'},
  wrapper: {flexDirection: 'row'},
  title: {flex: 1, backgroundColor: '#f6f8fa'},
  row: {height: 90, flexDirection: 'row'},
  text: {
    textAlign: 'center',
    color: '#000',
    fontSize: 15, //10
    fontFamily: 'Montreal-Light',
  },
  dataWrapper: {marginTop: -1},
  mainScroll: {
    flex: 1,
    backgroundColor: 'white',
    borderRightWidth: 1,
    borderColor: 'silver',
  },
  tableHeader: {
    height: 65,
    justifyContent: 'center',
    //flexDirection: 'row',
    alignItems: 'center',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  paginationSet: {
    flexDirection: 'row',
  },
  paginationItemBox: {
    height: 30,
    width: 30,
    borderColor: 'gray',
    borderWidth: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerTextStyle: {
    color: 'white',
  },
  alertIcon: {
    width: 20,
    height: 20,
  },
  ArrowIcon: {
    width: 10,
    height: 10,
    marginHorizontal: 5,
  },
  rightIcon: {
    width: 50,
    height: 50,
    tintColor: '#CCCCCC',
  },
  noDataLabel: {
    color: '#CCCCCC',
    fontFamily: 'Montreal-Light',
    fontSize: 16,
  },
  ItemContainer: {
    // width: '85%',
    height: 50,
    padding: 15,
    // borderBottomWidth: 2,
    // borderBottomColor: 'Black',
    //alignSelf: 'center',
    // justifyContent: 'center',
  },
  searchInputs: {
    width: '90%',
    height: 30,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'gray',
    alignSelf: 'center',
    marginTop: 20,
    paddingLeft: 15,
    color: 'black',
  },
});
