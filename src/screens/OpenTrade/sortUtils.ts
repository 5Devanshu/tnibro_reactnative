// sortUtils.ts
export const sortAllData = (column, response, sortDirection) => {
  let sortedData = [...response];

  if (column === 'all') {
    sortedData.sort((a, b) => {
      const gain1 = a.profit_loss_as_per_high_price || a.profit_loss_as_per_low_price;
      const gain2 = b.profit_loss_as_per_high_price || b.profit_loss_as_per_low_price;
      return sortDirection === 'asc' ? gain1 - gain2 : gain2 - gain1;
    });
  } else if (column === 'date') {
    sortedData.sort((a, b) => {
      const date1 = new Date(a.days_ago);
      const date2 = new Date(b.days_ago);
      return sortDirection === 'asc' ? date1 - date2 : date2 - date1;
    });
  } else if (column === 'signal_price') {
    sortedData.sort((a, b) => {
      const price1 = a.recommendation_price;
      const price2 = b.recommendation_price;
      return sortDirection === 'asc' ? price1 - price2 : price2 - price1;
    });
  } else if (column === 'high_price') {
    sortedData.sort((a, b) => {
      const highPrice1 = a.max_high_price || a.min_low_price;
      const highPrice2 = b.max_high_price || b.min_low_price;
      return sortDirection === 'asc' ? highPrice1 - highPrice2 : highPrice2 - highPrice1;
    });
  } else if (column === 'gain') {
    sortedData.sort((a, b) => {
      const gain1 = a.profit_loss_as_per_high_price || a.profit_loss_as_per_low_price;
      const gain2 = b.profit_loss_as_per_high_price || b.profit_loss_as_per_low_price;
      return sortDirection === 'asc' ? gain1 - gain2 : gain2 - gain1;
    });
  }

  return sortedData;
};

export const sortingData = [
  {label: 'All', value: 'all'},
  {label: 'Days ago', value: 'date'},
  {label: 'Signal Price', value: 'signal_price'},
  {label: 'High/Low Price', value: 'high_price'},
  {label: 'Gain/Save%', value: 'gain'},
];
// const sortAllData = (column, response, sortDirection) => {
//   if (column === 'date') {
//     let temp = [...response];
//     if (sortDirection === 'asc') {
//       temp.sort(function (a, b) {
//         let date1 = new Date(a.days_ago);
//         let date2 = new Date(b.days_ago);
//         if (date1 < date2) {
//           return -1;
//         }
//         if (date1 > date2) {
//           return 1;
//         }
//         return 0;
//       });
//     } else {
//       temp.sort(function (a, b) {
//         let date1 = new Date(a.days_ago);
//         let date2 = new Date(b.days_ago);
//         if (date1 < date2) {
//           return 1;
//         }
//         if (date1 > date2) {
//           return -1;
//         }
//         return 0;
//       });
//     }
//     setSortedData(temp);
//   } else if (column === 'signal_price') {
//     let temp = [...response];
//     if (sortDirection === 'asc') {
//       temp.sort(function (a, b) {
//         let num1 = a.recommendation_price;
//         let num2 = b.recommendation_price;
//         if (num1 < num2) {
//           return -1;
//         }
//         if (num1 > num2) {
//           return 1;
//         }
//         return 0;
//       });
//     } else {
//       temp.sort(function (a, b) {
//         let num1 = a.recommendation_price;
//         let num2 = b.recommendation_price;
//         if (num1 < num2) {
//           return 1;
//         }
//         if (num1 > num2) {
//           return -1;
//         }
//         return 0;
//       });
//     }
//     setSortedData(temp);
//   } else if (column === 'high_price') {
//     let temp = [...response];
//     if (sortDirection === 'asc') {
//       temp.sort(function (a, b) {
//         let num1 = a.max_high_price;
//         let num2 = b.max_high_price;
//         if (num1 < num2) {
//           return -1;
//         }
//         if (num1 > num2) {
//           return 1;
//         }
//         return 0;
//       });
//     } else {
//       temp.sort(function (a, b) {
//         let num1 = a.max_high_price;
//         let num2 = b.max_high_price;
//         if (num1 < num2) {
//           return 1;
//         }
//         if (num1 > num2) {
//           return -1;
//         }
//         return 0;
//       });
//     }
//     setSortedData(temp);
//   } else if (column === 'gain') {
//     let temp = [...response];
//     if (sortDirection === 'asc') {
//       temp.sort(function (a, b) {
//         let num1 = a.profit_loss_as_per_high_price;
//         let num2 = b.profit_loss_as_per_high_price;
//         if (num1 < num2) {
//           return -1;
//         }
//         if (num1 > num2) {
//           return 1;
//         }
//         return 0;
//       });
//     } else {
//       temp.sort(function (a, b) {
//         let num1 = a.profit_loss_as_per_high_price;
//         let num2 = b.profit_loss_as_per_high_price;
//         if (num1 < num2) {
//           return 1;
//         }
//         if (num1 > num2) {
//           return -1;
//         }
//         return 0;
//       });
//     }
//     setSortedData(temp);
//   }
// };
// sortAllData(data?.value, listOpnedata, sortDirection); /// sorting function
