import { StyleSheet,Dimensions } from "react-native";
const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      },
      splashContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      image1: {
        width: 300,
        height: 100,
        resizeMode: 'contain',
      },
      image2: {
        width: width - 60,
        height: 50,
        resizeMode: 'contain',
        aspectRatio: 7
      },
});
export default styles;