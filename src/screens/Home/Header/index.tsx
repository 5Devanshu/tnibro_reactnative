import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import React from 'react';
import {navigation, toggleDrawer} from '../../../Navigation/NavigationService';
import IMAGES from '../../../Constants/enums/ImagesEnum';
import {COLORS} from '../../../Constants/enums';

const Header = ({title, onPress}) => {
  return (
    <View style={styles.container}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <TouchableOpacity onPress={() => toggleDrawer()} style={styles.iconContainer}>
          <Image resizeMode="contain" style={styles.icon} source={IMAGES.Menu} />
        </TouchableOpacity>
        <Text
          style={{
            marginLeft: 12,
            fontSize: 17,
            fontWeight: 'bold',
          }}>
          {title}
        </Text>
      </View>
      <TouchableOpacity onPress={onPress} style={styles.iconContainer}>
        <Image resizeMode="contain" style={styles.icon} source={IMAGES.Menu} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginHorizontal: 16,
    backgroundColor:'red'
  },
  iconContainer: {
    height: 45,
    width: 45,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 20,
    height: 20,
  },
});
export default Header;
