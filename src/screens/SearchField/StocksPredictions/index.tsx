import React, {useEffect, useRef, useState} from 'react';
import {Platform, StyleSheet, Text, View} from 'react-native';
import {ScrollView, TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux';
import {COLORS, normalizeFont, scaleHeight} from '../../../Constants/enums';
import {getPredictionStock} from '../../../apis/Onboarding/SectorStock/SectorStockSlice';
import MainContainer from '../../../Components/MainContainer';
import BackWithoutSafeArea from '../../../Components/BackButton/BackWithoutSafeArea';
import {formatDate} from '../../../screens/Dashboard/TableComponent/utils';
import {Table} from 'react-native-table-component';

const StocksPredictions: React.FC = ({route}) => {
  const {symbol_id} = route.params;

  const SectorStockData = useSelector((state: any) => state.SectorStockSlice);
  const {getPredictStockFail, getPredictStockSuccess, isloading} = SectorStockData;
  const [tableData, setTableData] = useState([]);

  const dispatch = useDispatch();
  const rightRef = useRef<ScrollView>(null);
  useEffect(() => {
    handlePrecictionData();
  }, []);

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
    widthArr: [50, 120, 100, 120, 120],
  };
  const [data, setData] = React.useState(tableDataSample);

  let filteredTableFeed;
  filteredTableFeed = getPredictStockSuccess && getPredictStockSuccess?.response;
  useEffect(() => {}, [getPredictStockSuccess]);
  const tableHeaders = ['Sno', 'recommendation_date', 'max_high', 'min_low', 'profit/loss'];

  const getCellContent = (rowIndex: number, rowData: any, item: string, index) => {
    console.log('', rowIndex, item, rowData, index);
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
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: Platform.OS === 'ios' ? scaleHeight(22) : scaleHeight(22),
        }}>
        <Text style={{color: COLORS.Black, fontSize: normalizeFont(20), fontWeight: '600'}}>
          Recent Performance
        </Text>
      </View>
      {/* Right Column */}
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
                            {backgroundColor: index % 2 === 0 ? '#FFF' : '#FFF'},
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
                                      backgroundColor: [1, 2].includes(rowIndex)
                                        ? '#DFFFE8'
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
    </MainContainer>
  );
};
const styles = StyleSheet.create({
  container3: {
    backgroundColor: '#fff',
    marginLeft: 10,
    marginTop: 15,
  },
  head: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D9D9D9',
  },
  headText: {
    color: '#051933',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  rowbox: {
    flexDirection: 'row',
  },
  cell: {
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    paddingVertical: 21,
  },
  text: {
    fontSize: normalizeFont(15),
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
    color: '#07090B',
  },
  textDate: {
    textAlign: 'center',
    color: '#37383A',
    fontSize: normalizeFont(11),
    fontWeight: '400',
    letterSpacing: -0.239,
  },
});

export default StocksPredictions;
