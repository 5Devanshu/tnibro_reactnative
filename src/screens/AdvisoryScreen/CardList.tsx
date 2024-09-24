import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import FONTS from '../../Constants/enums/Fonts';
import IMAGES from '../../Constants/enums/ImagesEnum';
import {normalizeFont, scaleHeight, scaleWidth, styleBase} from '../../Constants/enums';
import {formatDate} from '../Dashboard/TableComponent/utils';
import RNFetchBlob from 'rn-fetch-blob';
import DeviceInfo from 'react-native-device-info';

const CardList = ({item}) => {
  //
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
        console.log('granted->', granted);
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          downloadFile(url);
        } else {
          console.log('Storage permission denied');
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
    console.log('downloadFile_url--', url);
    const {config, fs} = RNFetchBlob;
    const fileDir = fs.dirs.DownloadDir;

    const response = await fetch(url);
    console.log('response--', response);
    const blob = await response.blob();

    const filePath = `${fileDir}/document.pdf`;

    console.log('filePath', filePath);
    // const exists = await fs.exists(filePath);
    // if (exists) {
    //   await fs.unlink(filePath);
    // }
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
      console.log('---------------------------');
      console.log('Response', result);
      console.log('PDF document downloaded successfully', result.path());

      if (Platform.OS === 'android') {
        Alert.alert('Download Complete', `File saved to ${filePath}`);
      }
      return result;
    } catch (error) {
      console.error(error);
      Alert.alert('Download Failed', 'Unable to download the file');

      return null;
    }
  };
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        {/* Header with Date and Status */}
        <View style={styles.header}>
          <Image source={IMAGES.CalenderTrade} style={styles.calenderImage} />
          <Text style={styles.postedDate} allowFontScaling={false}>
            Posted on {formatDate(item?.created_at) || '-'}
          </Text>
        </View>
        {/* closed Trade  */}
        {item?.adviosry_status === 'CLOSED' && (
          <View style={[styles.header, {marginTop: scaleHeight(10)}]}>
            <Image source={IMAGES.closedIcon} style={styles.calenderImage} />
            <Text style={styles.postedDate} allowFontScaling={false}>
              Closed trade on {formatDate(item?.advisoury_end_date) || '-'}
            </Text>
          </View>
        )}
        {/* { Target Hit } */}
        {item?.adviosry_status === 'CLOSED' && item?.is_target_hit === true && (
          <View
            style={{
              backgroundColor: item?.is_target_hit === true ? '#CCFFAD' : '',
              marginTop: scaleHeight(12),
            }}>
            <Text
              style={[styles.targetHitTxt, {color: item?.is_target_hit === true ? '#005019' : ''}]}
              allowFontScaling={false}>
              {item?.is_target_hit === true ? 'TARGET HIT' : ''}
            </Text>
          </View>
        )}

        {/* Stock Info */}
        <View style={styles.stockInfoContainer}>
          <View style={styles.stockHeader}>
            <View style={styleBase.inRow}>
              <Text style={styles.stockName} allowFontScaling={false}>
                {item?.symbol_name || '-'}
              </Text>
              {item?.is_star ?? <Image source={IMAGES.STAR_ICON} style={styleBase.starStyle} />}
            </View>
            <View style={styles.netGainContainer}>
              <Text style={styles.netGainLabel} allowFontScaling={false}>
                Net gain:{' '}
              </Text>
              <View style={styles.netGainBox}>
                <Image source={IMAGES.WhiteUpicon} style={styles.gainIcon} />
                <Text style={styles.netGainValue} allowFontScaling={false}>
                  N/A%
                </Text>
              </View>
            </View>
          </View>
          {item?.adviosry_status === 'OPEN' && (
            <View style={styles.priceInfo}>
              <Text style={styles.price} allowFontScaling={false}>
                ₹N/A
              </Text>
              <Text style={styles.priceChange} allowFontScaling={false}>
                <Image source={IMAGES.GreenDownIcon} style={styles.changeIcon} />
                {'  '}
                N/A (N/A%)
              </Text>
            </View>
          )}
        </View>

        {/* Suggested Entry */}
        <View style={styles.suggestedEntryContainer}>
          <Text style={styles.suggestedEntryText} allowFontScaling={false}>
            Suggested entry at Price ₹{item?.entry_price || '-'}
          </Text>
          <View style={styles.divider} />
          <Text style={styles.suggestedEntryText} allowFontScaling={false}>
            entry range: {item?.price_range || '-'}
          </Text>
        </View>

        {/* Details: Stoploss, Target, Duration */}
        <View style={styles.detailsContainer}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel} allowFontScaling={false}>
              Stoploss
            </Text>
            <Text style={styles.detailValue} allowFontScaling={false}>
              ₹{item?.stoploss_price || '-'}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel} allowFontScaling={false}>
              Target
            </Text>
            <Text style={styles.detailValue} allowFontScaling={false}>
              ₹{item?.target_price || '-'}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel} allowFontScaling={false}>
              Hold duration
            </Text>
            <Text style={styles.detailValue} allowFontScaling={false}>
              {item?.adviosry_duration || '-'}
            </Text>
          </View>
        </View>

        {/* PDF and Share Button */}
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
              console.log('granted-', granted);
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

        {/* Potential Left */}
        {item?.adviosry_status === 'OPEN' && (
          <View style={styles.potentialLeftContainer}>
            <Text style={styles.potentialLeftLabel} allowFontScaling={false}>
              Potential left:
            </Text>
            <Text style={styles.potentialLeftValue} allowFontScaling={false}>
              N/A%
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#EDFFE8',
    borderRadius: scaleWidth(18),
    borderColor: '#B8B8B8',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(18),
    marginBottom: scaleHeight(16),
  },
  cardContent: {
    backgroundColor: '#fff',
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: scaleWidth(6),
    paddingHorizontal: scaleWidth(15),
    paddingTop: scaleHeight(15),
    paddingBottom: scaleHeight(10),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calenderImage: {
    height: scaleHeight(25),
    width: scaleWidth(25),
  },
  postedDate: {
    color: '#000',
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoRegular,
    marginLeft: scaleWidth(5),
  },
  targetHitTxt: {
    alignSelf: 'center',
    fontSize: normalizeFont(12),
    fontFamily: FONTS.RobotoMedium,
    paddingVertical: scaleHeight(6),
  },
  stockInfoContainer: {
    marginTop: scaleHeight(13),
  },
  stockHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stockName: {
    fontSize: normalizeFont(16),
    color: '#000',
    fontFamily: FONTS.RobotoBold,
    letterSpacing: 1,
  },
  netGainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  netGainLabel: {
    fontSize: normalizeFont(12),
    color: '#000',
    fontFamily: FONTS.RobotoMedium,
    letterSpacing: 0.4,
  },
  netGainBox: {
    flexDirection: 'row',
    backgroundColor: '#007424',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(2),
    paddingVertical: scaleHeight(2),
    borderRadius: scaleWidth(3),
  },
  gainIcon: {
    height: scaleHeight(9),
    width: scaleWidth(12),
  },
  netGainValue: {
    fontSize: normalizeFont(12),
    color: '#FFF',
    fontFamily: FONTS.RobotoRegular,
    backgroundColor: '#007424',
    marginLeft: scaleWidth(5),
  },
  priceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: scaleHeight(10),
  },
  price: {
    fontSize: normalizeFont(11),
    color: '#18171F',
    fontFamily: FONTS.RobotoRegular,
  },
  priceChange: {
    fontSize: normalizeFont(11),
    color: '#18171F',
    fontFamily: FONTS.RobotoRegular,
    marginLeft: scaleWidth(10),
  },
  changeIcon: {
    height: scaleHeight(9),
    width: scaleWidth(12),
  },
  suggestedEntryContainer: {
    borderRadius: scaleWidth(10),
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(10),
    borderColor: '#5B4F65',
    borderWidth: 1,
    marginVertical: scaleHeight(20),
  },
  suggestedEntryText: {
    textAlign: 'center',
    fontFamily: FONTS.RobotoMedium,
    fontSize: normalizeFont(12),
    color: '#2A401D',
  },
  divider: {
    borderWidth: 0.5,
    borderColor: '#5B4F65',
    marginVertical: scaleHeight(8),
    backgroundColor: '#5B4F65',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: scaleHeight(18),
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: normalizeFont(11),
    color: '#18171F',
    fontFamily: FONTS.RobotoMedium,
  },
  detailValue: {
    fontSize: normalizeFont(11),
    fontFamily: FONTS.RobotoRegular,
    color: '#18171F',
  },
  pdfContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    paddingVertical: scaleHeight(7),
    paddingHorizontal: scaleWidth(10),
    borderColor: '#D3D3D3',
    borderWidth: 0.5,
    borderRadius: scaleWidth(65),
    marginBottom: scaleHeight(12),
  },
  pdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfIcon: {
    width: scaleWidth(26),
    height: scaleHeight(26),
    marginRight: scaleWidth(10),
    resizeMode: 'cover',
  },
  pdfText: {
    fontSize: normalizeFont(11),
    color: '#1C1C1C',
    fontFamily: FONTS.RobotoRegular,
    width: '75%',
  },
  shareIcon: {
    width: scaleWidth(27.345),
    height: scaleHeight(16.127),
    resizeMode: 'contain',
  },
  potentialLeftContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  potentialLeftLabel: {
    fontSize: normalizeFont(14),
    color: '#18171F',
    fontFamily: FONTS.RobotoBold,
  },
  potentialLeftValue: {
    fontSize: normalizeFont(14),
    fontFamily: FONTS.RobotoBold,
    color: '#007424',
  },
});

export default React.memo(CardList);

// /investment
//long term
