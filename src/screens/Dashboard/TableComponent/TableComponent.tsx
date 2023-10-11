import React, {useEffect, useRef, useState} from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableWithoutFeedback,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Linking,
  Platform,
} from 'react-native';
import {Table} from 'react-native-table-component';
import {useSelector, useDispatch} from 'react-redux';
import {deleteAlert, getAlert} from '../../../apis/Onboarding/authenticationSlice';
import {
  dashboardScreener,
  filterData,
  setCurrentPage,
  sortData,
} from '../../../apis/Onboarding/dashboardScreenerSlice';
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PriceAlertPopup from '../../../Components/PriceAlertModal';
import {COLORS} from '../../../Constants/enums/colorsEnum';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {CONSTANT_TEXT} from '../../../Constants/enums/constantText';
import DropDownElement from '../DropDownElement';
import {FixedValue} from '../../../Constants/enums/numberEnum';
import styles from './style';
import {
  candlestick_patterns_arr,
  operatorsArray,
  tableHeaders,
  stockTable,
  formatDate,
  Suggestiondata,
} from './utils';
import {setSelectedFilters} from '../../../apis/Onboarding/selectedFiltersSlice';
import WatchlistPopup from '../../../Components/WatchlistModal/WatchlistModal';
import CustomModal from './HeaderModalDetail';
import FONTS from '../../../Constants/enums/Fonts';
import {normalizeFont, scaleHeight, scaleWidth} from '../../../Constants/enums/Dimensions';
import {useIsFocused} from '@react-navigation/native';
interface TableComponentProps {
  isdashboardScreenerSuccess: any;
  isScreenerSaveData: any; // You should replace 'any' with the actual type for this prop
  // DData: any;
  // totalPages: any;
  // currentPage: any;
  tableStocksData: any;
  setTableStockeData: any;
  noDataFound: boolean;
  // selectedStockCategory: any;
  // setSelectedStockCategory: any;
  selectData: any;
}
interface SuggestionData {
  address: string;
  link: string;
}
const TableComponent: React.FC<TableComponentProps> = ({
  isdashboardScreenerSuccess,
  isScreenerSaveData,
  // DData,
  // totalPages,
  // currentPage,
  tableStocksData,
  setTableStockeData,
  noDataFound,
  // selectedStockCategory,
  // setSelectedStockCategory,
  selectData,
}) => {
  // export default function TableComponent() {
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
  const [symbolId, setSymbolId] = useState<number>();
  const [selectedSymbol, setSelectedSymbol] = useState<string>('');
  const [assetList, setAssetList] = useState<any>([]);
  const [assetDict, setAssetDict] = useState<any>([]);
  const [defaultData, setDefaultData] = useState<any>(null);
  const [activePrice, setActivePrice] = useState<any>('');
  const authenticationData = useSelector((state: any) => state.authentication);
  const {isGetAlertSuccess, isdeleteAlertSuccess} = authenticationData;
  const [isClicked, setisClicked] = useState(false); // use for down and up arrow in current pattern
  const [modalVisible, setModalVisible] = useState(false);
  const [data, setData] = useState(candlestick_patterns_arr);
  const [filteredData, setFilteredData] = useState(data);
  const [searchTerm, setSearchTerm] = useState('');
  //Previous pattern
  const [isPrevClicked, setisPrevClicked] = useState(false); /// use for down arrow in previous pattern
  const [isprevPatternModal, setIsPrevPatternModal] = useState(false);
  const [isPrevData, setPrevData] = useState(candlestick_patterns_arr);
  ///search and filer or previous pattern
  const [patternFilteredData, setPatternFilteredData] = useState(isPrevData);
  const [prevSearchTerm, setPrevSearchTerm] = useState('');
  ///open watchlist
  const [showWatchlist, setShowWatchlist] = useState<boolean>(false);
  const [symbol_name, setSymbol_name] = useState<number>();
  const [showContent, setShowContent] = useState<boolean>(); // use to show the remove from watchlist box
  /////
  // const [tableStocksData, setTableStockeData] = useState(isdashboardScreenerSuccess);
  const [headermodalVisible, setHeaderModalVisible] = useState<boolean>(false);
  const [headerIcon, setHeaderIcon] = useState<SuggestionData | null>(null);
  const isFocused = useIsFocused(); // Get the focused state

  ///// for filter all dropdown data state
  useEffect(() => {
    const fetchSelectedFilters = async () => {
      try {
        const storedFilters = await AsyncStorage.getItem('selected_Filters');
        if (storedFilters) {
          setSelectedFilters(JSON.parse(storedFilters));
        }
      } catch (error) {
        console.log('Error retrieving selected filters:', error);
      }
    };

    fetchSelectedFilters();
  }, []);
  const selectedFilters = useSelector((state: any) => state.selectedFilters);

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

  useEffect(() => {
    storeSelectedFilters();
  }, [selectedFilters]);

  //// use to store the the filters data in async storage
  const storeSelectedFilters = async () => {
    try {
      await AsyncStorage.setItem('selected_Filters', JSON.stringify(selectedFilters));
    } catch (error) {
      console.log('Error storing selected filters:::', error);
    }
  };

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

  const formatTableData = () => {
    try {
      setActivePage(1);
      const headers = [
        // 'previous_recommendation',
        'previous_recommendation',
        'previous_recommendation',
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
            if (isdashboardScreenerSuccess[i].previous_recommendation.buyprice) {
              testArr.push(isdashboardScreenerSuccess[i][headers[j]].date);
            } else {
              testArr.push('--');
            }
          } else if (j === 1) {
            if (isdashboardScreenerSuccess[i].previous_recommendation.sellprice) {
              testArr.push(isdashboardScreenerSuccess[i][headers[j]].date);
            } else {
              testArr.push('--');
            }
          } else if (j === 2) {
            testArr.push(isdashboardScreenerSuccess[i][headers[j]].pct);
          } else if (j === 6) {
            // console.log('');
          } else if (j === 7) {
            // console.log('');
          } else if (j === 9 || j === 10) {
            // console.log('');
          } else if (j === 14) {
            // console.log('');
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
    if (!['prev_candlestick', 'curr_candlestick'].includes(data)) {
      setSorteeCol(data);
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else {
        setSortDirection('asc');
      }
      sortData(tableStocksData, data, sortDirection, isScreenerSaveData);
    }
  };
  const sortData = (response, column, direction, screenerData) => {
    // const {
    //   payload: {response, column, direction, screenerData},
    // } = action;
    if (column === 'symbol') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          if (a.symbol < b.symbol) {
            return -1;
          }
          if (a.symbol > b.symbol) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          if (a.symbol < b.symbol) {
            return 1;
          }
          if (a.symbol > b.symbol) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'All') {
      let temp = [...screenerData];
      if (direction === 'asc') {
        temp.sort((a, b) => {
          let date1 = new Date(a.previous_recommendation?.date);
          let date2 = new Date(b.previous_recommendation?.date);
          if (date1 < date2) {
            return -1;
          } else if (date1 > date2) {
            return 1;
          } else {
            return 0;
          }
        });
      } else {
        temp.sort((a, b) => {
          let date1 = new Date(a.previous_recommendation?.date);
          let date2 = new Date(b.previous_recommendation?.date);
          if (date1 < date2) {
            return 1;
          } else if (date1 > date2) {
            return -1;
          } else {
            return 0;
          }
        });
      }
      setTableStockeData(temp);
    } else if (column === 'buy_date') {
      let temp = [...screenerData];
      console.log('Buy_response', screenerData);
      const buypricesArray = temp.filter(item => item.previous_recommendation?.buyprice);
      if (direction === 'asc') {
        buypricesArray.sort((a, b) => {
          let date1 = new Date(a.previous_recommendation?.date);
          let date2 = new Date(b.previous_recommendation?.date);
          if (date1 < date2) {
            return -1;
          } else if (date1 > date2) {
            return 1;
          } else {
            return 0;
          }
        });
      } else {
        buypricesArray.sort((a, b) => {
          let date1 = new Date(a.previous_recommendation?.date);
          let date2 = new Date(b.previous_recommendation?.date);
          if (date1 < date2) {
            return 1;
          } else if (date1 > date2) {
            return -1;
          } else {
            return 0;
          }
        });
      }
      setTableStockeData(buypricesArray);
    } else if (column === 'sell_date') {
      let temp = [...screenerData];
      const sellpricesArray = temp.filter(item => item.previous_recommendation?.sellprice);
      if (direction === 'asc') {
        sellpricesArray.sort((a, b) => {
          let date1 = new Date(a.previous_recommendation?.date);
          let date2 = new Date(b.previous_recommendation?.date);
          if (date1 < date2) {
            return -1;
          } else if (date1 > date2) {
            return 1;
          } else {
            return 0;
          }
        });
      } else {
        sellpricesArray.sort((a, b) => {
          let date1 = new Date(a.previous_recommendation?.date);
          let date2 = new Date(b.previous_recommendation?.date);
          if (date1 < date2) {
            return 1;
          } else if (date1 > date2) {
            return -1;
          } else {
            return 0;
          }
        });
      }
      setTableStockeData(sellpricesArray);
    } else if (column === 'hi_low_gain_pct') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.previous_recommendation?.pct);
          const num2 = parseFloat(b.previous_recommendation?.pct);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.previous_recommendation?.pct);
          const num2 = parseFloat(b.previous_recommendation?.pct);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'curr_price') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.close);
          const num2 = parseFloat(b.close);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.close);
          const num2 = parseFloat(b.close);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'price_pct_change') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.pChange);
          const num2 = parseFloat(b.pChange);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.pChange);
          const num2 = parseFloat(b.pChange);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'vol_pct') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.pvolumeChange);
          const num2 = parseFloat(b.pvolumeChange);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.pvolumeChange);
          const num2 = parseFloat(b.pvolumeChange);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'seven_days_vol_total') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(JSON.parse(a.week_volume_compare)?.volume_pcnt);
          const num2 = parseFloat(JSON.parse(b.week_volume_compare)?.volume_pcnt);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(JSON.parse(a.week_volume_compare)?.volume_pcnt);
          const num2 = parseFloat(JSON.parse(b.week_volume_compare)?.volume_pcnt);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'seven_days_avg_vol') {
      //10 days avg volume
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.ten_days_avg_pChange); //string data type
          const num2 = parseFloat(b.ten_days_avg_pChange);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.ten_days_avg_pChange);
          const num2 = parseFloat(b.ten_days_avg_pChange);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'vol_greatest_open') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = a.volume_greatest; /// datatype is in number format
          const num2 = b.volume_greatest;
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = a.volume_greatest;
          const num2 = b.volume_greatest;
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'open') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.open); ///open_gap_pcnt is in number format
          const num2 = parseFloat(b.open); ///number datatype
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.open); ///parsefloat use for string data type
          const num2 = parseFloat(b.open);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'high') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.high); //string format
          const num2 = parseFloat(b.high);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.high);
          const num2 = parseFloat(b.high);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'low') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.low);
          const num2 = parseFloat(b.low);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.low);
          const num2 = parseFloat(b.low);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'close') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.close);
          const num2 = parseFloat(b.close);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(a.close);
          const num2 = parseFloat(b.close);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'fiftytwo_week_high') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(JSON.parse(a.year_high)?.year_high_gap_pcnt);
          const num2 = parseFloat(JSON.parse(b.year_high)?.year_high_gap_pcnt);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(JSON.parse(a.year_high)?.year_high_gap_pcnt);
          const num2 = parseFloat(JSON.parse(b.year_high)?.year_high_gap_pcnt);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    } else if (column === 'fiftytwo_week_low') {
      let temp = [...response];
      if (direction === 'asc') {
        temp.sort(function (a, b) {
          const num1 = parseFloat(JSON.parse(a.year_low)?.year_low_gap_pcnt);
          const num2 = parseFloat(JSON.parse(b.year_low)?.year_low_gap_pcnt);
          if (num1 < num2) {
            return -1;
          }
          if (num1 > num2) {
            return 1;
          }
          return 0;
        });
      } else {
        temp.sort(function (a, b) {
          const num1 = parseFloat(JSON.parse(a.year_low)?.year_low_gap_pcnt);
          const num2 = parseFloat(JSON.parse(b.year_low)?.year_low_gap_pcnt);
          if (num1 < num2) {
            return 1;
          }
          if (num1 > num2) {
            return -1;
          }
          return 0;
        });
      }
      setTableStockeData(temp);
    }
  };

  // const fetchData = page => {
  //   console.log('PAGE=====', page);
  //   console.log('totalPages=====', totalPages);
  //   if (page <= totalPages) {
  //     AsyncStorage.getItem('userId')
  //       .then(userid => {
  //         return dispatch(
  //           dashboardScreener({
  //             segment: DData?.segment,
  //             sector: DData?.sector,
  //             userid: userid,
  //             timeframe: DData?.timeframe,
  //             page_no: page, // Pass the current page
  //             per_page: 20,
  //           }),
  //         );
  //       })
  //       .then(() => {
  //         dispatch(setCurrentPage(page)); // Update the current page
  //       })
  //       .catch(e => {
  //         console.log('error', e);
  //       });
  //   }
  // };
  // const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
  //   // const paddingToBottom = 20;
  //   const paddingToBottom = 20;
  //   return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
  // };
  const handleAlertSubscribe = async (data: any, symbol_id: number) => {
    const temp = isdashboardScreenerSuccess.findIndex((item: any) => item?.symbol === data);
    await setActivePrice(isdashboardScreenerSuccess[temp]?.CMP);
    setActiveSymbol(data);
    setSymbolId(symbol_id);
    setShowPriceDialog(true);
  };
  const handleonChange = (txt, value_type) => {
    dispatch(
      setSelectedFilters({
        value: txt,
        filter_type: value_type,
      }),
    );
  };
  const Getdropdown = ({
    oper_type,
    oper_value,
    value_type,
    input_value,
  }: {
    oper_type: string;
    oper_value: string;
    value_type: string;
    input_value: string;
  }) => {
    return (
      <View
        style={{
          width: '90%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          // alignItems: 'center',
          // backgroundColor: 'white',
        }}>
        <View style={{width: '50%', backgroundColor: 'white'}}>
          <DropDownElement
            data={operatorsArray}
            height={350}
            value={oper_value}
            onSelect={value => handleFilterData(value.value, oper_type)}
          />
        </View>
        <View
          style={{
            width: '50%',
            flexDirection: 'row',
            // alignItems: 'center',
          }}>
          <TouchableOpacity>
            <TextInput //use for counter
              style={{
                fontSize: 10,
                fontWeight: '500',
                color: 'black',
                alignSelf: 'center',
                paddingLeft: 5,
              }}
              placeholderTextColor="black"
              value={input_value}
              onChangeText={txt => handleonChange(txt, value_type)}
              maxLength={4}
            />
          </TouchableOpacity>
          <View style={{marginLeft: 10, flexDirection: 'row'}}>
            <TouchableOpacity onPress={() => incrementCounter(value_type, input_value)}>
              <Image source={IMAGES.increment} style={{height: 20, width: 20}} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => decrementCounter(value_type, input_value)}
              style={{marginLeft: 3}}>
              <Image source={IMAGES.decrement} style={{height: 20, width: 20}} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const handleFilterData = (value: string, oper_type: string) => {
    dispatch(
      setSelectedFilters({
        value: value,
        filter_type: oper_type,
      }),
    );
  };
  const handleFilterColumn = (value: string, pattern_value: string) => {
    setIsPrevPatternModal(false);
    setisClicked(false);
    setisPrevClicked(false);
    setModalVisible(false);
    setFilteredData(data);
    setPatternFilteredData(isPrevData);
    setSearchTerm('');
    setPrevSearchTerm('');

    dispatch(
      setSelectedFilters({
        value: value,
        filter_type: pattern_value,
      }),
    );
  };
  let filteredTableFeed =
    tableStocksData &&
    tableStocksData?.filter(item => {
      // if (!item?.open_gap_pcnt || !item?.year_high) {
      //   return true;
      // }
      const closeOpenPct_Toggle = calcOperatorValues(
        item?.open_gap_pcnt,
        close_open_pct_operator,
        close_open_pct_value,
      );
      const fiftyTwoWeeksHighPcnt = JSON.parse(item?.year_high)?.year_high_gap_pcnt;
      const fiftyTwoWeeksHighToggle = calcOperatorValues(
        fiftyTwoWeeksHighPcnt,
        fiftytwo_weeks_high_operator,
        fiftytwo_weeks_high_value,
      );
      const fiftyTwoWeeksLowPcnt = JSON.parse(item?.year_low)?.year_low_gap_pcnt;
      const fiftyTwoWeeksLowToggle = calcOperatorValues(
        fiftyTwoWeeksLowPcnt,
        fiftytwo_weeks_low_operator,
        fiftytwo_weeks_low_value,
      );
      const date_toggle =
        recommendation_filter === 'All'
          ? true
          : item.previous_recommendation?.recommendation === recommendation_filter;
      return (
        (item?.previous_pattern === previous_pattern ||
          !previous_pattern ||
          previous_pattern === 'all') &&
        (item.pattern === current_pattern || !current_pattern || current_pattern === 'all') &&
        closeOpenPct_Toggle &&
        fiftyTwoWeeksHighToggle &&
        fiftyTwoWeeksLowToggle &&
        date_toggle
      );
    });
  const symblolColumn =
    filteredTableFeed &&
    filteredTableFeed?.map(colData => {
      return {
        symbol: colData?.symbol,
        symbol_id: colData?.symbol_id,
        added_in_watchlist: colData?.added_in_watchlist,
      };
    }); /// use for left side show list of symbol

  const updateWatchlist = symbol => {
    setTableStockeData(prevState => {
      return prevState.map(item => {
        if (item.symbol === symbol) {
          return {
            ...item,
            added_in_watchlist: true,
          };
        }
        return item;
      });
    });
  };
  const updateWatchlistRemove = symbol => {
    setTableStockeData(prevState => {
      return prevState.map(item => {
        if (item.symbol === symbol) {
          return {
            ...item,
            added_in_watchlist: false,
          };
        }
        return item;
      });
    });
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
          {/* <Text
            style={[
              styles.text,
              {color: rowData?.open_gap_pcnt >= 0 ? COLORS.Binance_green : COLORS.Binance_red},
            ]}>
            {rowData?.open_gap_pcnt}
            {'%'}
          </Text> */}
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

  const updateAlerts = async () => {
    const userid = await AsyncStorage.getItem('userId');
    if (userid) {
      dispatch(getAlert({userid: userid}));
    }
  };

  const handleAlertDelete = (symbol: string, symbol_id: number) => {
    const alertIndex = isGetAlertSuccess.findIndex((item: any) => item.symbol_id === symbol_id);
    setActiveSymbol(symbol);
    if (alertIndex > -1) {
      dispatch(deleteAlert({id: isGetAlertSuccess[alertIndex]?.id}));
    }
  };

  const handleAlertEdit = async (symbol: any, symbol_id: number) => {
    const alertIndex = isGetAlertSuccess.findIndex((item: any) => item.symbol_id === symbol_id);
    setActiveSymbol(symbol);
    if (alertIndex > -1) {
      await setDefaultData(isGetAlertSuccess[alertIndex]);
      setShowPriceDialog(true);
    }
  };

  useEffect(() => {
    // Use this for showing alerts when the page is focused
    if (isFocused) {
      AsyncStorage.getItem('userId').then(userid => {
        dispatch(getAlert({userid}));
      });
    }
  }, [isFocused, getAlert]);

  const isAlerted = (symbol_id: number) => {
    const alertIndex = isGetAlertSuccess.findIndex((item: any) => item.symbol_id === symbol_id);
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
  const ItemComponent = (props: any) => {
    //current pattern dropdown ui
    const {item, index, pattern_value} = props;
    return (
      <View>
        <TouchableOpacity
          style={[styles.ItemContainer, {backgroundColor: item.id % 2 === 0 ? '#fff' : '#f5f5f5'}]}
          onPress={value => {
            handleFilterColumn(item.value, pattern_value);
          }}>
          <Text style={{color: 'black'}}>{item.label}</Text>
        </TouchableOpacity>
      </View>
    );
  };
  const RenderComponent = (props: any) => {
    /// previoues candlestick pattern
    const {item, pattern_value} = props;
    return (
      <View>
        <TouchableOpacity
          style={[styles.ItemContainer, {backgroundColor: item.id % 2 === 0 ? '#fff' : '#f5f5f5'}]}
          onPress={value => {
            handleFilterColumn(item.value, pattern_value);
          }}>
          <Text style={{color: 'black'}}>{item.label}</Text>
        </TouchableOpacity>
      </View>
    );
  };
  useEffect(() => {
    //use for searching in currentcandlestick pattern
    if (searchTerm === '') {
      setFilteredData(data);
    } else {
      const filtered = data.filter(item =>
        item.label.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [data, searchTerm]);

  useEffect(() => {
    ///// use for searching in previous candlestick pattrn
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
  const decrementCounter = (value_type, input_value) => {
    const newValue = parseInt(input_value) - 1;
    dispatch(
      setSelectedFilters({
        value: newValue.toString(),
        filter_type: value_type,
      }),
    );
  };
  const incrementCounter = (value_type, input_value) => {
    const newValue = parseInt(input_value) + 1;
    dispatch(
      setSelectedFilters({
        value: newValue.toString(),
        filter_type: value_type,
      }),
    );
  };

  const handleWebView = (symbol: any) => {
    //use for open chart
    Linking.openURL(`https://in.tradingview.com/chart/dCBY5vIm/?symbol=${symbol}`);
  };
  const handleWatchlistBox = async (
    symbol: any,
    symbol_id: number,
    added_in_watchlist: boolean,
  ) => {
    setSymbol_name(symbol);
    setShowWatchlist(true);
    setShowContent(added_in_watchlist); // use to show he remove from watchlist
  };
  const onCancleWatchlist = () => {
    setShowWatchlist(false);
  };
  const handleSuggestion = (index: number) => {
    setHeaderIcon(Suggestiondata[index]);
    setHeaderModalVisible(true);
  };
  const closeModal = () => {
    setHeaderModalVisible(false);
    setHeaderIcon(null);
  };
  // useEffect(() => {
  //   console.log('------------WORKING----------------');
  //   const filterByCategoriesHandler = () => {
  //     if (selectedStockCategory === 'all') {
  //       setTableStockeData(isScreenerSaveData);
  //     } else {
  //       const newStockData = isScreenerSaveData.filter(stockItem => {
  //         return stockItem.category_indices.includes(selectedStockCategory);
  //       });
  //       setTableStockeData(newStockData);
  //     }
  //   };
  //   filterByCategoriesHandler();
  // }, [selectedStockCategory, selectData,]);
  return (
    <View style={styles.container}>
      {/* Left Column */}
      {showPriceDialog ? ( // open modal when we click on bell icon
        <PriceAlertPopup
          isVisible={showPriceDialog} //// show modal
          onCancel={onCancelAlert}
          symbol={activeSymbol} //send symbol
          defaultPrice={activePrice} //send cmp current market price
          defaultData={defaultData}
          symbolId={symbolId} // send symbol id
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
                  <Text
                    style={{
                      color: '#4A5568',
                      // fontFamily: FONTS.RobotoRegular,
                      fontSize: normalizeFont(12),
                    }}>
                    Symbol
                  </Text>
                  <Image
                    resizeMode="contain"
                    style={[styles.sortIcon, {tintColor: '#000', width: 10, height: 20}]}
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
                {noDataFound ? (
                  <View style={{width: '100%', alignItems: 'center'}}>
                    <Text style={styles.noDataLabel}>No Data Found</Text>
                  </View>
                ) : (
                  <Table>
                    {symblolColumn &&
                      symblolColumn.map(
                        (
                          {
                            symbol,
                            symbol_id,
                            added_in_watchlist,
                          }: {symbol: string; symbol_id: number; added_in_watchlist: boolean},
                          index: number,
                        ) => (
                          <View
                            key={index}
                            style={[
                              styles.rowbox,
                              // {backgroundColor:COLORS.PrimaryWhite},
                            ]}>
                            <View
                              style={[
                                styles.cell,
                                {
                                  width: '100%',
                                  position: 'relative',
                                  flexDirection: 'row',
                                },
                              ]}>
                              <Text
                                style={[
                                  styles.text,
                                  {
                                    // textAlign: 'left',
                                    // marginLeft: 5,
                                    marginTop: 10,
                                    flex: 1,
                                    flexWrap: 'wrap',
                                  },
                                ]}>
                                {symbol}
                              </Text>
                              <View
                                style={{
                                  position: 'absolute',
                                  bottom: 5,
                                  width: '100%',
                                  flexDirection: 'row',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                  // left: 0,
                                }}>
                                <View>
                                  <TouchableWithoutFeedback onPress={() => handleWebView(symbol)}>
                                    <Image // handle webview
                                      alt=""
                                      resizeMode="contain"
                                      style={[styles.alertIcon]}
                                      source={IMAGES.Chart_icon}
                                    />
                                  </TouchableWithoutFeedback>
                                </View>

                                {added_in_watchlist ? ( /// use for watchlist
                                  <TouchableWithoutFeedback
                                    onPress={() => {
                                      handleWatchlistBox(symbol, symbol_id, added_in_watchlist);
                                    }}>
                                    <Image //watchlist icon
                                      alt=""
                                      resizeMode="contain"
                                      style={[styles.alertIcon]}
                                      source={IMAGES.Save_Icon}
                                    />
                                  </TouchableWithoutFeedback>
                                ) : (
                                  <TouchableWithoutFeedback
                                    onPress={() => {
                                      handleWatchlistBox(symbol, symbol_id, added_in_watchlist);
                                    }}>
                                    <Image //watchlist icon
                                      alt=""
                                      resizeMode="contain"
                                      style={[styles.alertIcon]}
                                      source={IMAGES.unsaveicon}
                                    />
                                  </TouchableWithoutFeedback>
                                )}
                                {isAlerted(symbol_id) ? (
                                  <TouchableWithoutFeedback
                                    onPress={() => handleAlertSubscribe(symbol, symbol_id)}>
                                    <Image
                                      alt=""
                                      resizeMode="contain"
                                      style={[styles.alertIcon]}
                                      source={IMAGES.Bell_Ring}
                                    />
                                  </TouchableWithoutFeedback>
                                ) : (
                                  <TouchableWithoutFeedback
                                    onPress={() => handleAlertSubscribe(symbol, symbol_id)}>
                                    <Image
                                      alt=""
                                      resizeMode="contain"
                                      style={[styles.alertIcon]}
                                      source={IMAGES.Bell}
                                    />
                                  </TouchableWithoutFeedback>
                                )}
                                {/* {isAlerted(symbol_id) ? (
                                  <View style={{flexDirection: 'row'}}>
                                    <TouchableWithoutFeedback
                                      onPress={() => handleAlertEdit(symbol, symbol_id)}>
                                      <Image
                                        alt=""
                                        resizeMode="contain"
                                        style={[styles.alertIcon]}
                                        source={IMAGES.Edit_Notification}
                                      />
                                    </TouchableWithoutFeedback>
                                    <TouchableWithoutFeedback
                                      onPress={() => handleAlertDelete(symbol, symbol_id)}>
                                      <Image
                                        alt=""
                                        resizeMode="contain"
                                        style={[styles.alertIcon]}
                                        source={IMAGES.Kill_Notification}
                                      />
                                    </TouchableWithoutFeedback>
                                  </View>
                                ) : (
                                  <TouchableWithoutFeedback
                                    onPress={() => handleAlertSubscribe(symbol, symbol_id)}>
                                    <Image
                                      alt=""
                                      resizeMode="contain"
                                      style={[styles.alertIcon]}
                                      source={
                                        selectedSymbol === symbol ? IMAGES.Bell_Ring : IMAGES.Bell
                                      }
                                    />
                                  </TouchableWithoutFeedback>
                                )} */}
                              </View>
                            </View>
                          </View>
                        ),
                      )}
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
                              styles.tableHeader,
                              {
                                width: stockTable.widthArr[index],
                                // backgroundColor: [0, 1, 2].includes(index) ? '#f5f5f5' : '#CCCCCC',
                                backgroundColor: '#F0F0F0',
                                // ...Platform.select({
                                //   ios: {
                                //     shadowColor: 'rgba(43, 63, 40, 0.18)',
                                //     shadowOffset: {
                                //       width: 0,
                                //       height: 0,
                                //     },
                                //     shadowOpacity: 1,
                                //     shadowRadius: 10.60937,
                                //   },
                                //   android: {
                                //     elevation: 5,
                                //   },
                                // }),
                              },
                            ]}>
                            <View style={{flexDirection: 'column'}}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  width: '100%',
                                  justifyContent: 'center',
                                }}>
                                <Text style={[styles.headertxt]}>{item.label}</Text>
                                {index == 14 && (
                                  <TouchableOpacity //question mark tooltip Icon
                                    onPress={() => {
                                      handleSuggestion(index);
                                    }}
                                    style={{marginTop: 5}}>
                                    <Image
                                      source={item.icon}
                                      style={{height: 18, width: 15, marginHorizontal: 3}}
                                    />
                                  </TouchableOpacity>
                                )}
                                {index == 15 && (
                                  <TouchableOpacity //question mark tooltip Icon
                                    onPress={() => {
                                      handleSuggestion(index);
                                    }}
                                    style={{marginTop: 5}}>
                                    <Image
                                      source={item.icon}
                                      style={{height: 18, width: 15, marginHorizontal: 3}}
                                    />
                                  </TouchableOpacity>
                                )}
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  position: 'absolute',
                                  marginTop: 5,
                                  width: '100%',
                                  justifyContent: 'center',
                                }}>
                                {index == 0 && ( //all tab
                                  <TouchableOpacity
                                    onPress={() =>
                                      dispatch(
                                        setSelectedFilters({
                                          value: 'All',
                                          filter_type: 'recommendation_filter',
                                        }),
                                      )
                                    }>
                                    <Image
                                      source={IMAGES.All_Logo}
                                      style={{height: 20, width: 20}}
                                    />
                                  </TouchableOpacity>
                                )}
                                {/* {index == 0 && ( //sell tab
                                  <TouchableOpacity
                                    onPress={() =>
                                      dispatch(
                                        setSelectedFilters({
                                          value: 'Sell',
                                          filter_type: 'recommendation_filter',
                                        }),
                                      )
                                    }
                                    style={{
                                      backgroundColor: COLORS.gray,
                                      marginHorizontal: 5,
                                    }}>
                                    <Image
                                      source={IMAGES.Sell_Logo}
                                      style={{height: 20, width: 20}}
                                    />
                                  </TouchableOpacity>
                                )} */}

                                {/* {index == 0 && ( //buy tab
                                  <TouchableOpacity
                                    onPress={() =>
                                      dispatch(
                                        setSelectedFilters({
                                          value: 'Buy',
                                          filter_type: 'recommendation_filter',
                                        }),
                                      )
                                    }
                                    style={{
                                      backgroundColor: COLORS.gray,
                                    }}>
                                    <Image
                                      source={IMAGES.Buy_Logo}
                                      style={{height: 20, width: 20}}
                                    />
                                  </TouchableOpacity>
                                )} */}
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  marginTop: [0].includes(index) ? 4 : 0,
                                }}>
                                {index !== 8 &&
                                  index !== 9 && ( //sorting icon
                                    <Image
                                      alt=""
                                      resizeMode="contain"
                                      style={[styles.sortIcon]}
                                      source={
                                        sortDirection === 'asc' && sorteeCol === item.col
                                          ? IMAGES.Sorting_Down
                                          : IMAGES.Sorting_Up
                                      }
                                    />
                                  )}
                                {index !== 14 && index !== 15 && (
                                  <TouchableOpacity //question mark tooltip Icon
                                    onPress={() => {
                                      handleSuggestion(index);
                                    }}>
                                    <Image
                                      source={item.icon}
                                      style={{height: 18, width: 15, marginHorizontal: 3}}
                                    />
                                  </TouchableOpacity>
                                )}
                                {index == 8 && ( // previoues candlestick pattern
                                  <View style={{width: '70%', height: '100%'}}>
                                    <View
                                      style={{
                                        width: '100%',
                                        backgroundColor: COLORS.White,
                                        padding: FixedValue.CONSTANT_VALUE_1,
                                      }}>
                                      <TouchableOpacity
                                        style={{
                                          width: '100%',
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
                                        <Text style={{color: 'black'}} numberOfLines={1}>
                                          {previous_pattern}
                                        </Text>
                                        <View>
                                          <Image
                                            alt=""
                                            resizeMode="contain"
                                            style={[
                                              styles.sortIcon,
                                              {
                                                tintColor: 'black',
                                                width: 10,
                                                height: 20,
                                              },
                                            ]}
                                            source={
                                              isPrevClicked ? IMAGES.Down_Arrow : IMAGES.Up_Arrow
                                            }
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
                                            <TextInput //use for search in modal previous pattern
                                              placeholder="search"
                                              style={styles.searchInputs}
                                              onChangeText={prev_pattern_Search}
                                              value={prevSearchTerm}
                                            />
                                            <FlatList
                                              style={{backgroundColor: '#fff', width: '100%'}}
                                              data={patternFilteredData}
                                              renderItem={({item}) => (
                                                <RenderComponent
                                                  item={item}
                                                  pattern_value="previous_pattern"
                                                />
                                              )}
                                              keyExtractor={item => item.id.toString()}
                                            />
                                          </View>
                                        </TouchableOpacity>
                                      </Modal>
                                    </View>
                                  </View>
                                )}
                                {index == 9 && ( // use for current candlestick pattern dropdown modal
                                  <View
                                    style={{
                                      width: '70%',
                                      //height: '20%',
                                      backgroundColor: COLORS.White,
                                      padding: FixedValue.CONSTANT_VALUE_1,
                                    }}>
                                    <TouchableOpacity
                                      style={{
                                        width: '100%',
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
                                      <Text style={{color: 'black'}} numberOfLines={1}>
                                        {current_pattern}
                                      </Text>
                                      <View>
                                        <Image
                                          alt=""
                                          resizeMode="contain"
                                          style={[
                                            styles.sortIcon,
                                            {
                                              tintColor: 'black',
                                              width: 10,
                                              height: 20,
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
                                              <ItemComponent
                                                item={item}
                                                index={index}
                                                pattern_value="current_pattern"
                                              />
                                            )}
                                            keyExtractor={item => item.id.toString()}
                                          />
                                        </View>
                                      </TouchableOpacity>
                                    </Modal>
                                  </View>
                                )}
                                {index == 14 && (
                                  <View style={{width: '80%'}}>
                                    <Getdropdown
                                      oper_type="fiftytwo_weeks_high_operator" ///operater value <,>
                                      oper_value={selectedFilters.fiftytwo_weeks_high_operator}
                                      value_type="fiftytwo_weeks_high_value" ///textinput value type
                                      input_value={selectedFilters.fiftytwo_weeks_high_value}
                                    />
                                  </View>
                                )}
                                {index == 15 && (
                                  <View style={{width: '80%'}}>
                                    <Getdropdown
                                      oper_type="fiftytwo_weeks_low_operator" ///operater value <,>
                                      oper_value={selectedFilters.fiftytwo_weeks_low_operator}
                                      value_type="fiftytwo_weeks_low_value" ///textinput value
                                      input_value={selectedFilters.fiftytwo_weeks_low_value}
                                    />
                                  </View>
                                )}
                              </View>
                            </View>

                            {/* {index == 10 && ( //use for open tab dropdown and counter
                              <View>
                                <Getdropdown
                                  oper_type="close_open_pct_operator" ///operater value <,>
                                  oper_value={selectedFilters.close_open_pct_operator}
                                  value_type="close_open_pct_value" ///textinput value
                                  input_value={selectedFilters.close_open_pct_value}
                                />
                              </View>
                            )} No use  */}
                          </View>
                        </TouchableWithoutFeedback>
                      ))}
                    </ScrollView>
                    <ScrollView
                      ref={rightRef}
                      style={styles.dataWrapper}
                      scrollEventThrottle={16}
                      bounces={false}
                      onScroll={({nativeEvent}) => {
                        const {y} = nativeEvent.contentOffset;
                        leftRef.current?.scrollTo({y, animated: false});
                      }}
                      // onMomentumScrollEnd={event => {
                      //   if (isCloseToBottom(event.nativeEvent)) {
                      //     fetchData(currentPage + 1);
                      //   }
                      // }}
                    >
                      {isdashboardScreenerSuccess && isdashboardScreenerSuccess.length === 0 ? (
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
                          {filteredTableFeed &&
                            filteredTableFeed.map((rowData: any, index: number) => (
                              <View
                                key={`stockTab${index}`}
                                style={[
                                  styles.rowbox,
                                  {backgroundColor: index % 2 === 0 ? '#fff' : '#f5f5f5'},
                                  // {backgroundColor: 'blue',paddingBottom:5},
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
                                        // marginTop:8,
                                        // ...Platform.select({
                                        //   ios: {
                                        //     shadowColor: 'rgba(43, 63, 40, 0.18)',
                                        //     shadowOffset: {
                                        //       width: 0,
                                        //       height: 0,
                                        //     },
                                        //     shadowOpacity: 1,
                                        //     shadowRadius: 10.60937 / 2,
                                        //   },
                                        //   android: {
                                        //     elevation: 5,
                                        //   },
                                        // }),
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
      {showWatchlist ? (
        <WatchlistPopup
          isVisible={showWatchlist}
          onCancel={onCancleWatchlist}
          symbol_name={symbol_name}
          updateWatchlistTable={updateWatchlist}
          updateWatchlistRemove={updateWatchlistRemove}
          showContent={showContent}
        />
      ) : null}
      {headermodalVisible ? (
        <CustomModal visible={headermodalVisible} data={headerIcon} closeModal={closeModal} />
      ) : null}
    </View>
  );
};
export default TableComponent;
