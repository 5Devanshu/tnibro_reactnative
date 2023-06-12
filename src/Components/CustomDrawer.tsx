import React from 'react';
import {
  View,
  Image,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import IMAGES from '../Constants/enums/ImagesEnum';

const {height} = Dimensions.get('window');
const CustomDrawerContent = (props: any) => {
  const {state} = props;
  return (
    <View style={{flex: 1}}>
      <ImageBackground
        source={IMAGES.Tnibro_Back_Light}
        resizeMode="cover"
        style={{flex: 1}}>
        <View style={styles.routeContainer}>
          <View style={styles.header}>
            <Image source={require('../assets/logotnibro-new.png')} style={styles.image1} />
          </View>
          {state?.routes.map((item: any, index: number) => {
            return (
              <TouchableOpacity
                key={`drawer_item${index}`}
                onPress={() => props.navigation.navigate(item?.name)}>
                <View style={styles.optionContainer}>
                  <Text
                    style={[
                      styles.selectBtnTxt,
                      {color: index === state.index ? 'green' : '#000'},
                    ]}>
                    {item?.name}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  selectBtnTxt: {
    color: '#000',
    fontSize: 20,
    fontFamily: 'Montreal-Light',
    textAlign: 'center',
    marginTop: 20,
  },
  optionContainer: {
    height: 50,
    width: '100%',
    alignItems: 'flex-start',
    paddingLeft: 20,
  },
  routeContainer: {
    height: height - 200,
    width: '100%',
  },
  header: {
    height: 200,
    justifyContent: 'center',
  },
  image1: {
    width: '100%',
    height: 70,
    resizeMode: 'contain',
  },
});

export default CustomDrawerContent;
