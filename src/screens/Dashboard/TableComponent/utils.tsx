import moment from 'moment';

export const candlestick_patterns_arr = [
  {id: 0, label: 'select any', value: 'all'},
  {id: 27, label: 'abandoned baby bullish', value: 'abandoned baby bullish'},
  {id: 1, label: 'bearish', value: 'bearish'},
  {id: 30, label: 'bearish doji', value: 'bearish doji'},
  {id: 29, label: 'belt hold bullish', value: 'belt hold bullish'},
  {id: 2, label: 'bullish', value: 'bullish'},
  {id: 31, label: 'bullish doji', value: 'bullish doji'},
  {id: 28, label: 'bullish doji star pattern', value: 'bullish doji star pattern'}, // not in new list
  {id: 18, label: 'darkcloud ever pattern', value: 'darkcloud ever pattern'},
  {id: 21, label: 'deliberation bearish', value: 'deliberation bearish'},
  {id: 14, label: 'dojistar', value: 'dojistar'}, // not in new list
  {id: 20, label: 'down', value: 'down'}, // not in new list
  {id: 8, label: 'DragonFly Doji', value: 'DragonFly Doji'},
  {id: 3, label: 'engulfing_bearish', value: 'engulfing_bearish'},
  {id: 4, label: 'engulfing_bullish', value: 'engulfing_bullish'},
  {id: 24, label: 'falling three method', value: 'falling three method'},
  {id: 10, label: 'gravestone doji', value: 'gravestone doji'},
  {id: 11, label: 'hammer', value: 'hammer'}, // not in new list
  {id: 12, label: 'hanging man', value: 'hanging man'},
  {id: 5, label: 'harami bearish', value: 'harami bearish'},
  {id: 6, label: 'harami bullish', value: 'harami bullish'},
  {id: 7, label: 'Inverted Hammer', value: 'Inverted Hammer'},
  {id: 13, label: 'morning star', value: 'morning star'},
  {id: 9, label: 'morning star doji', value: 'morning star doji'},
  {id: 15, label: 'piercing pattern', value: 'piercing pattern'},
  {id: 16, label: 'raindrop pattern', value: 'raindrop pattern'}, // not in new list
  {id: 17, label: 'shooting star', value: 'shooting star'},
  {id: 26, label: 'tri-star bullish', value: 'tri-star bullish'}, // not in new list
  {id: 23, label: 'three inside down', value: 'three inside down'},
  {id: 25, label: 'three outside down', value: 'three outside down'},
  {id: 19, label: 'up', value: 'up'}, // not in new list
  {id: 22, label: 'upside gap method', value: 'upside gap method'}, // not in new list
];

export const operatorsArray = [
  {id: 6, value: '', label: ''},
  {id: 1, value: 'gt', label: '>'},
  {id: 2, value: 'lt', label: '<'},
  {id: 3, value: 'gte', label: '>='},
  {id: 4, value: 'lte', label: '<='},
  {id: 5, value: 'eq', label: '='},
];

export const tableHeaders = [
  'previous_recommendation',
  'recommended',
  'previous_recommendation',
  'close',
  'pChange',
  'pvolumeChange',
  'week_volume_compare',
  'week_volume_compare',
  'volume_greatest',
  'previous_pattern',
  'pattern',
  'open',
  'high',
  'low',
  'close',
  'year_high',
  'year_low',
];
export const tableHeaderWatchlist = [
  // 'recommended',
  'recommended',
  'recommended',
  'close',
  'pChange',
  'pvolumeChange',
  'week_volume_compare',
  'week_volume_compare',
  'volume_greatest',
  'previous_pattern',
  'pattern',
  'open',
  'high',
  'low',
  'close',
  'year_high',
  'year_low',
];

export const stockTableWatchlist = {
  tableHead: [
    {
      label: 'All',
      col: 'All',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'High/low % gain',
      col: 'hi_low_gain_pct',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Current Price',
      col: 'curr_price',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Price % Change',
      col: 'price_pct_change',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Volume %',
      col: 'vol_pct',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '7 days Avg Vol %',
      col: 'seven_days_vol_total',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '10 days Avg Vol %',
      col: 'seven_days_avg_vol',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Vol Greatest Open days',
      col: 'vol_greatest_open',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Previous Candlestick pattern',
      col: 'prev_candlestick',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Current Candlestick pattern',
      col: 'curr_candlestick',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Open',
      col: 'open',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'High',
      col: 'high',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Low',
      col: 'low',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Close',
      col: 'close',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '52 weeks high',
      col: 'fiftytwo_week_high',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '52 weeks low',
      col: 'fiftytwo_week_low',
      icon: require('../../../assets/images/question.png'),
    },
  ],
  // widthArr: [140, 100, 120, 140, 120, 140, 140, 120, 200, 200, 150, 80, 80, 80, 190, 190],
  widthArr: [100, 87, 87, 88, 85, 100, 107, 138, 166, 160, 73, 73, 73, 73, 180, 180],
};

