import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import IMAGES from '../../Constants/enums/ImagesEnum';
import { COLORS, normalizeFont, styleBase } from '../../Constants/enums';
import styles from './styles';
import { formatDate } from '../Dashboard/TableComponent/utils';
import RNFetchBlob from 'rn-fetch-blob';
import { calculateDays, formatDateTime } from '../../utils/dateConverter';
import { addCommaToCurrency } from '../../utils/digitCommaSeparator';
import { navigation } from '../../Navigation/NavigationService';

const TradingCallsCards = ({ item, isExpanded, onToggle, CloseTrade = false }) => {
  const requestStoragePermission = async url => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Write Storage Permission',
            message: 'The app needs access to your storage to download files.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          downloadFile(url);
        } else {
          Alert.alert('Permission Denied', 'Storage permission is required to download files');
        }
        // return granted === PermissionsAndroid.RESULTS.GRANTED;
      }
      return true;
    } catch (err) {
      console.log('ERRORR in this', err);
    }
  };
  const downloadFile = async url => {
    const { config, fs } = RNFetchBlob;
    const fileDir = fs.dirs.DownloadDir;

    const response = await fetch(url);
    // const blob = await response.blob();

    const filePath = `${fileDir}/document.pdf`;

    const exists = await fs.exists(filePath);
    if (exists) {
      await fs.unlink(filePath);
    }
    try {
      const configOptions = {
        path: filePath,
        fileCache: true,
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          path: filePath,
          description: 'Downloading the file...',
        },
      };

      const result = await config(configOptions).fetch('GET', response.url);

      if (Platform.OS === 'android') {
        Alert.alert('Download Complete', `File saved to ${filePath}`);
      }
      return result;
    } catch (error) {
      console.error('error--', error);
      Alert.alert('Download Failed', 'Unable to download the file');

      return null;
    }
  };

  return (
    // main gray container
    <View style={styles.mainContainer}>
      {/* White Container */}
      <View style={styles.whiteContainer}>
        {/* posted on */}
        <View style={styles.postedOnContainer}>
          <Image
            source={IMAGES.BOTTOM_TAB_ICON.Clock} // Replace with your actual image path
            style={{ resizeMode: 'contain', height: 14, width: 14, alignSelf: 'center', marginLeft: 12 }}
          />
          <Text style={styles.postedOnText}>Posted on : {formatDateTime(item?.created_at)}</Text>
        </View>
        {/* expand icon */}
        <TouchableOpacity style={styles.expandIconContainer} onPress={onToggle}>
          <Image source={isExpanded ? IMAGES.ArrowUP : IMAGES.HOME_SCREEN_ICON.EXPAND_AROW} style={styles.expandIcon} />
        </TouchableOpacity>
        {/* Trade close */}
        {CloseTrade && (
          <View style={[styles.header2]}>
            <Image source={IMAGES.closedIcon} style={styles.calenderImage} />
            <Text style={styles.txtCloseTrade} allowFontScaling={false}>
              Trade Closed{' '}
              {item?.segment === 'SWING' ? `in ${calculateDays(item?.created_at, item?.exit_price_time)} days` : null}
            </Text>
          </View>
        )}
        <View style={styleBase.inrowspaceBetween}>
          <TouchableOpacity onPress={() => {
            navigation('SearchDetailScreen', {
              symbol: item?.symbol_name,
              segment: 'cash',
            });
          }}>
            <Text style={styles.stockName}>{item?.symbol_name}</Text>
          </TouchableOpacity>

          <View style={styles.segmentContainer}>
            <Text style={styles.segmentText}>{item?.segment}</Text>
          </View>
        </View>
        {/* Lot Size */}
        {item?.lot_size && <Text style={styles.lotSizeTxt}>Lot Size - {item?.lot_size}</Text>}
        <Text style={{marginLeft:10,fontSize:10,color:'#000'}}>{item?.company_name}</Text>
        {/* Net Gain */}
        {CloseTrade && (
          <View style={[styleBase.inRow, styles.netGainContainer]}>
            <Text style={styles.netGainLabel} allowFontScaling={false}>
              Net Gain:{' '}
            </Text>
            <View
              style={[
                styles.netGainBox,
                {
                  backgroundColor:
                    item?.profit_loss_percent && parseFloat(item?.profit_loss_percent) > 0
                      ? COLORS.PrimaryGreen
                      : '#FF4D4F',
                },
              ]}>
              <Image
                source={
                  item?.profit_loss_percent && parseFloat(item?.profit_loss_percent) > 0
                    ? IMAGES.WhiteUpicon
                    : IMAGES.GreenDownIcon
                }
                style={styles.gainIcon}
              />
              <Text style={styles.netGainText}>
                {' '}
                {item?.profit_loss_percent}% (₹{addCommaToCurrency(item?.profit_loss)})
              </Text>
            </View>
          </View>
        )}
        {/* Short sell / Long buy */}
        {item?.signal && (item?.segment === 'INTRADAY' || (item?.segment === 'SWING' && item?.lot_size)) && (
          <View style={styles.tradeTypeContainer}>
            <Text style={styles.tradeTypeText}>{item?.signal == 'short' ? 'Short Sell' : 'Long Buy'}</Text>
          </View>
        )}
        {/* Entry Price */}
        <View style={styles.entryPriceContainer}>
          <Text style={styles.entryPriceText}>
            Entry Price ₹ {addCommaToCurrency(item?.entry_price || '-')}
            <Text style={{ fontSize: normalizeFont(12) }}>
              {'\n'} {formatDateTime(item?.created_at)}
            </Text>
          </Text>
        </View>
        {/* Exit Price */}
        {CloseTrade && (
          <View style={styles.targetPriceContainer}>
            <Text style={styles.targetPriceText}>
              Exit Price At ₹ {addCommaToCurrency(item?.exit_price || '-')}
              {item?.exit_price_time && (
                <Text style={{ fontSize: normalizeFont(10) }}>
                  {'\n'}
                  {formatDateTime(item?.exit_price_time) || '-'}
                </Text>
              )}
            </Text>
          </View>
        )}
        {/* Target Price */}
        {!CloseTrade && <View style={styles.targetPriceContainer}>
          <Text style={styles.targetPriceText}>Target Price ₹ {addCommaToCurrency(item?.target_price || '-')}</Text>
        </View>}
        {isExpanded && (
          <>
            {/* Stop loss */}
            <View style={styles.stopLossContainer}>
              <Text style={styles.stopLossText}>Stop Loss ₹ {item?.stop_loss}</Text>
            </View>
            <View style={styles.dashedBorder}></View>
            {/* Download Pdf */}
            <View style={styles.pdfContainer}>
              <TouchableOpacity style={styles.pdfButton}>
                <Image source={IMAGES.pdfIcon} style={styles.pdfIcon} />
                <Text style={styles.pdfText} allowFontScaling={false} numberOfLines={1}>
                  {item?.file_name}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={async () => {
                  const granted = await requestStoragePermission(item?.file);
                  if (granted) {
                    const response = await downloadFile(item?.file);
                    if (response && Platform.OS === 'ios') {
                      RNFetchBlob.ios.previewDocument(response.path());
                    }
                  } else {
                    Alert.alert(
                      'Permission Denied',
                      'Storage permission is required to download files',
                    );
                  }
                }}>
                <Image source={IMAGES.DownloadIcon} style={styles.shareIcon} />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
};
export default React.memo(TradingCallsCards);
//240 - 95
