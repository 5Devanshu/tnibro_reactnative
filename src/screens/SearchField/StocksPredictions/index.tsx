import React, {useEffect, useRef, useState} from 'react';
import {Image, Text, View} from 'react-native';
import {ScrollView, TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux';
import styles from './styles';
import {CONSTANT_TEXT} from '../../../Constants/enums';
import {getPredictionStock} from '../../../apis/Onboarding/SectorStock/SectorStockSlice';
import MainContainer from '../../../Components/MainContainer';
import BackWithoutSafeArea from '../../../Components/BackButton/BackWithoutSafeArea';
import {formatDate} from '../../../screens/Dashboard/TableComponent/utils';
import {Loader} from '../../../Components/Loader';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {Table} from 'react-native-table-component';
import {useIsFocused} from '@react-navigation/native';

const StocksPredictions: React.FC = ({route}) => {
  const {symbol_id, symbol} = route.params;
  const dispatch = useDispatch();
  const isFocused = useIsFocused(); // Get the focused state

  const SectorStockData = useSelector((state: any) => state.SectorStockSlice);
  const {getPredictStockFail, getPredictStockSuccess, isloading, noDataFound} = SectorStockData;

  const [tableData, setTableData] = useState([]);
  const rightRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (isFocused) {
      handlePrecictionData();
    }
  }, [isFocused]);

  const handlePrecictionData = () => {
    dispatch(getPredictionStock({stock_id: symbol_id}));
  };
  React.useEffect(() => {
    if (getPredictStockSuccess) {
      setTableData(getPredictStockSuccess?.response);
    }
  }, [getPredictStockSuccess]);

  const tableDataSample = {
    tableHead: [
      {label: `Sno`, col: ''},
      {label: `Green Signal ${'\n'}Price / Date`, col: 'recommendation_date'},
      {label: 'High', col: 'buy_pricew'},
      {label: 'Low', col: 'max_high'},
      {label: `%Gain or${'\n'}loss`, col: 'profit/loss'},
    ],
    widthArr: [40, 95, 80, 80, 80],
  };
  const [data, setData] = React.useState(tableDataSample);

  let filteredTableFeed;
  filteredTableFeed = getPredictStockSuccess && getPredictStockSuccess?.response;
  useEffect(() => {}, [getPredictStockSuccess]);
  const tableHeaders = ['Sno', 'recommendation_date', 'max_high', 'min_low', 'profit/loss'];

  const getCellContent = (rowIndex: number, rowData: any, item: string, index: number) => {
    {
      if (rowIndex === 0) {
        return (
          <>
            <Text allowFontScaling={false} style={[styles.text]}>
              {index + 1}
            </Text>
          </>
        );
      } else if (rowIndex === 1) {
        return (
          <>
            <Text allowFontScaling={false} style={[styles.text, {color: '#3FA468'}]}>
              {rowData?.buy_price}
            </Text>
            <Text allowFontScaling={false} style={[styles.textDate]}>
              {formatDate(rowData?.recommendation_date)}
            </Text>
          </>
        );
      } else if (rowIndex === 2) {
        return (
          <>
            <Text allowFontScaling={false} style={[styles.text, {color: '#3FA468'}]}>
              {rowData?.max_high}
            </Text>
            <Text allowFontScaling={false} style={[styles.textDate]}>
              {formatDate(rowData?.max_high_date)}
            </Text>
          </>
        );
      } else if (rowIndex === 3) {
        return (
          <>
            <Text allowFontScaling={false} style={[styles.text]}>
              {rowData?.min_low}
            </Text>
            <Text allowFontScaling={false} style={[styles.textDate]}>
              {formatDate(rowData?.min_low_date)}
            </Text>
          </>
        );
      } else if (rowIndex === 4) {
        return (
          <>
            <Text
              allowFontScaling={false}
              style={[styles.text, {color: rowData?.['profit/loss'] > 0 ? '#3FA468' : '#DA1D1E'}]}>
              {rowData?.['profit/loss']}
              {rowData?.['profit/loss'] === 'open trade' ? '' : '%'}
            </Text>
          </>
        );
      } else {
        return (
          <Text allowFontScaling={false} style={[styles.text]}>
            {rowData[item]}
          </Text>
        );
      }
    }
  };

  return (
    <MainContainer>
      <BackWithoutSafeArea />
      <View style={styles.backcontainer}>
        <Text style={styles.textRecent} allowFontScaling={false}>
          Recent Performance
        </Text>
        <Text style={styles.description} allowFontScaling={false}>
          Green Signal on {symbol}
        </Text>
      </View>
      {/* Right Column */}
      {isloading ? (
        <Loader />
      ) : noDataFound ? (
        <View style={styles.loaderContainer}>
          <Image source={IMAGES.Alert} style={styles.rightIcon} resizeMode="contain" />
          <Text allowFontScaling={false} style={styles.noDataLabel}>
            {CONSTANT_TEXT.NO_DATA_FOUNG}
          </Text>
        </View>
      ) : (
        <View style={styles.container3}>
          <ScrollView horizontal={true} bounces={false}>
            <View>
              {/* Right Column Tabs -> sell/buy */}
              <ScrollView horizontal style={{}}>
                {data.tableHead.map((item, index) => (
                  <TouchableWithoutFeedback key={index}>
                    <View style={[styles.head, {width: data.widthArr[index]}]}>
                      <Text allowFontScaling={false} style={styles.headText}>
                        {item?.label}
                      </Text>
                    </View>
                  </TouchableWithoutFeedback>
                ))}
              </ScrollView>
              <ScrollView ref={rightRef} scrollEventThrottle={16} bounces={false}>
                <Table>
                  {filteredTableFeed &&
                    filteredTableFeed.map(
                      (rowData: any, index: number) => (
                        console.log(index, rowData),
                        (
                          <View
                            key={`stockTab${index}`}
                            style={[
                              styles.rowbox,
                              {backgroundColor: index % 2 === 0 ? '#fff' : '#f5f5f5'},
                            ]}>
                            {tableHeaders.map(
                              (item: any, rowIndex: number) => (
                                console.log(rowIndex, item),
                                (
                                  <View
                                    key={`tableHead${index}`}
                                    style={[
                                      styles.cell,
                                      {
                                        width: data.widthArr[rowIndex],
                                        backgroundColor: [1].includes(rowIndex)
                                          ? '#EAFFEC'
                                          : 'transparent',
                                      },
                                    ]}>
                                    {getCellContent(rowIndex, rowData, item, index)}
                                  </View>
                                )
                              ),
                            )}
                          </View>
                        )
                      ),
                    )}
                </Table>
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      )}
    </MainContainer>
  );
};

export default StocksPredictions;
