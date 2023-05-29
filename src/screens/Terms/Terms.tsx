import AppLayout from '../../Components/AppLayout';
import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

const Terms = ({navigation}) => {
  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <AppLayout title="Terms & Conditions" onBackPress={handleGoBack}>
      <View style={styles.container}>
        <Text style={styles.capitalLetter}>Terms and Conditions {'\n'}</Text>
        <Text>
          This is to inform that currently our app TNIBRO is under construction and we are currently
          testing it for functions, user experience and accuracy. In some cases, we are using static
          data and not real time data. We suggest you not to do any trading using this app. {'\n'}
        </Text>
        <Text>
          TNIBRO Technologies LLP and its employees will not responsible for any kind of loss or
          harm to anyone who are using and not using the app. disputes are subject to Delhi
          Jurisdiction. {'\n'}
        </Text>
      </View>
    </AppLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    padding: 20,
  },
  text: {
    color: '#41cdf4',
  },
  capitalLetter: {
    color: '#000',
    fontSize: 20,
  },
  wordBold: {
    fontWeight: 'bold',
    color: 'black',
  },
  italicText: {
    color: '#37859b',
    fontStyle: 'italic',
  },
  textShadow: {
    textShadowColor: 'red',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 5,
  },
});

const TermsConditions = React.memo(Terms);
export default TermsConditions;
