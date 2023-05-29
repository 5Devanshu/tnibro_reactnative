import AppLayout from '../../Components/AppLayout';
import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { loginReset } from '../../apis/Onboarding/authenticationSlice';
import MenuListItem from '../../Components/MenuItem';
import styles from './style'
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
        <MenuListItem itemIcon={require('../../assets/logout.png')} onClick={() => handleLogout()} title="LogOut" />
        <MenuListItem itemIcon={require('../../assets/user.png')} onClick={() => goToProfile()} title="My Profile" />
      </View>
    </AppLayout>
  );
};



export default Settings;
