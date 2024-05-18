import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MainContainer from '../../Components/MainContainer';
import Header from './Header';

const HomeScreen = () => {
  return (
    <MainContainer>
      <Header/>
      <View style={styles.container}>
        <Text style={styles.header}>Welcome to the Home Screen</Text>
        <Text style={styles.text}>This is your home screen content.</Text>
        <View style={{position: 'absolute', bottom: 0, backgroundColor: 'red'}}>
          <Text>hi thereii</Text>
        </View>
      </View>
    </MainContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'pink',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
  },
});

export default HomeScreen;
