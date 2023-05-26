import AppLayout from '../Components/AppLayout';
import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { loginReset } from '../apis/Onboarding/authenticationSlice';
import MenuListItem from '../Components/MenuItem';

const Settings: React.FC = (props: any) => {
  const dispatch = useDispatch()

  const handleGoBack = () => {
    props?.navigation.openDrawer();
  };

  const removeLocalStorage = () => {
    AsyncStorage.removeItem('accessToken')
    AsyncStorage.removeItem('activeSymbol');
  }

  const handleLogout = async() => {
    await removeLocalStorage()
    dispatch(loginReset())
    setTimeout(() => {
      props.navigation.push('Splash')
    }, 1000)
  }

  const goToProfile = () => {
    props.navigation.navigate('Profile')
  }

  return (
    <AppLayout title="Settings" onBackPress={handleGoBack} isDashboard>
      <View style={styles.container}>
        <View style={styles.settingsHeader}>
          <Text style={styles.settingsHeaderTitle}>Settings</Text>
        </View>
        <MenuListItem itemIcon={require('../assets/logout.png')} onClick={() => handleLogout()} title="LogOut" />
        <MenuListItem itemIcon={require('../assets/user.png')} onClick={() => goToProfile()} title="My Profile" />
      </View>
    </AppLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 30,
  },
  settingsHeader: {
    flexDirection:'row',
    justifyContent:'flex-start',
    marginTop: 50
  },
  settingsHeaderTitle: {
    color: '#2B5B1E',
    fontWeight: '400',
    fontSize: 30,
    fontFamily: 'Montreal-Light',
  },
  settingsItem: {
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'flex-start',
    marginTop: 20,
  },
  settingsItemText: {
    color: '#000',
    fontSize: 16
  },
  settingIcon: {
    width: 20,
    height: 20,
    margin: 10,
  }
});

export default Settings;
