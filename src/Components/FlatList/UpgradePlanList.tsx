import React, {useState} from 'react';
import {FlatList, View, Text, TouchableOpacity, Platform, StyleSheet} from 'react-native';
import {COLORS, normalizeFont, scaleHeight, scaleWidth} from '../../Constants/enums';
import { addCommaToCurrency } from '../../utils/digitCommaSeparator';

interface UpgradePlanListProps {
  data: [];
  onSelectPlan: (index: number) => void;
}
const UpgradePlanList: React.FC<UpgradePlanListProps> = ({data, onSelectPlan}) => {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const RenderData: React.FC = (props: any) => {
    const {item, onSelectPlan, index} = props;

    const isSelected = index === selectedItem;

    return (
      <TouchableOpacity
        style={[styles.container, isSelected && styles.selectedContainer]}
        onPress={() => {
          onSelectPlan(item);
          setSelectedItem(index);
        }}>
        <View style={{marginHorizontal: scaleWidth(42)}}>
          <Text style={styles.PriceText} allowFontScaling={false}>
            ₹{addCommaToCurrency(item?.price)} / {item?.quantity} alerts
          </Text>
          <Text style={styles.descriptionText} allowFontScaling={false}>
            {item?.description}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  const renderEmpty = () => {
    return (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          marginTop: scaleHeight(200),
        }}>
        <Text allowFontScaling={false} style={{color: COLORS.Black, fontSize: normalizeFont(20)}}>
          No Plans Present...
        </Text>
      </View>
    );
  };
  return (
    <View style={{flex: 1}}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        renderItem={({item, index}) => (
          <RenderData item={item} onSelectPlan={onSelectPlan} index={index} />
        )}
        ListEmptyComponent={renderEmpty}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginBottom: scaleHeight(24),
    backgroundColor: COLORS.white,
    paddingVertical: scaleHeight(12),
    borderRadius: scaleWidth(12),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 2,
        shadowOffset: {
          height: 4,
          width: -2,
        },
      },
      android: {
        elevation: 5,
        shadowColor: '000',
      },
    }),
  },
  PriceText: {
    color: COLORS.Black,
    fontSize: normalizeFont(22),
    fontWeight: '500',
  },
  descriptionText: {
    color: '#4E4E4E',
    fontSize: normalizeFont(10),
    fontWeight: '300',
    marginTop: scaleHeight(8),
  },
  selectedContainer: {
    backgroundColor: '#D0FFDD',
    borderColor: '#059D38',
    borderWidth: 1,
  },
});
export default React.memo(UpgradePlanList);
