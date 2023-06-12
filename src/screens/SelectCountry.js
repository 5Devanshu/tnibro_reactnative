import {getCountries, saveGlobalData} from '../apis/Onboarding/authenticationSlice';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Platform,
  Image,
  Dimensions,
  ImageBackground,
} from 'react-native';
import {useDispatch} from 'react-redux';
import Dropdown from '../Components/DropDown';
import { countriesData } from '../constants';
import IMAGES from "../Constants/enums/ImagesEnum";

export default function SelectCountry({navigation}) {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCountries());
  }, []);

  const handleCountrySelect = async country => {
    try {
      setSelectedCountry(country.country);
      await dispatch(saveGlobalData(country?.country));
      navigation.navigate('Login');
    } catch (error) {
      console.log('HCSERR::', error);
    }
  };

  return (
    <View style={{flex: 1, paddingHorizontal: 20, backgroundColor: '#fff'}}>
      <ImageBackground
         source={IMAGES.Splash_Back}
        resizeMode="contain"
        style={[styles.container, {marginTop: Platform.OS === 'ios' ? 40 : 0}]}>
        <View>
          <Image source={IMAGES.Logotnibro_New}style={styles.image1}/>
        </View>
        <Dropdown data={countriesData} onSelect={handleCountrySelect} />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#ffff',
  },
  selectBtn: {
    width: Dimensions.get('window').width - 40,
    height: 40,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectBtnTxt: {
    color: '#fff',
    fontWeight: '400',
    fontSize: 20,
    fontFamily: 'Montreal-Light',
  },
  image1: {
    width: 300,
    height: 100,
    marginTop: 30,
    resizeMode: 'contain',
  },
  countrySelectWrapper: {
    marginTop: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 40,
  },
});
