// import React from 'react';
// import {View, Text} from 'react-native';
// import Toast from 'react-native-toast-message';

// const CustomToast = ({type, message}) => {
//   console.log('type', type);
//   console.log('message', message);

//   const backgroundColor = type === 'success' ? '#218C74' : '#E74C3C';
//   const titleColor = type === 'success' ? '#27AE60' : '#C0392B';

//   Toast.show({
//     type,
//     position: 'top',
//     text1: message,
//     backgroundColor,
//     color: titleColor,
//     duration: 3000,
//   });

//   return null;
// };

// export default CustomToast;

// import React, {useState, useEffect} from 'react';
// import Toast from 'react-native-toast-message';

// export const showToast = (isSuccess, message) => {
//   const backgroundColor = isSuccess ? '#218C74' : '#E74C3C';
//   const titleColor = isSuccess ? '#27AE60' : '#C0392B';

//   Toast.show({
//     type: isSuccess ? 'success' : 'error',
//     position: 'top',
//     text1: message,
//     backgroundColor,
//     color: titleColor,
//     duration: 3000,
//   });
// };
// import {showMessage} from 'react-native-flash-message';
// import {COLORS} from '../Constants/enums/colorsEnum';

// const ToastHandler = (isSuccess, message) => {
//   const [isConnected, setIsConnected] = useState(true);

//   useEffect(() => {
//     // Add logic to determine connectivity and update isConnected state
//     // For example, you might use the navigator.onLine property or some other method
//     // setIsConnected(navigator.onLine);
//   }, []);
//   useEffect(() => {
//     if (!isConnected) {
//       return;
//     }
//     const backgroundColor = isSuccess ? COLORS.B4 : COLORS.B1;
//     const titleColor = isSuccess ? COLORS.B2 : COLORS.B3;
//     // const titleFont = FONTS.WorkSansRegular;
//     const titleFontSize = 14;
//     showMessage({
//       message,
//       style: {
//         backgroundColor,
//         alignItems: 'center',
//       },
//       titleStyle: {
//         color: titleColor,
//         fontSize: titleFontSize,
//         // fontFamily: titleFont,
//       },
//       duration: 5000,
//       icon: isSuccess ? 'success' : 'danger',
//     });
//   }, [isConnected, isSuccess, message]);

//   return null; // Since this is a static function, no rendering is needed
// };

// export default ToastHandler;

// import {COLORS} from '../Constants/enums/colorsEnum';
// import React from 'react';
// import {View, Text, Button} from 'react-native';
// import Toast from 'react-native-toast-message';
// import {showMessage} from 'react-native-flash-message';

// export const setConnectionStatus = status => (isConnected = status);

// export const ToastHandler = (isSuccess, message) => {
//   console.log('isSuccess', isSuccess);
//   console.log('message', message);
//   return showMessage({
//     message,
//     style: {
//       backgroundColor: isSuccess ? COLORS.B4 : COLORS.B1,
//       alignItems: 'center',
//     },
//     titleStyle: {
//       color: isSuccess ? COLORS.B2 : COLORS.B3,
//       fontSize: 14,
//       // fontFamily: FONTS.WorkSansRegular,
//     },
//     duration: 5000,
//     icon: isSuccess ? 'success' : 'danger',
//   });
// };
