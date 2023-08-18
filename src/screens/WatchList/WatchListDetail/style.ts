import {StyleSheet, Platform} from 'react-native';

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardAvoidingView: {
    marginHorizontal: 30,
    marginTop: 40,
    backgroundColor: '#fff',
    flex: 1,
  },
  button: {
    backgroundColor: '#007BFF',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  buttonText_2: {  //no use
    color: '#fff',
    fontSize: 20,
    fontWeight: '500',
  },
  container: {
    backgroundColor: '#F6EEE0',
    padding: 10,
    borderRadius: 10,
    ...Platform.select({
      ios: {
        shadowColor: 'black',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
      android: {
        elevation: 4,
      },
    }),
    marginBottom: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  watchListName: {
    marginRight: 5,
    width: '80%',
    fontWeight: '500',
    fontSize: 25,
    color: '#000',
  },
  count: {
    margin: 5,
    fontSize: 20,
    color: '#000',
  },
  description: {
    fontSize: 18,
    color: '#000',
  },
  alertType: {
    fontSize: 15,
    color: '#000',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  editButton: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 10,
    borderRadius: 5,
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 10,
    borderRadius: 5,
    justifyContent: 'center',
  },
  alertButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 10,
    borderRadius: 5,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
export default styles;
