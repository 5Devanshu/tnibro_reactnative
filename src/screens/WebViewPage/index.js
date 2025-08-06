import React, { useEffect, useState } from 'react';
import { View, Platform } from 'react-native';
import { WebView } from 'react-native-webview'; // ✅ IMPORT WebView
import { styles } from './styles';
import BackWithCenterIcons from '../../Components/BackButton/BackWithCenterIcons';
import { Loader } from '../../Components/Loader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, scaleHeight } from '../../Constants/enums';
import MainContainer from '../../Components/MainContainer';

function WebViewPage(props) {
  const [uri, setUri] = useState('');
  const insets = useSafeAreaInsets();
  const { uri: url } = props?.route?.params;
  const topPadding = Platform.OS === 'ios' ? scaleHeight(insets.top + 40) : scaleHeight(55);

  useEffect(() => {
    if (url?.includes('https://')) setUri(url);
    else setUri('https://' + url);
  }, [url]);

  return (
    <MainContainer>
      <BackWithCenterIcons />
      <View style={styles.mainContainerView}>
        <View style={{ flex: 1 }}>
          {uri !== '' && (
            <WebView
              source={{ uri }}
              style={styles.webView}
              domStorageEnabled={true}
              renderLoading={ActivityIndicatorElement}
              startInLoadingState={true}
              scalesPageToFit={true}
              injectedJavaScript={`document.body.style.paddingTop = '${topPadding}px'`}
              useWebKit={true}
            />
          )}
        </View>
      </View>
    </MainContainer>
  );
}

const ActivityIndicatorElement = () => {
  return <Loader showForBlankScreen={true} />;
};

export default React.memo(WebViewPage);
