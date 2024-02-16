// import React, {FC} from 'react';
// import {View, Text, TouchableOpacity, Alert} from 'react-native';
// import {RAZORPAY_KEY_ID} from '@env';
// import MainContainer from '../../Components/MainContainer';
// import RazorpayCheckout from 'react-native-razorpay';

// interface SubscriptionScreenProps {
//   //   navigation: any;
// }

// const SubscriptionScreen: FC<SubscriptionScreenProps> = () => {
//   // console.log('R--', RAZORPAY_KEY_ID);
//   let razorpayKeyId = RAZORPAY_KEY_ID;
//   const amount = 100;
//   const currency = 'INR';

//   const handlePayment = () => {
//     var options = {
//       description: 'Credits towards consultation',
//       image: 'https://i.imgur.com/3g7nmJC.jpg',
//       currency: currency,
//       key: razorpayKeyId,
//       amount: amount * 100,
//       name: 'Acme Corp',
//       order_id: '', //Replace this with an order_id created using Orders API.
//       prefill: {
//         email: 'gaurav.kumar@example.com',
//         contact: '9191919191',
//         name: 'Gaurav Kumar',
//       },
//       theme: {color: '#53a20e'},
//     };
//     RazorpayCheckout.open(options)
//       .then(data => {
//         console.log('data', data);
//         // handle success
//         Alert.alert(`Success: ${data?.razorpay_payment_id}`);
//       })
//       .catch(error => {
//         // handle failure
//         console.log('error------------PAYMENT', error);
//         Alert.alert(`Error: ${error?.code} | ${error?.description}`);
//       });
//   };
//   return (
//     <MainContainer>
//       <Text style={{}}>Payment Screen</Text>
//       <TouchableOpacity
//         onPress={handlePayment}
//         style={{
//           backgroundColor: 'green',
//           position: 'absolute',
//           bottom: 20,
//           width: '80%',
//           alignSelf: 'center',
//           alignItems: 'center',
//           justifyContent: 'center',
//           height: 50,
//           padding: 10,
//         }}>
//         <Text style={{color: 'white'}}>pay</Text>
//       </TouchableOpacity>
//     </MainContainer>
//   );
// };
// export default SubscriptionScreen;