export const stockTable = {
  tableHead: [
    {
      label: 'Our Screener Results',
      col: 'hi_low_gain_pct', //All
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: `Current status`,
      col: 'today_call',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'High/low % gain',
      col: 'hi_low_gain_pct',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Current Price',
      col: 'curr_price',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Price % Change',
      col: 'price_pct_change',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Volume %',
      col: 'vol_pct',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '7 days Avg Vol %',
      col: 'seven_days_vol_total',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '10 days Avg Vol %',
      col: 'seven_days_avg_vol',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Vol Greatest Open days',
      col: 'vol_greatest_open',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Previous Candlestick pattern',
      col: 'prev_candlestick',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Current Candlestick pattern',
      col: 'curr_candlestick',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Open',
      col: 'open',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'High',
      col: 'high',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Low',
      col: 'low',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: 'Close',
      col: 'close',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '52 weeks high',
      col: 'fiftytwo_week_high',
      icon: require('../../../assets/images/question.png'),
    },
    {
      label: '52 weeks low',
      col: 'fiftytwo_week_low',
      icon: require('../../../assets/images/question.png'),
    },
  ],
  // widthArr: [140, 100, 120, 140, 120, 140, 140, 120, 200, 200, 150, 80, 80, 80, 190, 190],
  widthArr: [250, 90, 0, 87, 88, 85, 100, 107, 138, 166, 160, 73, 73, 73, 73, 120, 130],
  widthArrsell: [250, 0, 0, 87, 88, 85, 100, 107, 138, 166, 160, 73, 73, 73, 73, 120, 130],
};

export function formatDate(date: string): string {
  return moment(date).format('MMM D,YYYY');
}

export function formatDate_InNumber(date: string): string {
  return moment(date).format('DD-MM-YYYY');
}
export const SuggestiondataWatchlist = [
  {
    id: 1,
    address: `Recommended price by our algorithm. It's a price on which you should either buy / sell the stock or wait for the candle to close. Never jump on any trade and wait for it to come down again`,
    link: 'Click here for video tutoria',
  },
  {
    id: 2,
    address: `High / Low made after our recommendation by our algorithm.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 3,
    address: `Current market price. Market price shown in this list is appearing late by a couple of mins.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 4,
    address: `This is the difference between yesterday's closing price and current market price. Its shows gain / loss since the previous day of trading closing.    `,
    link: 'Click here for video tutoria',
  },
  {
    id: 5,
    address: `It shows total volume and gain or loss of volume since the previous day of trading.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 6,
    address: `It shows the average volume of the last 7 days and also shows if the current volume is greater or lesser than the last 7 days.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 7,
    address: `It shows the average volume of the last 10 days and also shows if the current volume is greater or lesser than the last 10 days.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 8,
    address: `This is very important. It shows that the current volume has crossed the last highest volume of specific days.`,
    link: 'Click here for video tutoria',
  },
  {id: 9, address: 'Previous day.', link: 'Click here for video tutoria'},

  {id: 10, address: 'Current Candle', link: 'Click here for video tutoria'},
  {address: '(current open - previous close)/previous close', link: 'Click here for video tutoria'},
  {address: 'Heigh rate', link: 'Click here for video tutoria'},
  {address: 'Low rate', link: 'Click here for video tutoria'},
  {address: 'Prev closed data', link: 'Click here for video tutoria'},
  {
    id: 14,
    address: `It shows a 52 week high price with remaining %age from the current price and showing the number of days ago when the 52 week high was made.
    You can see a dropdown with a search field in the column. By using this drop down you can increase or reduce the no of days to reduce the search.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 15,
    address: `It shows a 52 week high price with remaining %age from the current price and showing the number of days ago when the 52 week high was made.
    You can see a dropdown with a search field in the column. By using this drop down you can increase or reduce the no of days to reduce the search.`,
    link: 'Click here for video tutoria',
  },
];
export const Suggestiondata = [
  {
    id: 0,
    address: `Recommended price by our algorithm. It's a price on which you should either buy / sell the stock or wait for the candle to close. Never jump on any trade and wait for it to come down again`,
    link: 'Click here for video tutoria',
    //all
  },
  {
    id: 1,
    address: `Current status`,
    link: 'Click here for video tutoria',
  },

  {
    id: 2,
    address: `High / Low made after our recommendation by our algorithm.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 3,
    address: `Current market price. Market price shown in this list is appearing late by a couple of mins.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 4,
    address: `This is the difference between yesterday's closing price and current market price. Its shows gain / loss since the previous day of trading closing.    `,
    link: 'Click here for video tutoria',
  },
  {
    id: 5,
    address: `It shows total volume and gain or loss of volume since the previous day of trading.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 6,
    address: `It shows the average volume of the last 7 days and also shows if the current volume is greater or lesser than the last 7 days.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 7,
    address: `It shows the average volume of the last 10 days and also shows if the current volume is greater or lesser than the last 10 days.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 8,
    address: `This is very important. It shows that the current volume has crossed the last highest volume of specific days.`,
    link: 'Click here for video tutoria',
  },
  {id: 9, address: 'Previous day.', link: 'Click here for video tutoria'},

  {id: 10, address: 'Current Candle', link: 'Click here for video tutoria'},
  {
    id: 11,
    address: '(current open - previous close)/previous close',
    link: 'Click here for video tutoria',
  },
  {id: 12, address: 'High rate', link: 'Click here for video tutoria'},
  {id: 13, address: 'Low rate', link: 'Click here for video tutoria'},
  {id: 14, address: 'Prev closed data', link: 'Click here for video tutoria'},
  {
    id: 15,
    address: `It shows a 52 week high price with remaining %age from the current price and showing the number of days ago when the 52 week high was made.
    You can see a dropdown with a search field in the column. By using this drop down you can increase or reduce the no of days to reduce the search.`,
    link: 'Click here for video tutoria',
  },
  {
    id: 16,
    address: `It shows a 52 week high price with remaining %age from the current price and showing the number of days ago when the 52 week high was made.
    You can see a dropdown with a search field in the column. By using this drop down you can increase or reduce the no of days to reduce the search.`,
    link: 'Click here for video tutoria',
  },
];
