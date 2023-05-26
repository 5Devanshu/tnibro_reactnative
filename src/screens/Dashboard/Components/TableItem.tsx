import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

const TableItem: React.FC = (props: any) => {
const { item } = props
  return (
    <View style={{ flexDirection: 'row' }}>
        <View style={{ width: 50, backgroundColor: 'lightyellow'}}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', textAlign: 'center'}}>{item.id}</Text>
        </View>
        <View style={{ width: 400, backgroundColor: 'lightpink'}}>
            <Text style={{ fontSize: 16, fontWeight: 'bold' , textAlign: 'center'}}>{item.name}</Text>
        </View>
        <View style={{ width: 400, backgroundColor: 'lavender'}}>
            <Text style={{ fontSize: 16, fontWeight: 'bold' , textAlign: 'center'}}>{item.email}</Text>
        </View>
    </View>
  );
};

const StockTableItem = React.memo(TableItem);
export default StockTableItem;
