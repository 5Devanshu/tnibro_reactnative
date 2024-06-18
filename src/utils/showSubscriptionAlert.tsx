import {Alert} from 'react-native';
import {navigation, push} from '../Navigation/NavigationService'; // Adjust the path based on your project structure
import {TAB_BAR_NAME} from '../Constants/enums'; // Adjust the path based on your project structure

export const showSubscriptionAlert = () => {
  Alert.alert('Subscription Required', 'Please subscribe for this feature', [
    {
      text: 'Cancel',
      style: 'cancel',
    },
    {
      text: 'Yes',
      onPress: () => {
        console.log('User chose to subscribe');
      },
      //  navigation(TAB_BAR_NAME.SUBSCRIPTION),
    },
  ]);
};
