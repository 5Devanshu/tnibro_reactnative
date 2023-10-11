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
  // 'recommended',
  'previous_recommendation',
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

export const stockTable = {
  tableHead: [
    // {
    //   label: 'Buy',
    //   col: 'buy_date',
    // },
    {
      label: '',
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

export function formatDate(date: string): string {
  return moment(date).format('MMM D,YYYY');
}

export const Suggestiondata = [
  {address: 'All stocks', link: 'Click here for video tutoria'},
  {address: 'High / Low % Gain ADD CONTENT', link: 'Click here for video tutoria'},
  {address: 'Current market Price', link: 'Click here for video tutoria'},
  {
    address: 'Price % Change (current close - previous close)/previous close %',
    link: 'Click here for video tutoria',
  },
  {
    address: 'Volume % (current volume - previous day volume)/ previous volume%',
    link: 'Click here for video tutoria',
  },
  {
    address: '(current volume - average volume of previous 7 days)/current volume',
    link: 'Click here for video tutoria',
  },
  {
    address: '(current volume - average volume of previous 10 days-current volume)/current volume',
    link: 'Click here for video tutoria',
  },
  {
    address: 'Current volume compared to previous n number of days',
    link: 'Click here for video tutoria',
  },
  {address: 'Patterns based on previous candles', link: 'Click here for video tutoria'},

  {address: 'Patterns based on current candles', link: 'Click here for video tutoria'},
  {address: '(current open - previous close)/previous close', link: 'Click here for video tutoria'},
  {address: 'Heigh rate', link: 'Click here for video tutoria'},
  {address: 'Low rate', link: 'Click here for video tutoria'},
  {address: 'Prev closed data', link: 'Click here for video tutoria'},
  {
    address: 'Highest Price & Percentage Needed to achive highest Price in 52 weeks high',
    link: 'Click here for video tutoria',
  },
  {
    address: 'Lowest Price & Percentage Needed to achieve lowest Price in 52 weeks low',
    link: 'Click here for video tutoria',
  },
];
