import React from 'react';
import {View, Text, Platform} from 'react-native';
import {scaleHeight} from '../../Constants/enums';
import {Marquee} from '@animatereactnative/marquee';
import MarqueeView from 'react-native-marquee-view';
const AnnouncementBanner = ({istickerSuccess}) => {
  return (
    <View style={{paddingVertical: scaleHeight(5), backgroundColor: '#fff'}}>
      {istickerSuccess[0] && <MarqueeComponent istickerSuccess={istickerSuccess} />}
    </View>
  );
};

const MarqueeComponent = ({istickerSuccess}) => {
  return (
    <>
      {Platform.OS === 'ios' ? (
        <MarqueeView
          style={{
            backgroundColor: '#d2ebda',
            paddingVertical: scaleHeight(5),
            width: '100%',
          }}>
          <Text style={{color: '#5d5d5d', fontWeight: 'bold'}}>
            {istickerSuccess[0]?.announcement_description}
          </Text>
        </MarqueeView>
      ) : (
        <Marquee
          spacing={20}
          speed={0.2}
          style={{
            backgroundColor: '#d2ebda',
            paddingVertical: scaleHeight(5),
            marginVertical:10,
            marginBottom:5,
            width: '100%',
          }}>
          <Text style={{color: '#5d5d5d', fontWeight: 'bold'}}>
            {istickerSuccess[0]?.announcement_description}
          </Text>
        </Marquee>
      )}
    </>
  );
};

export default React.memo(AnnouncementBanner);
