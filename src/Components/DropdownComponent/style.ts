import { Platform, StyleSheet } from "react-native";
import { FixedValue } from "../../Constants/enums/numberEnum";
import { GlobalStyleValues } from "../../Constants/enums/globalStyleEnum";
import { COLORS } from "../../Constants/enums/colorsEnum";

const styles = StyleSheet.create({
    container: {
        flex: FixedValue.CONSTANT_VALUE_1,
        backgroundColor: COLORS.White,
        padding: FixedValue.CONSTANT_VALUE_16,
    },
    dropdown: {
        height: FixedValue.CONSTANT_VALUE_40,
        borderColor: COLORS.pink,
        borderWidth: FixedValue.CONSTANT_VALUE_2,
        paddingLeft: FixedValue.CONSTANT_VALUE_8,
        color: COLORS.Black
    },
    // icon: {
    //    // marginRight: FixedValue.CONSTANT_VALUE_5,
    // },
    label: {
        position: GlobalStyleValues.ABSOLUTE,
        backgroundColor: COLORS.White,
        left: FixedValue.CONSTANT_VALUE_22,
        top: FixedValue.CONSTANT_VALUE_8,
        zIndex: FixedValue.CONSTANT_VALUE_999,
        paddingHorizontal: FixedValue.CONSTANT_VALUE_8,
        fontSize: FixedValue.CONSTANT_VALUE_14,
        color: COLORS.Black
    },
    placeholderStyle: {
        fontSize: FixedValue.CONSTANT_VALUE_14,
        color: Platform.OS === 'ios' ? COLORS.Black : COLORS.Black,
    },
    selectedTextStyle: {
        fontSize: FixedValue.CONSTANT_VALUE_16,
        color: Platform.OS === 'ios' ? COLORS.Black : COLORS.Black,
    },
    iconStyle: {
        width: FixedValue.CONSTANT_VALUE_30,
        height: FixedValue.CONSTANT_VALUE_40,
        backgroundColor: COLORS.pink,
        color: Platform.OS === 'ios' ? COLORS.Black : COLORS.Black,
    },
    inputSearchStyle: {
        height: FixedValue.CONSTANT_VALUE_40,
        fontSize: FixedValue.CONSTANT_VALUE_16,
    },
});
export default styles;